/* Release facts for the Android app. Update VERSION, APK and APK_SIZE when a
   new APK lands in the app repo's release/ folder. */
export const VERSION = "1.1";
export const APK = `PrepTime-${VERSION}.apk`;
export const APK_SIZE = "2.9 MB";

const OWNER = "https://github.com/mahtamun-hoque-fahim";
const APP_REPO = `${OWNER}/prep-time`;
const BOT_REPO = `${OWNER}/prep-time-bot`;

export const URLS = {
  appRepo: APP_REPO,
  botRepo: BOT_REPO,
  download: `${APP_REPO}/raw/main/release/${APK}`,
  botSetup: `${BOT_REPO}#setup`,
  siteRepo: `${OWNER}/prep-time-site`,
} as const;
