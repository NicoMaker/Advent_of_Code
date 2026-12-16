# Advent of Code · Anni

Apri `index.html`, oppure pubblica la cartella su un server (es. GitHub Pages).

## Dove stanno i dati

| File                    | Contenuto                                                  |
| ----------------------- | ---------------------------------------------------------- |
| `data/years.json`       | nome, introduzione e titoli di ogni anno                   |
| `data/days/<anno>.json` | titoli, descrizioni, esempi e aiuti di ogni giorno (it/en) |
| `data/ui.json`          | testi dell'interfaccia                                     |
| `data/form-en.json`     | traduzioni comuni dei moduli                               |

La logica dei puzzle resta in `js/`.

## Dopo aver modificato un JSON

Su un server le modifiche si vedono subito. Se apri `index.html` dal disco, il browser
non può leggere i JSON e usa la copia in `data/offline/`: rigenerala con

```
node tools/build-data.js
```
