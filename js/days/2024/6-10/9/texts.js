/* Giorno 9 — testi (it/en) */
registerDay(9, {
  t: "Il frammentatore del disco",
  d: "Il disco della posta ha file in cartelle: conta le dimensioni. Ogni riga è un file: <code>cartella/sottocartella/nome dimensione</code>. La dimensione di una cartella include tutto ciò che contiene. <b>P1:</b> somma le dimensioni delle cartelle (la radice esclusa) che non superano 100. <b>P2:</b> il disco può contenere al massimo 200: dimensione della cartella più piccola da cancellare per rientrare nel limite.",
  ex: "docs/a.txt 15\ndocs/b/c.txt 70\nimg/d.png 200\nimg/e.png 90",
  kind: "files",
  p: { lim: 100, keep: 200, ico: ["✉️", "📮", "🦌"], tg: "✉️" },
  insp: "Disk Fragmenter",
});
DAYEN[9] = {
  t: "The Disk Fragmenter",
  d: "The mailroom disk has files in folders: count the sizes. Each row is a file: <code>folder/subfolder/name size</code>. A folder's size includes everything inside it. <b>P1:</b> add up the sizes of folders (root excluded) not larger than 100. <b>P2:</b> the disk can hold at most 200: size of the smallest folder to delete to fit within the limit.",
};
DAYVIS[9] = {
  it: "Le barre sono le dimensioni delle cartelle; in giallo quelle che contano per la Parte 1.",
  en: "Bars are folder sizes; yellow ones count for Part 1.",
};
DAYHELP[9] = [
  "Una riga per file: percorso e dimensione (es. a/b/x.txt 40).",
  "One row per file: path and size (e.g. a/b/x.txt 40).",
  "Somma delle cartelle piccole",
  "Sum of small folders",
  "Cartella da cancellare",
  "Folder to delete",
];
