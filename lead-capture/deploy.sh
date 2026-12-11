#!/usr/bin/env bash
# Deploys the standalone HB Drywall lead-capture stack. Creates only hb-drywall-* resources.
# Usage: LEAD_TO=you@example.com LEAD_FROM=leads@yourdomain.com ./lead-capture/deploy.sh
set -euo pipefail
PROFILE="${AWS_PROFILE:-treadrep-hosting}"
REGION="${AWS_REGION:-us-east-1}"
STACK="hb-drywall-leads"
ORIGINS="${ORIGINS:-https://huntingtonbeachdrywallrepairs.com,https://www.huntingtonbeachdrywallrepairs.com,https://main.d3655rr0piyk3w.amplifyapp.com}"
: "${LEAD_TO:?set LEAD_TO to the email that should receive leads}"
: "${LEAD_FROM:?set LEAD_FROM to an SES-verified sender}"
DIR="$(cd "$(dirname "$0")" && pwd)"

aws cloudformation deploy --profile "$PROFILE" --region "$REGION" \
  --stack-name "$STACK" --template-file "$DIR/template.yaml" \
  --capabilities CAPABILITY_NAMED_IAM \
  --parameter-overrides LeadToEmail="$LEAD_TO" LeadFromEmail="$LEAD_FROM" AllowedOrigins="$ORIGINS" TurnstileSecret="${TURNSTILE_SECRET:-}" \
  --tags project=hb-drywall

TMP="$(mktemp -d)"; cp "$DIR/handler.mjs" "$TMP/"; (cd "$TMP" && zip -q fn.zip handler.mjs)
aws lambda update-function-code --profile "$PROFILE" --region "$REGION" \
  --function-name hb-drywall-lead-capture --zip-file "fileb://$TMP/fn.zip" >/dev/null
rm -rf "$TMP"

URL=$(aws cloudformation describe-stacks --profile "$PROFILE" --region "$REGION" --stack-name "$STACK" \
  --query "Stacks[0].Outputs[?OutputKey=='LeadEndpoint'].OutputValue" --output text)
echo "Lead endpoint: $URL"
echo "Put it in site.config.json -> \"leadEndpoint\", then run: node build.mjs"
