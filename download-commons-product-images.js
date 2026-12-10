const crypto = require("node:crypto");
const fs = require("node:fs/promises");
const path = require("node:path");

async function main() {
  const source = await fs.readFile(path.join(process.cwd(), "script.js"), "utf8");
  const start = source.indexOf("const catalogDefinitions =");
  const end = source.indexOf("\n};", start) + 3;
  if (start < 0 || end < 3) {
    throw new Error("Could not locate catalogDefinitions in script.js");
  }

  const definitionBlock = source
    .slice(start, end)
    .replace("const catalogDefinitions =", "const catalogDefinitionsExport =");
  let catalogDefinitions;
  eval(`${definitionBlock}; catalogDefinitions = catalogDefinitionsExport;`);

  const outputDirectory = path.join(process.cwd(), "public", "assets", "products");
  await fs.mkdir(outputDirectory, { recursive: true });

  function slug(value) {
    return value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
  }

  const products = Object.entries(catalogDefinitions).flatMap(([category, names], categoryIndex) =>
    names.map((name, itemIndex) => ({
      id: categoryIndex * 24 + itemIndex + 1,
      category,
      name,
      imageName: `${slug(category)}-${itemIndex + 1}-${slug(name)}.jpg`,
    })),
  );

  const usedHashes = new Set();
  const usedUrls = new Set();
  const credits = [];
  let nextProduct = 0;
  let completed = 0;

  async function searchCommons(query) {
    const parameters = new URLSearchParams({
      action: "query",
      generator: "search",
      gsrsearch: query,
      gsrnamespace: "6",
      gsrlimit: "35",
      prop: "imageinfo",
      iiprop: "url|extmetadata",
      iiurlwidth: "800",
      format: "json",
    });
    const response = await fetch(`https://commons.wikimedia.org/w/api.php?${parameters}`, {
      headers: { "User-Agent": "SportZoneCatalog/1.0 (local sports commerce demo)" },
      signal: AbortSignal.timeout(45000),
    });
    if (!response.ok) throw new Error(`Wikimedia search failed (${response.status}) for "${query}"`);
    const data = await response.json();

    return Object.values(data.query?.pages || {})
      .sort((a, b) => a.index - b.index)
      .map((page) => {
        const info = page.imageinfo?.[0];
        if (!info) return null;
        const url = info.thumburl || info.url;
        if (!url || usedUrls.has(url)) return null;
        return { page, info, url };
      })
      .filter(Boolean);
  }

  async function downloadCandidate(candidate) {
    const response = await fetch(candidate.url, {
      headers: { "User-Agent": "SportZoneCatalog/1.0 (local sports commerce demo)" },
      signal: AbortSignal.timeout(45000),
    });
    if (!response.ok) return null;
    const contentType = response.headers.get("content-type") || "";
    if (!contentType.startsWith("image/jpeg")) return null;
    const image = Buffer.from(await response.arrayBuffer());
    if (image.length < 5000 || image[0] !== 0xff || image[1] !== 0xd8) return null;
    const hash = crypto.createHash("sha256").update(image).digest("hex");
    if (usedHashes.has(hash)) return null;
    usedHashes.add(hash);
    usedUrls.add(candidate.url);
    return image;
  }

  async function downloadProduct(product) {
    const queries = [
      `${product.name} ${product.category}`,
      `${product.category} ${product.name.split(" ").slice(-2).join(" ")}`,
      `${product.category} sports equipment`,
    ];

    for (const query of queries) {
      const candidates = await searchCommons(query);
      for (const candidate of candidates) {
        const image = await downloadCandidate(candidate);
        if (!image) continue;

        await fs.writeFile(path.join(outputDirectory, product.imageName), image);
        const metadata = candidate.info.extmetadata || {};
        credits.push({
          product_id: product.id,
          product: product.name,
          category: product.category,
          source_title: candidate.page.title,
          source_url: candidate.info.descriptionurl,
          author: metadata.Artist?.value?.replace(/<[^>]*>/g, "").trim() || "See source page",
          license: metadata.LicenseShortName?.value || "See source page",
          license_url: metadata.LicenseUrl?.value || "",
        });
        completed += 1;
        if (completed % 24 === 0 || completed === products.length) {
          console.log(`Downloaded ${completed}/${products.length} unique sports photos`);
        }
        return;
      }
    }

    throw new Error(`No unique Commons photo found for ${product.name}`);
  }

  async function worker() {
    while (nextProduct < products.length) {
      const product = products[nextProduct];
      nextProduct += 1;
      await downloadProduct(product);
      await new Promise((resolve) => setTimeout(resolve, 120));
    }
  }

  await Promise.all(Array.from({ length: 3 }, () => worker()));
  const csv = [
    "product_id,product,category,source_title,source_url,author,license,license_url",
    ...credits.map((item) =>
      [
        item.product_id,
        item.product,
        item.category,
        item.source_title,
        item.source_url,
        item.author,
        item.license,
        item.license_url,
      ]
        .map((value) => `"${String(value).replace(/"/g, '""')}"`)
        .join(","),
    ),
  ].join("\r\n");
  await fs.writeFile(path.join(outputDirectory, "image-credits.csv"), csv, "utf8");
  console.log(`Downloaded ${completed} unique sports product photos with image credits`);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
