# Sarkpont 6.2 – márkanév- és LaTeX-frissítés

A csomag a 6.1-es weboldalra és a **6.1.1-es címlapi javításra** épül.

## Újdonságok
- A nyilvános fejléc, a címlap, a cikkoldal, a meta-leírás és a lábléc kísérleti/bemutató státuszra utaló feliratai lecserélve.
- Új felső felirat: **TÉNYEK · ÖSSZEFÜGGÉSEK · PERSPEKTÍVÁK**.
- Cikkekben KaTeX matematikai képletek: `\(E=mc^2\)` (szövegközi), `$$E=mc^2$$` vagy `\[E=mc^2\]` (külön sor).
- A cikkszerkesztőben két képletbeszúró gomb, képletek megjelenítése az előnézetben és a nyilvános cikkoldalon.
- Hosszú képleteknél vízszintes görgetés kisebb képernyőn.
- Az előző 6.1.1-es lejáró kiemelt hírek / Fókuszban hibajavítása benne van.

## Telepítés
1. Készíts biztonsági másolatot a jelenlegi repositoryról.
2. A ZIP-ben lévő fájlokat töltsd fel a `Forhex/sarkpont` GitHub-repository **gyökérkönyvtárába**, cseréld a megegyező nevű fájlokat.
3. Az új `math.js` fájlt is töltsd fel.
4. A meglévő `articles.json`, `ads.json` és `media/` tartalmához **ne nyúlj**; ezeket a ZIP nem tartalmazza.
5. A Cloudflare-telepítés után hard refresh (Ctrl+F5), majd tesztelj egy képletet az admin-előnézetben és az élő cikkoldalon.

## KaTeX és korlátok
- A KaTeX CSS és JS HTTPS-en a jsDelivr CDN-ről töltődik be (pinned 0.16.22). Internet nélküli helyzetben a LaTeX nyers formában maradhat; a cikkek szövege nem vész el.
- Nem teljes TeX-fordító; a `tikzpicture`, egyedi csomagok és komplex kereszthivatkozások nem támogatottak.
- A korábbi cikkek automatikusan megmaradnak. Ha a `articles.json` fájlban kifejezetten `demo: true` mintacikkek vannak, a cikkoldal megtart egy archív figyelmeztetést, hogy ne tűnjön valódi hírtudósításnak.
- A GitHub-token továbbra is csak a böngészőlap memóriájában marad.
- A GitHub/Cloudflare éles környezetében történő teljes végponti tesztet telepítés után végezd el.
