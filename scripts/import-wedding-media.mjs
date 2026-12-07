import fs from "node:fs";
import crypto from "node:crypto";
import nextEnv from "@next/env";
import { v2 as cloudinary } from "cloudinary";

nextEnv.loadEnvConfig(process.cwd());
if (!["CLOUDINARY_CLOUD_NAME", "CLOUDINARY_API_KEY", "CLOUDINARY_API_SECRET"].every(key => process.env[key])) throw new Error("Cloudinary credentials are not configured.");
cloudinary.config({ cloud_name: process.env.CLOUDINARY_CLOUD_NAME, api_key: process.env.CLOUDINARY_API_KEY, api_secret: process.env.CLOUDINARY_API_SECRET, secure: true });

const groups = [
  ["films", ["DfoxqEuz8hS", "DcV0rOZBEnk", "DTiV1CIk1tX", "DYUiGXJsaY_", "DX4Ww-sTKNX", "DaDO8iMSvDb", "DbBP70QxSKY", "DeyNPlqvNWi", "DgUH7eeCMya", "Dd1chiosFjc", "De3X0wiNeVm", "DfMypVbxocF"]],
  ["pre-wedding", ["DdpmkLejODu", "DQWlIdkgaL2", "DfomxV8E3Ix", "DTXY3QlkijM"]],
  ["haldi", ["DXrt9ieDQIA", "DdJsBujE8al"]],
];
const output = "src/data/importedWeddingMedia.json";
const posts = fs.existsSync(output) ? JSON.parse(fs.readFileSync(output, "utf8")) : [];
const only = process.argv.slice(2);
const failures = [];
const largest = candidates => [...(candidates || [])].sort((a, b) => b.width * b.height - a.width * a.height)[0];

async function publicPost(code) {
  const page = await fetch(`https://www.instagram.com/p/${code}/`, { signal: AbortSignal.timeout(20000) });
  const html = await page.text();
  const lsd = html.match(/"LSD",\[\],\{"token":"([^"]+)/)?.[1];
  if (!lsd) throw new Error("No public media token; use the original post embed.");
  let id = 0n;
  for (const char of code) id = id * 64n + BigInt("ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_".indexOf(char));
  const response = await fetch("https://www.instagram.com/api/graphql", { method: "POST", signal: AbortSignal.timeout(20000), headers: { "Content-Type": "application/x-www-form-urlencoded", "X-IG-App-ID": "936619743392459", "X-FB-LSD": lsd }, body: new URLSearchParams({ lsd, doc_id: "27130156389949648", variables: JSON.stringify({ media_id: String(id) }) }) });
  const json = await response.json();
  const media = json.data?.xig_polaris_media?.if_not_gated_logged_out;
  if (!media) throw new Error("Public media unavailable; no login or access restriction will be bypassed.");
  return media;
}

async function upload(candidate, publicId, resourceType) {
  const response = await fetch(candidate.url, { signal: AbortSignal.timeout(60000) });
  if (!response.ok) throw new Error(`Media HTTP ${response.status}`);
  const bytes = Buffer.from(await response.arrayBuffer());
  const checksum = crypto.createHash("sha256").update(bytes).digest("hex");
  // No resizing, format conversion, quality setting, or eager transformation.
  const result = await new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream({ resource_type: resourceType, public_id: publicId, overwrite: false, timeout: 120000 }, (error, value) => error ? reject(error) : resolve(value));
    stream.end(bytes);
  });
  return { src: result.secure_url, publicId: result.public_id, width: result.width, height: result.height, bytes: result.bytes, sourceBytes: bytes.length, sourceSha256: checksum, ...(result.duration ? { duration: result.duration } : {}) };
}

for (const [group, codes] of groups) for (const code of codes) {
  if (only.length && !only.includes(code)) continue;
  if (posts.some(post => post.code === code && post.complete)) { console.log(`Already imported ${code}`); continue; }
  try {
    const media = await publicPost(code);
    const items = media.carousel_media?.length ? media.carousel_media : [media];
    let post = posts.find(item => item.code === code);
    if (!post) { post = { code, group, sourceUrl: `https://www.instagram.com/p/${code}/`, creator: media.user?.username || "", assets: [], complete: false }; posts.push(post); }
    for (const [index, item] of items.entries()) {
      if (post.assets.some(asset => asset.index === index)) continue;
      const video = largest(item.video_versions);
      const photo = largest(item.image_versions2?.candidates);
      const type = video ? "video" : "image";
      const candidate = video || photo;
      if (!candidate) throw new Error(`No public file for slide ${index + 1}`);
      const original = await upload(candidate, `sparklines/weddings/${code}/${String(index + 1).padStart(2, "0")}`, type);
      let poster;
      if (video && photo) poster = await upload(photo, `sparklines/weddings/${code}/${String(index + 1).padStart(2, "0")}-poster`, "image");
      post.assets.push({ index, type, ...original, ...(poster ? { poster: poster.src } : {}), alt: `${group === "haldi" ? "Haldi celebration" : group === "pre-wedding" ? "Couple portrait" : "Wedding film"} — frame ${index + 1}` });
      fs.writeFileSync(output, JSON.stringify(posts, null, 2) + "\n");
      console.log(`Uploaded ${code} ${index + 1}/${items.length}: ${original.width}×${original.height}, ${original.bytes} bytes, unchanged source format`);
    }
    post.complete = true;
    fs.writeFileSync(output, JSON.stringify(posts, null, 2) + "\n");
  } catch (error) { failures.push(code); console.error(`Failed ${code}: ${error.message}`); }
}
console.log(JSON.stringify({ importedPosts: posts.filter(post => post.complete).length, assets: posts.reduce((sum, post) => sum + post.assets.length, 0), failures }));
if (failures.length) process.exitCode = 1;
