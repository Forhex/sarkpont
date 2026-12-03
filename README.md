# Sarkpont 2.0 – statikus hírportál bemutató

Klasszikus és modern stílusú, sötétkék–zöld–fehér–fekete, mobilbarát statikus oldal. Nincs szükség npm-re, Node.js-re, adatbázisra vagy build lépésre.

## Fájlok
- `index.html` – címlap, keresés, rovatok, cikkajánlók
- `cikk.html` – cikkoldal sablon
- `articles.js` – három demonstrációs cikk szövege és megjelenítése
- `style.css` – teljes arculat és mobilos megjelenés
- `script.js` – menü, keresés, rovat-szűrés, dátum

## GitHubra frissítés
1. A ZIP-et csomagold ki.
2. A GitHub Desktopban nyisd meg a már meglévő `Forhex/sarkpont` repository helyi mappáját: Repository → Show in Explorer.
3. Az öt fájlt (`index.html`, `cikk.html`, `articles.js`, `style.css`, `script.js`) és a README-t másold közvetlenül a repository főkönyvtárába, a régi fájlokat felülírva. Ne hozz létre új `sarkpont-2` almappát.
4. GitHub Desktop: Commit to main → Push origin.
5. Cloudflare Workers & Pages → sarkpont → Deployments: ellenőrizd, hogy elindult-e az új deployment. GitHub-integráció esetén automatikus lehet; manuális telepítésnél külön új deployment szükséges.
6. Frissítsd az oldalt Ctrl+F5 billentyűvel.

## Új cikk
Az `articles.js` `articles` objektumában adj hozzá új azonosítót, címet, kategóriát, összefoglalót és body HTML-t. A címlapon az `index.html` fájlban hozz létre hozzá linket `cikk.html?id=azonosito` formában. A cikkek jelenleg demonstrációs mintaszövegek, nem ellenőrzött hírek.

## Megjegyzések
- A keresés és szűrés csak a címlapon felsorolt három cikkre működik.
- A felület nem tartalmaz valódi adminisztrációt, belépést vagy hírlevélküldést.
- A rovatok egyelőre a létező mintacikkeket szűrik; nincsenek külön rovatoldalak.
- Éles hírszolgáltatás előtt szükséges impresszum, adatkezelési tájékoztató (ha releváns), szerkesztőségi szabályzat, valódi forrásellenőrzés és megfelelő képhasználati jogok.
