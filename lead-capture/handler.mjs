// HB Drywall lead capture. Lambda function URL -> validate -> DynamoDB + SES email.
// Standalone: its own table, role and function. Touches nothing belonging to Treadrep or QuotePay.
import { DynamoDBClient, PutItemCommand } from '@aws-sdk/client-dynamodb';
import { SESv2Client, SendEmailCommand } from '@aws-sdk/client-sesv2';
import { randomUUID } from 'node:crypto';

const ddb = new DynamoDBClient({});
const ses = new SESv2Client({});
const {
  TABLE_NAME, LEAD_TO_EMAIL, LEAD_FROM_EMAIL, ALLOWED_ORIGINS = '', TURNSTILE_SECRET = '',
} = process.env;
const origins = ALLOWED_ORIGINS.split(',').map((s) => s.trim()).filter(Boolean);

const cors = (origin) => ({
  'Access-Control-Allow-Origin': origins.includes(origin) ? origin : origins[0] || 'null',
  'Access-Control-Allow-Methods': 'POST,OPTIONS',
  'Access-Control-Allow-Headers': 'content-type',
  Vary: 'Origin',
});
const reply = (code, body, origin) => ({
  statusCode: code,
  headers: { 'Content-Type': 'application/json', ...cors(origin) },
  body: JSON.stringify(body),
});
const clean = (v, max) => String(v ?? '').replace(/[\u0000-\u001f\u007f]/g, ' ').trim().slice(0, max);
const cleanMultiline = (v, max) => String(v ?? '').replace(/[\u0000-\u0009\u000b-\u001f\u007f]/g, ' ').trim().slice(0, max);
const escHtml = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

async function verifyTurnstile(token, ip) {
  if (!TURNSTILE_SECRET) return true;
  if (!token) return false;
  const res = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
    method: 'POST',
    body: new URLSearchParams({ secret: TURNSTILE_SECRET, response: token, remoteip: ip || '' }),
  });
  const j = await res.json().catch(() => ({}));
  return j.success === true;
}

export const handler = async (event) => {
  const origin = event.headers?.origin || event.headers?.Origin || '';
  const method = event.requestContext?.http?.method;
  if (method === 'OPTIONS') return { statusCode: 204, headers: cors(origin) };
  if (method !== 'POST') return reply(405, { error: 'Method not allowed' }, origin);
  if (origins.length && !origins.includes(origin)) return reply(403, { error: 'Origin not allowed' }, origin);

  let data;
  try {
    const raw = event.isBase64Encoded ? Buffer.from(event.body || '', 'base64').toString() : event.body || '';
    if (raw.length > 10000) return reply(413, { error: 'Too large' }, origin);
    data = JSON.parse(raw);
  } catch {
    return reply(400, { error: 'Bad JSON' }, origin);
  }

  // Honeypot: pretend success so bots don't retry.
  if (data.website) return reply(200, { ok: true }, origin);

  const lead = {
    name: clean(data.name, 80),
    phone: clean(data.phone, 20),
    message: cleanMultiline(data.message, 1500),
    page: clean(data.page, 200),
    site: clean(data.site, 80),
    src: clean(data.src, 120),
    consent: cleanMultiline(data.consent, 1000),
  };
  if (lead.name.length < 2 || lead.phone.replace(/\D/g, '').length < 10 || lead.message.length < 3) {
    return reply(400, { error: 'Missing name, phone or message' }, origin);
  }

  const ip = event.requestContext?.http?.sourceIp || '';
  if (!(await verifyTurnstile(clean(data.turnstileToken, 4096), ip))) {
    return reply(403, { error: 'Spam check failed' }, origin);
  }

  const attribution = {};
  if (data.attribution && typeof data.attribution === 'object') {
    for (const [k, v] of Object.entries(data.attribution).slice(0, 12)) attribution[clean(k, 30)] = clean(v, 300);
  }

  const id = randomUUID();
  const createdAt = new Date().toISOString();
  await ddb.send(new PutItemCommand({
    TableName: TABLE_NAME,
    Item: {
      site: { S: lead.site || 'unknown' },
      createdAt: { S: `${createdAt}#${id}` },
      id: { S: id },
      name: { S: lead.name },
      phone: { S: lead.phone },
      message: { S: lead.message },
      page: { S: lead.page },
      src: { S: lead.src },
      attribution: { S: JSON.stringify(attribution) },
      // Proof of the call/text consent the visitor saw when submitting (keep for TCPA records).
      consentText: { S: lead.consent || 'none captured' },
      consentAt: { S: createdAt },
      ip: { S: ip },
      userAgent: { S: clean(event.headers?.['user-agent'], 300) },
    },
  }));

  const subject = `New drywall lead: ${lead.name} (${lead.src || lead.site})`;
  const text = `New lead from ${lead.site}\n\nName: ${lead.name}\nPhone: ${lead.phone}\nWhat needs done:\n${lead.message}\n\nPage: ${lead.page}\nSource: ${lead.src}\nAttribution: ${JSON.stringify(attribution)}\nConsent shown: ${lead.consent ? 'yes' : 'NO'}\nReceived: ${createdAt}\nLead ID: ${id}`;
  const digits = lead.phone.replace(/\D/g, '');
  const html = `<h2>New drywall lead</h2>
<p><b>Name:</b> ${escHtml(lead.name)}<br><b>Phone:</b> <a href="tel:+1${digits.slice(-10)}">${escHtml(lead.phone)}</a></p>
<p><b>What needs done:</b><br>${escHtml(lead.message).replace(/\n/g, '<br>')}</p>
<p style="color:#666;font-size:13px">Page: ${escHtml(lead.page)} · Source: ${escHtml(lead.src)}<br>Attribution: ${escHtml(JSON.stringify(attribution))}<br>${createdAt} · ${id}</p>`;

  try {
    await ses.send(new SendEmailCommand({
      FromEmailAddress: LEAD_FROM_EMAIL,
      Destination: { ToAddresses: LEAD_TO_EMAIL.split(',').map((s) => s.trim()) },
      Content: { Simple: { Subject: { Data: subject }, Body: { Text: { Data: text }, Html: { Data: html } } } },
    }));
  } catch (err) {
    // The lead is already saved; log and still tell the visitor it went through.
    console.error('SES send failed', err);
  }

  return reply(200, { ok: true, id }, origin);
};
