# Sarkpont 6.4 – Címlap és rovatoldalak célzott frissítése

## Változások
- A főoldali kiemelt rész alatt a **6 legfrissebb, publikált cikk** jelenik meg, 3 oszlop × 2 sor elrendezésben (szűkebb nézeten 2 vagy 1 oszlop).
- A **További cikkek betöltése** gomb minden kattintással további hat korábbi cikket jelenít meg. A sorrend a meglévő `SP.published()` dátum szerinti rendezésén alapul. A kiemelt cikk is megjelenhet a friss listában, mert a két blokk egymástól független.
- Rovat kiválasztásakor az összes oda tartozó publikált cikk látszik, nem csak a legfrissebb hat.
- A rovatoldalak és kereső találati oldalai fölötti felesleges függőleges távolság csökkent.
- A keresés és rovat- illetve alrovat-szűrés változatlanul működik, nem takarjuk el a keresett régebbi cikkeket.

## Feltöltés GitHubra
Cseréld le a repository gyökerében **csak** ezeket: `index.html`, `script.js`, `style.css`.
A meglévő `articles.json`, `homepage.json`, `sections.json`, `ads.json` és `media/` fájlokhoz/mappához **ne nyúlj**.
A legutóbbi Sarkpont 6.3 verzióra épül, ne régebbi verzióval kombináld.

A friss hírrács a weboldal betöltésekor tölti le az `articles.json`-t; az új publikáció Cloudflare-be telepítése után frissül.
