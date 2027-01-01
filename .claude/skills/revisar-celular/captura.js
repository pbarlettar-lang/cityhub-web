// Revisión en vista de celular: abre la página como un iPhone y un Android y guarda fotos.
// Uso (desde la raíz del repo): node .claude/skills/revisar-celular/captura.js [ruta.html ...]
// Sin rutas, revisa index.html. Fotos en /tmp/revisar-celular/.
const { chromium, devices } = require("playwright");
const http = require("http"), fs = require("fs"), path = require("path");
const raiz = process.cwd();
const paginas = process.argv.slice(2).length ? process.argv.slice(2) : ["index.html"];
const salida = "/tmp/revisar-celular";
const tipos = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".json": "application/json",
  ".png": "image/png", ".jpg": "image/jpeg", ".svg": "image/svg+xml", ".mp4": "video/mp4", ".webmanifest": "application/manifest+json" };
const servidor = http.createServer((req, res) => {
  let p = decodeURIComponent(req.url.split("?")[0]);
  if (p.endsWith("/")) p += "index.html";
  const f = path.join(raiz, p);
  if (!f.startsWith(raiz) || !fs.existsSync(f)) { res.writeHead(404); return res.end(); }
  res.writeHead(200, { "Content-Type": tipos[path.extname(f)] || "application/octet-stream" });
  fs.createReadStream(f).pipe(res);
});
(async () => {
  fs.mkdirSync(salida, { recursive: true });
  await new Promise(r => servidor.listen(0, "127.0.0.1", r));
  const base = `http://localhost:${servidor.address().port}/`;
  const navegador = await chromium.launch();
  let problemas = 0;
  for (const [nombre, equipo] of [["iphone", devices["iPhone 13"]], ["android", devices["Pixel 7"]]]) {
    const ctx = await navegador.newContext({ ...equipo });
    for (const pag of paginas) {
      const page = await ctx.newPage();
      const errores = [];
      page.on("pageerror", e => errores.push(e.message));
      await page.goto(base + pag.replace(/^\.?\//, ""), { waitUntil: "load", timeout: 30000 }).catch(e => errores.push(e.message));
      await page.waitForTimeout(1500);
      const ancho = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
      const foto = path.join(salida, `${nombre}_${pag.replace(/[\/\\]/g, "_")}.png`);
      await page.screenshot({ path: foto, fullPage: true });
      console.log(`${nombre} · ${pag} → ${foto}`);
      if (ancho > 1) { problemas++; console.log(`  ⚠ se sale ${ancho}px a lo ancho (aparece scroll de lado)`); }
      for (const e of errores) { problemas++; console.log(`  ⚠ error de JavaScript: ${e}`); }
      await page.close();
    }
    await ctx.close();
  }
  await navegador.close(); servidor.close();
  console.log(problemas ? `${problemas} aviso(s): revisar antes del PR.` : "Sin avisos. Mira las fotos igual.");
})();
