# MARKO12 — sito ufficiale Marco Paonessa

Sito statico (HTML + CSS + JS, nessuna dipendenza, nessun build step).

## Struttura
- `index.html` — pagina unica: intro, hero, profilo, palmarès, carriera (6 blocchi), progetto 2027, gallery con lightbox, contatti
- `assets/css/style.css` — stile (palette dal logo: nero, bianco, rosso #EE2236; fucsia solo per il Flat Track 2027)
- `assets/js/main.js` — intro saltabile, menu mobile, reveal, filtri gallery, lightbox (frecce, tastiera, swipe), traduzioni IT/EN/ES
- `assets/brand/` — logo originale MARKO12 esportato dal PDF (non ridisegnato), Southside Hustler, favicon
- `assets/img/` — foto WebP (versione grande + `-s` per mobile), estratte dalle brochure 2026 e dalle 5 foto Flat Track
- `assets/fonts/` — Saira Extra Condensed e Archivo (OFL), self-hosted

## Vedere in locale
```
python3 -m http.server 8000
```
poi apri http://localhost:8000

## Da completare
- Foto prima gara 2013 `image(20261218-184035).webp` e SIC Supermoto Day 2018 `image(20261218-184150).webp`: sostituire i riquadri tratteggiati (cerca `TODO` in `index.html`).
- Le altre foto dell'`INDICE_FOTO.md` (Libreria ChatGPT) non sono ancora incluse.
- Audio del padre non trascritto: nessun contenuto preso dagli audio.
- Record "più giovane debuttante al mondo": non pubblicato, in attesa di verifica (usato "Debutto mondiale a 16 anni").

## Pubblicazione
Nessun deploy pubblico finché Marco non approva. Poi: Settings → Pages → branch `main`, cartella `/`.
