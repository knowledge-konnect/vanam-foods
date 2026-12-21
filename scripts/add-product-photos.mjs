#!/usr/bin/env node
// Downloads the approved product photographs, saves optimised LOCAL copies in
// public/images/products/ (nothing is hotlinked), and optionally wires them into the catalogue.
//
//   npm i            (installs sharp, a devDependency)
//   node scripts/add-product-photos.mjs --apply --millet-url <pexels photo page URL>
//
// Offline / manual alternative: download the photos yourself, save them as
//   forest-honey.jpg  turmeric-powder.jpg  black-pepper.jpg  coffee-beans-wooden-bowl.jpg  foxtail-millet.jpg
// (any of .jpg .jpeg .png .webp) in one folder and run:  node scripts/add-product-photos.mjs --from-dir <folder> --apply
//
// Licence: Pexels photos are free for commercial use, no attribution required (pexels.com/license),
// but credit is recorded in public/images/ATTRIBUTIONS.md anyway.
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";
import sharp from "sharp";

const root = resolve(import.meta.dirname, "..");
const outDir = join(root, "public/images/products");
const args = process.argv.slice(2);
const flag = (name) => args.includes(name);
const opt = (name) => (args.includes(name) ? args[args.indexOf(name) + 1] : undefined);

const photos = [
  {
    key: "forest-honey",
    product: "forest-honey",
    page: "https://www.pexels.com/photo/clear-glass-jar-with-honey-8140790/",
    alt: "Glass jar of honey with a wooden dipper",
  },
  {
    key: "turmeric-powder",
    product: "turmeric-powder",
    page: "https://www.pexels.com/photo/close-up-shot-of-turmeric-powder-6220710/",
    alt: "Close-up of turmeric powder",
  },
  {
    key: "black-pepper",
    product: "black-pepper",
    page: "https://www.pexels.com/photo/close-up-shot-of-black-peppers-on-a-spoon-10487732/",
    alt: "Black peppercorns on a spoon",
  },
  {
    key: "coffee-beans-wooden-bowl",
    product: "araku-coffee-beans",
    page: "https://www.pexels.com/photo/coffee-beans-in-a-wooden-bowl-4589125/",
    alt: "Roasted coffee beans in a wooden bowl",
  },
  {
    // The supplied organicbitesindia.com reference is a retailer's own product image with no
    // reusable licence, so it is NOT used. Pass a commercially reusable replacement instead.
    key: "foxtail-millet",
    product: "foxtail-millet",
    page: opt("--millet-url"),
    alt: opt("--millet-alt") ?? "Foxtail millet grains",
  },
];

async function fromPexels(page) {
  const html = await (await fetch(page, { headers: { "user-agent": "Mozilla/5.0" } })).text();
  const og =
    html.match(/property="og:image"\s+content="([^"]+)"/)?.[1] ??
    html.match(/content="([^"]+)"\s+property="og:image"/)?.[1];
  if (!og) throw new Error(`no og:image found on ${page}`);
  const title = html.match(/property="og:title"\s+content="([^"]+)"/)?.[1] ?? "";
  const photographer = title.match(/Photo by (.+?) on Pexels/)?.[1] ?? "Pexels contributor";
  const url = `${og.split("?")[0]}?auto=compress&cs=tinysrgb&w=2400`;
  const res = await fetch(url);
  if (!res.ok) throw new Error(`download failed (${res.status}) for ${url}`);
  return { buffer: Buffer.from(await res.arrayBuffer()), photographer };
}

function fromDir(dir, key) {
  for (const ext of ["jpg", "jpeg", "png", "webp"]) {
    const file = join(dir, `${key}.${ext}`);
    if (existsSync(file)) return { buffer: readFileSync(file), photographer: "Pexels contributor" };
  }
  return undefined;
}

const dir = opt("--from-dir");
const done = [];
for (const photo of photos) {
  if (!photo.page && !dir) {
    console.log(
      `SKIP  ${photo.key}: no source (give --millet-url <commercially reusable photo page>)`,
    );
    continue;
  }
  try {
    const source = dir ? fromDir(resolve(dir), photo.key) : await fromPexels(photo.page);
    if (!source) {
      console.log(`SKIP  ${photo.key}: no file named ${photo.key}.(jpg|png|webp) in ${dir}`);
      continue;
    }
    // 5:6 matches the storefront product-card frame; "attention" keeps the subject in the crop.
    const file = join(outDir, `${photo.key}.webp`);
    const info = await sharp(source.buffer)
      .rotate()
      .resize(1000, 1200, { fit: "cover", position: "attention" })
      .webp({ quality: 78, effort: 6 })
      .toFile(file);
    console.log(
      `OK    ${photo.key}.webp  ${(info.size / 1024).toFixed(0)} KB  (${photo.page ?? "local file"})`,
    );
    done.push({ ...photo, photographer: source.photographer });
  } catch (error) {
    console.log(`FAIL  ${photo.key}: ${error.message}`);
  }
}

if (flag("--apply") && done.length) {
  // 1) wire into src/lib/products.ts
  const productsPath = join(root, "src/lib/products.ts");
  let ts = readFileSync(productsPath, "utf8");
  for (const photo of done) {
    const entry = `{ src: "/images/products/${photo.key}.webp", alt: "${photo.alt}" }`;
    if (ts.includes(`/images/products/${photo.key}.webp`)) continue;
    if (photo.key === "coffee-beans-wooden-bowl") {
      // Extra gallery image for the beans; the existing first image stays primary.
      const anchor = 'alt: "Close view of freshly roasted whole coffee beans",\n      },';
      if (!ts.includes(anchor)) throw new Error("beans anchor not found in products.ts");
      ts = ts.replace(anchor, `${anchor}\n      ${entry},`);
      continue;
    }
    const start = ts.indexOf(`id: "${photo.product}"`);
    const slot = ts.indexOf("images: [],", start);
    if (start < 0 || slot < 0) throw new Error(`no empty images slot for ${photo.product}`);
    ts = ts.slice(0, slot) + `images: [${entry}],` + ts.slice(slot + "images: [],".length);
  }
  writeFileSync(productsPath, ts);

  // 2) record sources
  const attrPath = join(root, "public/images/ATTRIBUTIONS.md");
  const rows = done
    .map(
      (p) =>
        `| \`products/${p.key}.webp\` | ${p.photographer} · ${p.page ?? "local file"} | Pexels License (free for commercial use) |`,
    )
    .join("\n");
  writeFileSync(attrPath, `${readFileSync(attrPath, "utf8").trimEnd()}\n${rows}\n`);
  console.log(
    "Wired into products.ts and ATTRIBUTIONS.md. Now run: npx prettier --write src/lib/products.ts && npm test",
  );
}
