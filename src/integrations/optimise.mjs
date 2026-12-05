// Post-build tidy-up. Runs after `astro build` on the finished HTML in dist.
// It changes nothing a visitor can see: same pages, same pictures, same layout.
//
// 1. Internal links get the trailing slash Cloudflare Pages wants, so a click
//    goes straight to the page instead of through a 308 redirect first.
// 2. Every <img> gets its real width and height (so the page doesn't jump while
//    pictures load) and all but the first two on a page load lazily, as the
//    visitor scrolls to them.
// 3. sitemap.xml is written from the pages that were actually built.

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const EAGER_PER_PAGE = 2;

function walk(dir, out = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(p, out);
    else out.push(p);
  }
  return out;
}

// Width and height from the file header, no dependencies. JPEG and PNG only;
// anything else is left without dimensions.
function imageSize(file) {
  let buf;
  try {
    buf = fs.readFileSync(file);
  } catch {
    return null;
  }
  if (buf[0] === 0x89 && buf.toString("ascii", 1, 4) === "PNG") {
    return { width: buf.readUInt32BE(16), height: buf.readUInt32BE(20) };
  }
  if (buf[0] !== 0xff || buf[1] !== 0xd8) return null;
  let i = 2;
  let orientation = 1;
  let size = null;
  while (i < buf.length - 9) {
    if (buf[i] !== 0xff) {
      i++;
      continue;
    }
    const marker = buf[i + 1];
    const len = buf.readUInt16BE(i + 2);
    if (marker === 0xe1 && buf.toString("ascii", i + 4, i + 8) === "Exif") {
      orientation = exifOrientation(buf, i + 10) ?? 1;
    }
    if (
      marker >= 0xc0 && marker <= 0xcf &&
      marker !== 0xc4 && marker !== 0xc8 && marker !== 0xcc
    ) {
      size = { height: buf.readUInt16BE(i + 5), width: buf.readUInt16BE(i + 7) };
      break;
    }
    i += 2 + len;
  }
  if (!size) return null;
  // Browsers rotate by EXIF orientation, so 5-8 swap the displayed sides.
  return orientation >= 5 && orientation <= 8
    ? { width: size.height, height: size.width }
    : size;
}

function exifOrientation(buf, tiff) {
  try {
    const le = buf.toString("ascii", tiff, tiff + 2) === "II";
    const u16 = (o) => (le ? buf.readUInt16LE(o) : buf.readUInt16BE(o));
    const u32 = (o) => (le ? buf.readUInt32LE(o) : buf.readUInt32BE(o));
    const ifd = tiff + u32(tiff + 4);
    const count = u16(ifd);
    for (let n = 0; n < count; n++) {
      const entry = ifd + 2 + n * 12;
      if (u16(entry) === 0x0112) return u16(entry + 8);
    }
  } catch {}
  return null;
}

const hasAttr = (tag, name) => new RegExp(`\\s${name}\\s*=`, "i").test(tag);

export default function optimise() {
  let site;
  return {
    name: "benculpin-optimise",
    hooks: {
      "astro:config:done": ({ config }) => {
        site = config.site;
      },
      "astro:build:done": ({ dir }) => {
        const dist = fileURLToPath(dir);
        const htmlFiles = walk(dist).filter((f) => f.endsWith(".html"));
        const sizeCache = new Map();
        const pages = [];

        const isPageDir = (urlPath) =>
          fs.existsSync(path.join(dist, urlPath, "index.html"));

        for (const file of htmlFiles) {
          let html = fs.readFileSync(file, "utf8");
          const isRedirect = /http-equiv="refresh"/i.test(html);

          // 1. Trailing slashes on internal page links (and redirect targets).
          html = html.replace(
            /(href="|url=)(\/[^"#?]*[^/"#?])(?=["#?])/g,
            (m, pre, p) =>
              !path.extname(p) && isPageDir(p) ? `${pre}${p}/` : m,
          );

          // 2. Image dimensions and lazy loading.
          let seen = 0;
          html = html.replace(/<img\b[^>]*>/gi, (tag) => {
            const src = tag.match(/\ssrc="([^"]+)"/i)?.[1];
            if (!src || !src.startsWith("/")) return tag;
            seen++;
            let out = tag.replace(/\s*\/?>$/, "");
            if (!hasAttr(out, "width") && !hasAttr(out, "height")) {
              const local = path.join(dist, decodeURI(src.split("?")[0]));
              if (!sizeCache.has(local)) sizeCache.set(local, imageSize(local));
              const size = sizeCache.get(local);
              if (size) out += ` width="${size.width}" height="${size.height}"`;
            }
            if (!hasAttr(out, "loading")) {
              out += seen <= EAGER_PER_PAGE ? "" : ` loading="lazy"`;
            }
            if (!hasAttr(out, "decoding")) out += ` decoding="async"`;
            return out + ">";
          });

          fs.writeFileSync(file, html);

          // 3. Collect real pages for the sitemap.
          const rel = path.relative(dist, file).split(path.sep).join("/");
          if (!isRedirect && rel !== "404.html") {
            pages.push("/" + rel.replace(/(^|\/)index\.html$/, "$1"));
          }
        }

        if (site) {
          const urls = pages
            .sort()
            .map((p) => `  <url><loc>${new URL(p, site).href}</loc></url>`)
            .join("\n");
          fs.writeFileSync(
            path.join(dist, "sitemap.xml"),
            `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
          );
        }
      },
    },
  };
}
