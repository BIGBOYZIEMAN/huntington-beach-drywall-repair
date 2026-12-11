#!/usr/bin/env bash
# Manual Amplify deploy (no GitHub needed). Creates/uses its own Amplify app "hb-drywall-repair".
set -euo pipefail
PROFILE="${AWS_PROFILE:-treadrep-hosting}"
REGION="${AWS_REGION:-us-west-2}"
APP_NAME="hb-drywall-repair"
BRANCH="main"
cd "$(dirname "$0")"
node build.mjs
APP_ID=$(aws amplify list-apps --profile "$PROFILE" --region "$REGION" --query "apps[?name=='$APP_NAME'].appId | [0]" --output text)
if [ "$APP_ID" = "None" ] || [ -z "$APP_ID" ]; then
  APP_ID=$(aws amplify create-app --profile "$PROFILE" --region "$REGION" --name "$APP_NAME" \
    --custom-rules '[{"source":"/<*>","target":"/404.html","status":"404-200"}]' \
    --tags project=hb-drywall --query app.appId --output text)
  aws amplify create-branch --profile "$PROFILE" --region "$REGION" --app-id "$APP_ID" --branch-name "$BRANCH" --stage PRODUCTION >/dev/null
fi
ZIP="$(mktemp -d)/site.zip"; (cd dist && zip -qr "$ZIP" .)
read -r JOB_ID UPLOAD_URL < <(aws amplify create-deployment --profile "$PROFILE" --region "$REGION" --app-id "$APP_ID" --branch-name "$BRANCH" --query "[jobId,zipUploadUrl]" --output text)
curl -sf -T "$ZIP" "$UPLOAD_URL"
aws amplify start-deployment --profile "$PROFILE" --region "$REGION" --app-id "$APP_ID" --branch-name "$BRANCH" --job-id "$JOB_ID" >/dev/null
echo "Deploying job $JOB_ID -> https://$BRANCH.$APP_ID.amplifyapp.com"
