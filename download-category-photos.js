const crypto = require("node:crypto");
const fs = require("node:fs/promises");
const path = require("node:path");

async function main() {
  const source = await fs.readFile(path.join(process.cwd(), "script.js"), "utf8");
  const start = source.indexOf("const catalogDefinitions =");
  const end = source.indexOf("\n};", start) + 3;
  if (start < 0 || end < 3) throw new Error("Could not locate catalogDefinitions");

  const definitionBlock = source
    .slice(start, end)
    .replace("const catalogDefinitions =", "const catalogDefinitionsExport =");
  let catalogDefinitions;
  eval(`${definitionBlock}; catalogDefinitions = catalogDefinitionsExport;`);

  const outputDirectory = path.join(process.cwd(), "public", "assets", "products");
  await fs.mkdir(outputDirectory, { recursive: true });

  const usedHashes = new Set();
  const usedUrls = new Set();
  const credits = [];
  const sleep = milliseconds => new Promise(resolve => setTimeout(resolve, milliseconds));
  let apiQueue = Promise.resolve();

  function slug(value) {
    return value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
  }

  function fileName(category, index, name) {
    return `${slug(category)}-${index + 1}-${slug(name)}.jpg`;
  }

  function searchCommons(query) {
    const request = async () => {
      await sleep(1100);
      const parameters = new URLSearchParams({
        action: "query",
        generator: "search",
        gsrsearch: query,
        gsrnamespace: "6",
        gsrlimit: "50",
        prop: "imageinfo",
        iiprop: "url|extmetadata",
        iiurlwidth: "800",
        format: "json",
      });

      for (let attempt = 0; attempt < 5; attempt += 1) {
        const response = await fetch(`https://commons.wikimedia.org/w/api.php?${parameters}`, {
          headers: { "User-Agent": "SportZoneCatalog/1.0 (local sports commerce demo)" },
          signal: AbortSignal.timeout(45000),
        });
        if (response.status === 429 || response.status === 503) {
          await sleep(2000 * (attempt + 1));
          continue;
        }
        if (!response.ok) throw new Error(`Commons search failed (${response.status}): ${query}`);
        const data = await response.json();
        return Object.values(data.query?.pages || {})
          .sort((a, b) => a.index - b.index)
          .map(page => ({ page, info: page.imageinfo?.[0] }))
          .filter(item => item.info && (item.info.thumburl || item.info.url));
      }

      throw new Error(`Commons rate limit persisted for search "${query}"`);
    };

    const result = apiQueue.then(request);
    apiQueue = result.then(() => undefined, () => undefined);
    return result;
  }

  async function getUniqueJpeg(candidate) {
    const imageUrl = candidate.info.thumburl || candidate.info.url;
    if (usedUrls.has(imageUrl)) return null;

    for (let attempt = 0; attempt < 4; attempt += 1) {
      const response = await fetch(imageUrl, {
        headers: { "User-Agent": "SportZoneCatalog/1.0 (local sports commerce demo)" },
        signal: AbortSignal.timeout(45000),
      });
      if (response.status === 429 || response.status === 503) {
        await sleep(1200 * (attempt + 1));
        continue;
      }
      if (!response.ok) return null;
      const image = Buffer.from(await response.arrayBuffer());
      if (image.length < 5000 || image[0] !== 0xff || image[1] !== 0xd8) return null;

      const hash = crypto.createHash("sha256").update(image).digest("hex");
      if (usedHashes.has(hash)) return null;

      usedHashes.add(hash);
      usedUrls.add(imageUrl);
      return image;
    }

    return null;
  }

  let total = 0;
  for (const [category, names] of Object.entries(catalogDefinitions)) {
    let categoryCount = 0;
    for (const query of [`${category} sport`, `${category} sports equipment`, category]) {
      const candidates = await searchCommons(query);
      let nextCandidate = 0;

      async function candidateWorker() {
        while (categoryCount < names.length && nextCandidate < candidates.length) {
          const candidate = candidates[nextCandidate];
          nextCandidate += 1;
          const image = await getUniqueJpeg(candidate);
          if (!image) continue;

          const itemIndex = categoryCount;
          categoryCount += 1;
          total += 1;
          await fs.writeFile(
            path.join(outputDirectory, fileName(category, itemIndex, names[itemIndex])),
            image,
          );
          const metadata = candidate.info.extmetadata || {};
          credits.push({
            product_id: total,
            product: names[itemIndex],
            category,
            source_title: candidate.page.title,
            source_url: candidate.info.descriptionurl,
            author: metadata.Artist?.value?.replace(/<[^>]*>/g, "").trim() || "See source page",
            license: metadata.LicenseShortName?.value || "See source page",
            license_url: metadata.LicenseUrl?.value || "",
          });
        }
      }

      await Promise.all(Array.from({ length: 6 }, () => candidateWorker()));
      if (categoryCount === names.length) break;
    }

    if (categoryCount !== names.length) {
      throw new Error(`Only ${categoryCount}/${names.length} unique JPEGs found for ${category}`);
    }
    console.log(`Downloaded ${categoryCount} unique ${category} photos (${total}/384 total)`);
  }

  const csv = [
    "product_id,product,category,source_title,source_url,author,license,license_url",
    ...credits.map(item =>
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
        .map(value => `"${String(value).replace(/"/g, '""')}"`)
        .join(","),
    ),
  ].join("\r\n");
  await fs.writeFile(path.join(outputDirectory, "image-credits.csv"), csv, "utf8");
  console.log(`Downloaded ${total} unique Commons photos with source and license credits`);
}

main().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
