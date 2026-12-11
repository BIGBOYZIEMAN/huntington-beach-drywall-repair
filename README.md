# HB Drywall Repair: lead-gen site

Static site for drywall repair in Huntington Beach, CA, plus a standalone lead-capture Lambda.
Nothing here touches Treadrep, QuotePay or any other existing stack: every AWS resource is named `hb-drywall-*` and tagged `project=hb-drywall`.

## Layout

| Path | What it is |
|---|---|
| `site.config.json` | Business name, **phone**, domain, hours, lead endpoint, Turnstile key, Search Console verification. Edit this, then rebuild. |
| `src/content.mjs` | All page copy: services, service-page content, FAQs, service area |
| `build.mjs` | Zero-dependency generator: `node build.mjs` → `dist/` |
| `public/` | CSS, JS, icons, optimized WebP photos |
| `lead-capture/` | Lambda handler, CloudFormation template, deploy script |
| `deploy-site.sh` | Uploads `dist/` to its own Amplify app (no GitHub needed) |
| `amplify.yml` | Build spec if you connect a GitHub repo to Amplify instead |

Pages: home, 5 service pages, a drywall pricing guide, terms, privacy, thank-you (noindex), 404. Also `sitemap.xml`, `robots.txt` and `llms.txt`.

## Preview locally

```bash
node build.mjs && python3 -m http.server 4317 --directory dist
```

## Business model: referral / lead gen

The site is a **free referral service**, not a contractor. The copy never says "we patch / we install". It describes the work and says a local pro will reach out. Three small disclosures stay in place on purpose:
- **Consent line under every form button.** Lets you and the contractor call or text the lead (TCPA). The exact text is saved with each lead (`consentText`, `consentAt`), which buyers often ask for.
- **Footer line** saying it's a referral service, plus the Terms and Privacy pages. Privacy includes the CCPA "Do Not Sell or Share" notice, because contractors pay for referrals.
- **FAQ answers** ("How does it work?", "Are you a drywall contractor?").

Only refer leads to CSLB-licensed contractors (check them free at cslb.ca.gov). The site says partner contractors are licensed. Have a lawyer review the Terms, Privacy and consent wording before you scale paid traffic.

## Add the phone number

Set `"phone": "(714) 555-1234"` in `site.config.json` and rebuild. That fills the top bar, the hero button, the mobile Call button, the footer and the `telephone` in the schema. Until then those spots read "Request a call back" and link to the form.

## Go live

1. **Domain.** Buy it (Route 53 or anywhere). Put the final URL in `siteUrl`.
2. **SES** (in the `treadrep-hosting` account): verify the lead-recipient email and the sender (or the domain). If SES is still in sandbox, both must be verified.
3. **Lead Lambda:**
   ```bash
   aws login --profile treadrep-hosting
   LEAD_TO=you@example.com LEAD_FROM=leads@huntingtonbeachdrywallrepairs.com ./lead-capture/deploy.sh
   ```
   Copy the printed URL into `leadEndpoint`.
4. **Turnstile (optional, free):** create a widget in Cloudflare and put the site key in `turnstileSiteKey`. Re-run the deploy with `TURNSTILE_SECRET=...`.
5. **Site:** `./deploy-site.sh`, then add the custom domain in the Amplify console (free SSL).
6. **Indexing:** add the domain to Google Search Console and Bing Webmaster Tools (paste the verification codes into the config), then submit `/sitemap.xml`.

Expected cost: Amplify hosting at low traffic plus Lambda, DynamoDB and SES at lead volume comes to about $1–2/month. The domain is extra.

## Leads

Each lead is emailed and also saved to DynamoDB table `hb-drywall-leads` (partition key `site`, sort key `createdAt`). Each record includes the `?src=` tag, UTM/gclid, the landing page and the referrer.

## Off-site SEO checklist

- [ ] Google Search Console + Bing Webmaster Tools; submit `/sitemap.xml`
- [ ] Don't create a Google Business Profile for this brand. Lead-gen sites aren't eligible and get suspended. If you rent the site to one contractor later, *they* can link it from their own profile.
- [ ] Local links: HB neighborhood groups, home-improvement blogs, "best of" roundups
- [ ] Replace stock photos with real before/after shots from partner jobs (with permission)
- [ ] Never add reviews or ratings that aren't real

## Photo credits

All photos come from Unsplash under the [Unsplash License](https://unsplash.com/license) (free commercial use, no attribution required). See `CREDITS.md`.
