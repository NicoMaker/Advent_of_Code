# Advent of Code · calendari 2017–2026

Apri `index.html` (nessuna build): la prima pagina è la scelta dell'anno, da ogni calendario si può tornare con **← Anni**,
e dalla barra di ogni giorno con il pulsante 🗓.

## Struttura (uguale per tutti gli anni)

```
js/days/<anno>/year.js                       nome, intro, titoli ufficiali
js/days/<anno>/<1-5|6-10|…>/<N>/texts.js     titolo, descrizione, esempio, aiuti (it/en)
js/days/<anno>/<…>/<N>/solver.js             calcolo di Parte 1 e Parte 2
js/days/<anno>/<…>/<N>/form.js               modulo guidato (con le icone scelte)
js/days/<anno>/<…>/<N>/view.js               grafico / disegno
js/kinds/*.js                                meccaniche dei puzzle usate dai giorni 2017–2025
```

I giorni di un anno si caricano solo quando apri quell'anno. I puzzle sono **versioni originali in stile Advent of Code**
(ispirate al titolo ufficiale, indicato nel riepilogo di ogni giorno): non sono gli input personali del sito.
