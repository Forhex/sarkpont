# Sarkpont 4.0

Statikus hírportál és böngészőből használható egyfős szerkesztő. GitHub Contents API-n keresztül publikál; a Cloudflare deploy ettől külön lépés lehet.

## Telepítés

A ZIP-ben lévő fájlokat a `Forhex/sarkpont` repository **gyökerébe** kell másolni (nem külön `sarkpont-4` mappába). A meglévő fájlokat cseréld le, és töltsd fel az új `ads.json`, `ads.js` fájlokat is. Ha a GitHub webes feltöltője nem enged felülírni, szerkeszd a fájlokat külön vagy használj GitHub Desktopot. Ellenőrizd a Cloudflare telepítést.

## Admin

`/admin.html` — repository: `Forhex/sarkpont`; fine-grained GitHub PAT: kizárólag erre a repositoryra Contents Read and write. A token csak a böngésző memóriájában van; ne oszd meg, és nyilvános gépen ne használd. A nyilvános admin URL nem hitelesített belépés: a jogosultságot a GitHub token adja. Éles többfelhasználós CMS-hez szerveroldali autentikáció szükséges.

A cikkek `articles.json`-ban, a hirdetések `ads.json`-ban vannak. A képek `media/` alá kerülnek GitHub API-val (max. 4 MB; JPG/PNG/WebP/GIF). A Markdown szerkesztő támogatja a `**félkövér**`, `*dőlt*`, `## alcím`, `[szöveg](https://...)` és `![képaláírás](https://...)` formátumokat. A megjelenítő a szöveget HTML-escape-eli és csak korlátozott formázást enged.

Piszkozatot csak a helyi böngészőben tárolunk, mert a GitHub repository nyilvános. A helyi tárolás nem biztonságos hosszú távú mentés; rendszeresen készíts JSON biztonsági másolatot. Törölt cikk és hirdetés a Git történetében megmaradhat. Több egyidejű szerkesztő esetén SHA-konfliktus léphet fel: csatlakozz újra, mielőtt újra mentenél.

## Hirdetések

Saját banner: képfeltöltés, HTTPS céloldal, elhelyezés (főoldal / cikkoldal), aktív/inaktív kapcsoló. A megjelenő bannerek HIRDETÉS címkét kapnak. AdSense **nincs integrálva**, az külön későbbi feladat. Reklámok élesítése előtt adatvédelmi és sütikezelési megfelelés, hirdetői szerződés és egyéb jogi követelmények felülvizsgálata szükséges. Csak jogszerűen használható képeket tölts fel.

## Korlátok

A GitHubon tárolt képek publikusak; ne tölts fel titkos vagy szerzői jogilag nem engedélyezett tartalmat. A GitHub raw kép URL-ek nem professzionális képtár/CDN-helyettesítők; nagyobb forgalomnál Cloudflare R2/Images ajánlott. A GitHubra mentés nem garantálja az automatikus Cloudflare deployt.
