import fs from "node:fs";
import path from "node:path";

const HOST = "yeah-amsterdam.nl";
const INDEXNOW_KEY = "11523e77d25a40abb7a4f766f88230d0";
const KEY_LOCATION = `https://${HOST}/${INDEXNOW_KEY}.txt`;
const SITEMAP_PATH = path.resolve(process.cwd(), "public/sitemap.xml");

async function submitIndexNow() {
  if (!fs.existsSync(SITEMAP_PATH)) {
    throw new Error(`Missing sitemap at ${SITEMAP_PATH}`);
  }

  const sitemapXml = fs.readFileSync(SITEMAP_PATH, "utf-8");
  const urlList = Array.from(
    new Set([...sitemapXml.matchAll(/<loc>(https:\/\/[^<]+)<\/loc>/g)].map((m) => m[1].trim()))
  );

  if (urlList.length === 0) {
    throw new Error("No <loc> URLs found in public/sitemap.xml");
  }

  const keyRes = await fetch(KEY_LOCATION);
  const keyBody = (await keyRes.text()).trim();
  if (!keyRes.ok || keyBody !== INDEXNOW_KEY) {
    throw new Error(
      `Key file verification not live yet at ${KEY_LOCATION} (status ${keyRes.status}). Push to Git & finish Vercel deploy first.`
    );
  }

  const response = await fetch("https://api.indexnow.org/indexnow", {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify({
      host: HOST,
      key: INDEXNOW_KEY,
      keyLocation: KEY_LOCATION,
      urlList,
    }),
  });

  if (!response.ok) {
    const errText = await response.text().catch(() => "");
    throw new Error(`IndexNow submission failed (${response.status}): ${errText}`);
  }

  console.log(
    `[IndexNow] Successfully submitted ${urlList.length} URLs for ${HOST} (HTTP ${response.status}).`
  );
}

submitIndexNow().catch((err) => {
  console.error(err.message || err);
  process.exit(1);
});
