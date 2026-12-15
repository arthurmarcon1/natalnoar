// Monta o vídeo tutorial da área da cliente a partir da gravação de tests/video/area-gravar.mjs.
//   node tests/video/area-montar.mjs <pasta-da-gravacao> <saida.mp4> <foto-da-galeria> [outras fotos da galeria...] [--ate=segundos]
// Desenha tests/video/area-video.html quadro a quadro (1080 × 1920, 30 fps) e junta com o ffmpeg.
import { chromium } from "playwright";
import { copyFileSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { basename, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { execFileSync } from "node:child_process";

const args = process.argv.slice(2), ate = +(args.find(a => a.startsWith("--ate=")) || "").slice(6) || 0;
const [pasta, saida, ...fotos] = args.filter(a => !a.startsWith("--")).map(a => resolve(a));
const aqui = fileURLToPath(new URL(".", import.meta.url));
const fps = 30, G = JSON.parse(readFileSync(join(pasta, "gravacao.json"), "utf8"));
copyFileSync(join(aqui, "area-video.html"), join(pasta, "compor.html"));
copyFileSync(join(aqui, "../../public/assets/marca/postagi.png"), join(pasta, "marca.png"));
G.galeria = fotos.map((f, i) => { const n = `galeria-${i}-${basename(f)}`; copyFileSync(f, join(pasta, n)); return n; });
G.fps = fps;

const quadros = join(pasta, "saida"); rmSync(quadros, { recursive: true, force: true }); mkdirSync(quadros);
const b = await chromium.launch({ args: ["--allow-file-access-from-files"] });
const pg = await b.newPage({ viewport: { width: 1080, height: 1920 } });
const erros = []; pg.on("pageerror", e => erros.push(e.message));
await pg.goto("file://" + join(pasta, "compor.html"));
await pg.evaluate(g => { window.G = g; }, G);
await pg.evaluate(() => document.fonts.ready);
const dur = await pg.evaluate(() => window.preparar());
const total = Math.round((ate || dur) * fps), palco = pg.locator("#palco");
for (let i = 0; i < total; i++) {
  await pg.evaluate(t => window.quadro(t), i / fps);
  await palco.screenshot({ path: join(quadros, `${String(i).padStart(5, "0")}.jpg`), type: "jpeg", quality: 93 });
  if (i % fps === 0) process.stdout.write(`\r${i / fps} s de ${Math.round(total / fps)}`);
}
await b.close();
if (erros.length) { console.error("\nErros na página:", erros); process.exit(1); }
execFileSync("ffmpeg", ["-hide_banner", "-loglevel", "error", "-y", "-framerate", String(fps), "-i", join(quadros, "%05d.jpg"), "-c:v", "libx264", "-preset", "slow", "-crf", "20", "-pix_fmt", "yuv420p", "-movflags", "+faststart", saida], { stdio: "inherit" });
console.log(`\nPronto: ${saida} (${total} quadros, ${(total / fps).toFixed(1)} s)`);
