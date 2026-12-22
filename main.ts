// Room 520 · 最后一盏灯 —— 书童
// make.fun「Make the best escape room game」参赛入口（Node 22，零依赖）。
// 把 game/ 与 screenshots/ 复制到 /output（本地用 MAKEFUN_OUTPUT_DIR 代替），
// 并用官方 vendor 库的 buildDossier 写 /output/dossier.json 交给评委。
// 本地试玩：node serve.ts 后打开 http://localhost:5200 ，或直接打开 game/index.html。

import { cpSync, existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier, type DossierCaps } from "./vendor/makefun-game.ts";

const here = fileURLToPath(new URL(".", import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(out, { recursive: true });
cpSync(join(here, "game"), join(out, "game"), { recursive: true });
mkdirSync(join(out, "screenshots"), { recursive: true });
if (existsSync(join(here, "screenshots"))) {
  cpSync(join(here, "screenshots"), join(out, "screenshots"), { recursive: true });
}

const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

writeFileSync(join(out, "dossier.json"), buildDossier(out, caps));
console.log(`Room 520 handed in: game + screenshots + dossier.json -> ${out}`);
