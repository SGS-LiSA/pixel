# File di lavoro delle app

Le app pubblicate si costruiscono da qui. Non si modifica a mano `index.html`: si cambiano questi file e si ricostruisce.

    python3 sorgenti/pixel/build.py
    python3 sorgenti/gocciolina/build.py
    python3 sorgenti/supercorpo/build.py

Prima Pixel, poi Gocciolina, che ne riprende caratteri e `sw.js`. Serve internet, per scaricare i caratteri. Prima di pubblicare va aumentato il numero in «versione» dentro il `build.py` dell'app.

- `pixel/`: `orig.html` (tappe 1-2), `lines`, `css` e `js` (tappe 3-4), `lines2`, `css2` e `js2` (tappe 5-10), `foto.json` (foto della tappa 7). Escono anche `pagina.html` e `Copione Pixel.html`, con le battute da registrare.
- `gocciolina/`: `orig.html` e le correzioni in `build.py`.
- `supercorpo/`: `core.js` (motore), `chars.js` e `chars2.js` (personaggi e carte), `app.js` (capitoli, quiz, navigazione), `new.js` (Denti, Sensi, Sonno, sfida del giorno), `games.js` (minigiochi), `style.css`. Prende caratteri e `sw.js` da Gocciolina già costruita; non serve internet. Un minigioco nuovo va aggiunto a `GAMES`, in fondo a `games.js`.
- `foto/`: come sono state scelte le foto vere (`real.py`, `pick.py`) e create quelle dell'IA (`gen.py`). I crediti sono in `CREDITI.md`.
- `prove/`: partite automatiche. `cr7.js`, `s7.js` e `off7.js` usano Chromium con Playwright; `full.py`, `full7.py`, `prova.py` e `foto2.py` usano WebKitGTK 2.36, cioè il motore di Safari 15, in un contenitore Ubuntu 22.04 con questa cartella montata in `/t` (`inst.sh` lo installa). Per Super Corpo, con Chromium: `supercorpo.js` (partite), `supercorpo_misure.js`, `supercorpo_extra.js` (salvataggi, movimento ridotto) e `supercorpo_icone.js` (rifà le icone e prova senza internet); con WebKitGTK: `supercorpo_webkit.py`.

## Regole per l'iPad (Safari 15)

- Script dentro `(function(){ ... })()`, mai in un blocco `{ }` da solo.
- Nelle animazioni scrivere sempre anche `from`, non solo `to`.
- Preferire flex alle griglie con colonne `1fr`; dare agli SVG larghezza e altezza.
- Non usare `replaceAll`, `.at()` e lookbehind.
- La repo è pubblica: niente nomi, foto di persone o dati di famiglia.
