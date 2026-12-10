const fs = require("fs");
const path = require("path");

const source = fs.readFileSync(path.join(process.cwd(), "script.js"), "utf8");
const start = source.indexOf("const catalogDefinitions =");
const end = source.indexOf("\n};", start) + 3;
const definitionBlock = source
  .slice(start, end)
  .replace("const catalogDefinitions =", "const catalogDefinitionsExport =");

let catalogDefinitions;
eval(`${definitionBlock}; catalogDefinitions = catalogDefinitionsExport;`);

const output = path.join(process.cwd(), "public", "assets", "products");
fs.mkdirSync(output, { recursive: true });

const colors = [
  "#d7ff43", "#ff8a3d", "#75a7ff", "#bca7ff",
  "#ffb74d", "#58d7bd", "#e4ef80", "#8ed8ef",
  "#68cce8", "#ffc58e", "#9ed49f", "#ef9d9d",
  "#c2c8ff", "#d8bde8", "#bdcf86", "#f0b6c5",
];

function escapeXml(value) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function slug(value) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

let count = 0;

Object.entries(catalogDefinitions).forEach(([category, names], categoryIndex) => {
  names.forEach((name, itemIndex) => {
    const accent = colors[categoryIndex % colors.length];
    const hue = (categoryIndex * 27 + itemIndex * 11) % 360;
    const initials = category.slice(0, 2).toUpperCase();
    const number = String(categoryIndex * names.length + itemIndex + 1).padStart(3, "0");
    const words = name.split(" ");
    const lines = [];
    let line = "";

    words.forEach((word) => {
      if (`${line} ${word}`.trim().length > 24) {
        lines.push(line.trim());
        line = word;
      } else {
        line = `${line} ${word}`.trim();
      }
    });
    if (line) lines.push(line);

    const nameLines = lines.slice(0, 3).map((text, index) =>
      `<text x="76" y="${190 + index * 20}" font-size="15" font-family="Arial" font-weight="700" fill="#111">${escapeXml(text)}</text>`
    ).join("");

    const fileName = `${slug(category)}-${itemIndex + 1}-${slug(name)}.svg`;
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="900" height="900" viewBox="0 0 900 900">
      <defs>
        <linearGradient id="background" x1="0" y1="0" x2="1" y2="1">
          <stop stop-color="#f7f8f2"/>
          <stop offset="1" stop-color="hsl(${hue} 18% 86%)"/>
        </linearGradient>
      </defs>
      <rect width="900" height="900" rx="24" fill="url(#background)"/>
      <circle cx="690" cy="210" r="160" fill="${accent}" opacity=".82"/>
      <circle cx="690" cy="210" r="112" fill="none" stroke="#111" stroke-width="5" opacity=".12"/>
      <rect x="58" y="58" width="220" height="58" rx="29" fill="#111"/>
      <text x="168" y="94" text-anchor="middle" font-size="22" font-family="Arial" font-weight="800" fill="${accent}">
        ${escapeXml(category.toUpperCase())}
      </text>
      <path d="M330 255 C420 145 570 150 650 280 C710 380 660 520 545 625 C430 730 300 690 250 575 C205 470 250 345 330 255Z" fill="#fff" stroke="#111" stroke-width="10" opacity=".92"/>
      <path d="M300 285 C390 235 510 245 575 325" fill="none" stroke="${accent}" stroke-width="18" stroke-linecap="round"/>
      <circle cx="445" cy="440" r="92" fill="${accent}"/>
      <circle cx="445" cy="440" r="54" fill="none" stroke="#111" stroke-width="7"/>
      <text x="445" y="459" text-anchor="middle" font-size="52" font-family="Arial" font-weight="900" fill="#111">${initials}</text>
      <rect x="58" y="700" width="784" height="136" rx="18" fill="#fff" stroke="#dde0d6"/>
      <text x="76" y="745" font-size="12" font-family="Arial" font-weight="800" fill="#72776f">SPORTZONE / ${number}</text>
      ${nameLines}
      <rect x="58" y="836" width="784" height="6" rx="3" fill="${accent}"/>
    </svg>`;

    fs.writeFileSync(path.join(output, fileName), svg);
    count += 1;
  });
});

console.log(`Generated ${count} unique product images`);
