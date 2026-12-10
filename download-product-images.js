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
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

const tasks = Object.entries(catalogDefinitions).flatMap(([category, names], categoryIndex) =>
  names.map((name, itemIndex) => ({
    id: categoryIndex * 24 + itemIndex + 1,
    category,
    itemIndex,
    name,
    fileName: `${slug(category)}-${itemIndex + 1}-${slug(name)}.jpg`,
  })),
);

const imageHashes = new Set();
let nextTask = 0;
let completed = 0;
const concurrency = 6;

async function downloadTask(task) {
  for (let attempt = 0; attempt < 30; attempt += 1) {
    const seed = `sportzone-${task.id}-${slug(task.category)}-${slug(task.name)}-${attempt}`;
    const response = await fetch(`https://picsum.photos/seed/${seed}/800/800`, {
      redirect: "follow",
      signal: AbortSignal.timeout(45000),
    });

    if (!response.ok) {
      throw new Error(`Image request failed (${response.status}) for ${task.fileName}`);
    }

    const contentType = response.headers.get("content-type") || "";
    if (!contentType.startsWith("image/")) {
      throw new Error(`Expected an image for ${task.fileName}, received ${contentType}`);
    }

    const image = Buffer.from(await response.arrayBuffer());
    const hash = crypto.createHash("sha256").update(image).digest("hex");
    if (imageHashes.has(hash)) continue;

    imageHashes.add(hash);
    await fs.writeFile(path.join(outputDirectory, task.fileName), image);
    completed += 1;
    if (completed % 24 === 0 || completed === tasks.length) {
      console.log(`Downloaded ${completed}/${tasks.length} unique product photos`);
    }
    return;
  }

  throw new Error(`Could not find a unique photo for ${task.fileName} after 30 attempts`);
}

async function worker() {
  while (nextTask < tasks.length) {
    const task = tasks[nextTask];
    nextTask += 1;
    await downloadTask(task);
  }
}

await Promise.all(Array.from({ length: concurrency }, () => worker()));
console.log(`Downloaded ${completed} unique photos to public/assets/products`);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
