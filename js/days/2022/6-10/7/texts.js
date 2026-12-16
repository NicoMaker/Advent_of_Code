/* Giorno 7 — testi (it/en) */
registerDay(7, {
  t: "Niente spazio sul dispositivo",
  d: "Il dispositivo è pieno: somma le cartelle piccole e trova quale cancellare. Ogni riga è un file: <code>cartella/sottocartella/nome dimensione</code>. La dimensione di una cartella include tutto ciò che contiene. <b>P1:</b> somma le dimensioni delle cartelle (la radice esclusa) che non superano 100. <b>P2:</b> il disco può contenere al massimo 200: dimensione della cartella più piccola da cancellare per rientrare nel limite.",
  ex: "a/x.txt 40\na/b/y.txt 30\na/b/z.txt 50\nc/w.txt 120\nv.txt 10",
  kind: "files",
  p: { lim: 100, keep: 200, ico: ["🧭", "⛺", "❄️"], tg: "🧭" },
  insp: "No Space Left On Device",
});
DAYEN[7] = {
  t: "No Space Left on Device",
  d: "The device is full: add up the small folders and find which to delete. Each row is a file: <code>folder/subfolder/name size</code>. A folder's size includes everything inside it. <b>P1:</b> add up the sizes of folders (root excluded) not larger than 100. <b>P2:</b> the disk can hold at most 200: size of the smallest folder to delete to fit within the limit.",
};
DAYVIS[7] = {
  it: "Le barre sono le dimensioni delle cartelle; in giallo quelle che contano per la Parte 1.",
  en: "Bars are folder sizes; yellow ones count for Part 1.",
};
DAYHELP[7] = [
  "Una riga per file: percorso e dimensione (es. a/b/x.txt 40).",
  "One row per file: path and size (e.g. a/b/x.txt 40).",
  "Somma delle cartelle piccole",
  "Sum of small folders",
  "Cartella da cancellare",
  "Folder to delete",
];
