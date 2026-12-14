# Advent of Code 2026

Sito statico (HTML + CSS + JS, nessuna build): apri `index.html`.

## Struttura

La struttura di `css/` rispecchia quella di `js/`:

| JS                      | CSS                      | Contenuto                                                                          |
| ----------------------- | ------------------------ | ---------------------------------------------------------------------------------- |
| `js/core`               | `css/core`               | token, reset, tipografia, animazioni, pulsanti, schede, campi, risultati, grafici  |
| `js/components/layout`  | `css/components/layout`  | pagina, barra strumenti, barra giorni, piè di pagina, stato, link, giorno bloccato |
| `js/components/form`    | `css/components/form`    | modulo a griglia, a gruppi, parentesi                                              |
| `js/components/home`    | `css/components/home`    | hero, albero, palline, addobbi, personaggi, legenda                                |
| `js/components/day`     | `css/components/day`     | pagina del giorno, finestra riassunto                                              |
| `js/components/effects` | `css/components/effects` | sfondo/aurora, cielo, neve, lucine, progresso, scintille                           |

`css/style.css` contiene solo gli `@import`. I colori e le misure stanno in `css/core/tokens.css`.
I giorni sono in `js/days/<gruppo>/N/` (texts, solver, form, view).
