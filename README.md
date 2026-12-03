# Sarkpont – bemutató hírportál

Statikus HTML/CSS/JavaScript alapú, mobilbarát demonstrációs hírportál. A cikkek **mintatartalmak**, nem valódi hírek.

## Telepítés GitHubra

1. Hozz létre egy GitHub repositoryt (például `sarkpont`).
2. Töltsd fel a **ZIP-ben található fájlokat** a repository gyökérkönyvtárába (`index.html`, `cikk.html`, `style.css`, `script.js`, `articles.js`). Ne a ZIP-fájlt töltsd fel!
3. GitHubon: `Add file` → `Upload files` → `Commit changes`.

## Cloudflare Pages közzététel

1. Cloudflare Dashboard → **Workers & Pages** → **Create** → **Pages** → **Connect to Git** (a felület elnevezése változhat).
2. Engedélyezd a GitHub-kapcsolatot, válaszd ki a `sarkpont` repositoryt.
3. Framework preset: **None**. Build command: **üresen hagyni**. Build output directory: **/** (vagy a felületen `.`).
4. Deploy. Néhány perc után kapsz egy `*.pages.dev` címet.

## Cikkek szerkesztése

Az `articles.js` fájlban találod a három demonstrációs cikk szövegét. A kezdőoldali cikkajánlók az `index.html` fájlban találhatók. Ez egy első, egyszerű verzió; később Astro és szerkesztőségi adminfelület is hozzáadható.

## Megjegyzések

- A Google Fonts betöltéséhez internetkapcsolat szükséges; hiányában rendszerbetűtípusokat használ.
- Az oldal nem tartalmaz valódi kapcsolatfelvételi űrlapot, analitikát vagy szerkesztőségi bejelentkezést.
- Közzététel előtt a mintacikkeket valós, ellenőrzött tartalomra kell cserélni.
