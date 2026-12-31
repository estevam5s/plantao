// Baixa a foto pública de cada bot (a que aparece em t.me/<bot>) para public/bots. Uso: node scripts/fotos.mjs bot1 bot2...
// Bot sem foto no Telegram fica de fora: ponha o logo do sistema à mão, quadrado de 176 px, em .webp. Depois acrescente o nome em src/lib/fotos.ts.
import { createRequire } from "node:module"; import { mkdirSync } from "node:fs";
const sharp = createRequire(import.meta.url)("sharp"); mkdirSync("public/bots", { recursive: true });
for (const u of process.argv.slice(2)) {
  const h = await (await fetch(`https://t.me/${u}`)).text(), i = h.match(/property="og:image" content="([^"]+)"/)?.[1];
  if (!i || i.includes("t_logo")) { console.log(u, "sem foto no Telegram"); continue; }
  await sharp(Buffer.from(await (await fetch(i)).arrayBuffer())).resize(176, 176, { fit: "cover" }).webp({ quality: 86 }).toFile(`public/bots/${u.toLowerCase()}.webp`); console.log(u, "ok");
}
