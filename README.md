# Sarkpont 3.0 – cikkszerkesztő

## Telepítés
1. Másold az összes fájlt a `Forhex/sarkpont` GitHub-repository gyökerébe (a korábbi fájlokat írd felül).
2. A Cloudflare Workers-projektet telepítsd újra, ha a GitHub commit nem indít automatikus deploymentet.
3. Nyisd meg a `https://<saját-címed>/admin.html` címet.

## GitHub token
A szerkesztő közvetlenül a GitHub API-n keresztül frissíti az `articles.json` fájlt. Ehhez GitHub **fine-grained personal access token** szükséges:
- Resource owner: a `Forhex` fiók.
- Repository access: **Only select repositories** → `sarkpont`.
- Repository permissions → **Contents: Read and write**.
- Rövid lejárati idő javasolt; a tokent senkinek ne küldd el.
- A token a szerkesztő memóriájában marad, az oldal nem menti `localStorage`-ba. A piszkozatot viszont helyben menti.

Ez a prototípus **nem valódi, szerveroldali bejelentkezési rendszer**. Az `admin.html` nyilvánosan megnyitható, de érvényes GitHub token nélkül nem tud a repositoryba írni. Ne használj általános vagy túl széles jogosultságú tokent.

## Publikálás
1. A szerkesztőben add meg a tokent, kattints a kapcsolódásra.
2. Írd meg a cikket, válaszd a `Közzétéve` állapotot.
3. Kattints a `Mentés a GitHubra` gombra. A repository `articles.json` fájlja frissül.
4. A Cloudflare-en az új deployment után jelenik meg a cikk. **Ha a Cloudflare projekted manuálisan telepített, a GitHub commit önmagában nem frissíti az éles oldalt.** Ilyenkor újra kell telepítened a projektet, vagy később Git-integrációt kell beállítanod.

A cikkoldalak `cikk.html?id=<azonosító>` címen nyílnak meg. A nyilvános repository miatt az admin nem engedi a piszkozat GitHubra mentését: az ilyen szöveg máskülönben a JSON-adatfájlból elolvasható lenne. A piszkozatot csak helyben tárold.

## Korlátok
- Az admin egyszerű, egyfős szerkesztő, nem többfelhasználós CMS.
- A képek HTTPS URL-ként adhatók meg, külön képfeltöltés még nincs.
- A címlap a dinamikus cikklistát használja, de a régi, statikus oldalsó ajánlók demonstrációs elemek maradtak.
- A statikus site `articles.json` fájlját a Cloudflare-deployment során kell frissíteni.
- A projekt fejlesztői prototípus, éles médiavállalathoz később hitelesítés, jogosultságkezelés, biztonsági felülvizsgálat és tartalomkezelő szükséges.
