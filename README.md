# Le app per bambini

Giochi educativi che si installano sulla schermata Home dell'iPad e funzionano anche senza internet.

| App | Indirizzo | Cartella |
|---|---|---|
| Detective digitali con Pixel | https://sgs-lisa.github.io/pixel/ | principale |
| Il viaggio di Gocciolina | https://sgs-lisa.github.io/pixel/gocciolina/ | `gocciolina/` |
| Super Corpo (il corpo umano) | https://sgs-lisa.github.io/pixel/supercorpo/ | `supercorpo/` |

Ogni nuova app va in una sua cartella, con `index.html`, `sw.js`, `manifest.webmanifest` e le icone.

Con internet le app aprono sempre l'ultima versione pubblicata; senza internet usano la copia salvata. A ogni modifica di `index.html` vanno cambiati il numero in «versione» e il nome in `CACHE` dentro `sw.js` della stessa cartella. Il nome in `CACHE` deve cominciare con il nome dell'app.

I file di lavoro e le istruzioni per ricostruire le app sono in `sorgenti/`.
