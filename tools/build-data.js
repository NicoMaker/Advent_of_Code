/* Rigenera data/offline/ a partire dai file JSON (serve solo per aprire index.html dal disco).
   Uso: node tools/build-data.js */
const fs = require("fs"),
  path = require("path");
const data = path.join(__dirname, "..", "data");
const names = [
  "years",
  "ui",
  "form-en",
  "config",
  "icons",
  "flags",
  "carols",
].concat(
  fs.readdirSync(path.join(data, "days")).map((f) => "days/" + f.slice(0, -5)),
);
for (const name of names) {
  const json = JSON.parse(fs.readFileSync(`${data}/${name}.json`, "utf8")),
    out = `${data}/offline/${name}.js`;
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(
    out,
    `/* generato da tools/build-data.js: modifica data/${name}.json */\nAOC_DATA[${JSON.stringify(name)}] = ${JSON.stringify(json)};\n`,
  );
}
console.log(`${names.length} file aggiornati in data/offline/`);
