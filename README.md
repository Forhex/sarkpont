# SARKPONT 6.1 – telepítési útmutató (6.0-ra épül)

Ez a csomag a Sarkpont 5.0-s kódjára épül, és MEGŐRZI a korábbi hirdetés- és cikkfeltöltési logikát.

## Újdonságok

- **Címlapszerkesztő** az `admin.html` oldalon: egy vezető kiemelt hír, három „Fókuszban” hír és egy rendkívüli hír. A lejárat 6/12/24/48 óra vagy tudatosan kiválasztható kézi visszavonás. Alapértelmezés: 24 óra.
- **Automatikus lejárat**: a látogató böngészője a `homepage.json` dátumaiból számolja ki az érvényességet. Nem igényel időzített Cloudflare-feladatot. A cikk maga nem törlődik, az eredeti publikálási dátuma sem változik. Lejárt vagy üres kiemelési hely esetén a friss normál cikkekből választ a rendszer. Az oldal frissítésével azonnal újraértékeli; ha valaki folyamatosan nyitva tart egy lapot, az újratöltésig láthat korábbi kiemelést.
- **Látványosabb jelölés**: külön „★ KIEMELT HÍR” címke és elkülönülő, piros „RENDKÍVÜLI HÍR” sáv.
- **Alrovatok** mind a hat főrovat alatt, amelyek a szerkesztőben módosíthatók. Kattintható alrovat-menük és alrovatszűrés a nyilvános weboldalon.
- **Témacímkék** szabad szöveggel, cikkkeresésben és a cikk végén megjelenítve.
- **Kiemelés publikáláskor**: a cikk közzététele után a megfelelő címlapi helyre is feltehető.
- A vezető hírek csak a Címlapon jelennek meg, rovatoldalon nem.

## Biztonságos frissítés

1. A GitHub-repository jelenlegi tartalmáról készíts mentést, különösen: `articles.json`, `ads.json`, `media/`.
2. A ZIP-ben lévő fájlokat a GitHub `Forhex/sarkpont` repository főkönyvtárába tedd. Új fájl a `sections.json` és `homepage.json`.
3. **NE töröld, NE írd felül:** `articles.json`, `ads.json`, `media/` — ezek nincsenek a frissítőcsomagban.
4. Commit után ellenőrizd a Cloudflare új telepítését.
5. Admin: `https://sarkpont.sarkpontmedia.workers.dev/admin.html` — ugyanazzal a GitHub fine-grained tokennel kapcsolódhatsz, mint korábban.
6. Az adminban a **Címlapszerkesztő** és **Rovatok és alrovatok** panelek külön GitHub-mentéssel működnek. A mentés után a statikus oldalon új Cloudflare-telepítés kellhet.

## Adatformátumok

- `sections.json`: főrovat neve -> alrovatnevek tömbje. A főrovatokat az aktuális változatban nem szabad törölni, csak az alrovatokat módosítsd.
- `homepage.json`: `lead`, `focus` (legfeljebb 3 elem), `breaking`. Példa slot: `{ "id":"egy-cikk", "start":"2026-12-17T10:00:00.000Z", "expires":"2026-12-18T10:00:00.000Z", "duration":"24" }`. Időpont UTC ISO formátumú. A kézi kiemelés távoli dátumot kap.
- `articles.json`: a régi rekordok megmaradnak, az új cikkek `subcategory` mezőt és `tags` tömböt kaphatnak. A korábbi `featured` jelző a 6.0-s címlapi pozíciók kiválasztását már nem irányítja; a címoldali kiemelést az adminban újra kell beállítani.

## Fontos korlátok

- Az admin belépését a GitHub-token biztosítja a publikáláshoz; maga az `admin.html` statikus oldalként nyilvánosan megnyitható. Ez nem szerveroldali, többfelhasználós CMS.
- A tokennek továbbra is csak a `Forhex/sarkpont` repositoryhoz kell `Contents: Read and write` jogosultság. Soha ne töltsd fel vagy küldd el máshová.
- A GitHubon közzétett cikkek nem privát piszkozatok. A böngészős piszkozatmentés továbbra is helyi, ezért érdemes JSON biztonsági mentést is készíteni.
- Ha képet töltesz fel, az a `media/` könyvtárba kerül. A külső képek felhasználási jogát ellenőrizd.
- A GitHub API fájlmentések egymás után történnek. Ha a cikk mentése sikerül, de a kiemelésé nem, az admin külön figyelmeztet; a cikk ekkor már közzé lehet téve.
- Az új tartalom/kiemelés a GitHubra mentés után csak akkor látszik az éles weboldalon, ha a Cloudflare-en sikeresen települ a commit. Ellenőrizd a GitHub-integrációt és a Deployments fület.
- Az idő lejáratakor az oldal **nem módosítja vissza** a GitHub JSON-adatokat; a megjelenítési szabály automatikusan érvényteleníti a régi kiemelést. A statikus oldal frissítése szükséges a már megnyitott böngészőlapokon.
- Az új alrovat besorolása nem automatikus a régi cikkeknél; azokat egyenként lehet átsorolni.

---

## Sarkpont 6.1 – új adminfelület

Az admin.html most külön GitHub-tokenes belépőképernyőt jelenít meg. Sikeres GitHub-adatbetöltés után a korábbi funkciók külön szerkesztőségi nézetekben érhetők el:

- **Áttekintés:** publikált cikkek, a böngészőben mentett munkák, aktív címlapi helyek és hirdetések száma, gyorsműveletek.
- **Cikkek:** a 6.0-s cikkszerkesztő, előnézet, képfeltöltés, közzététel, helyi és JSON-mentés; új, kb. egy másodperces késleltetéssel működő **automatikus helyi munkamentés**. A korábbi helyi munkák kiválaszthatók és visszatölthetők. A mentés a böngésző helyi tárhelyén történik; inkognitó vagy böngészőadat-törlés esetén elveszhet. Több gép között nem szinkronizálódik. A GitHubra csak a Közzétéve állapotú cikkek publikálhatók.
- **Publikálás előtti ellenőrzés:** a kötelező mezők megléte és ajánlott szerkesztési elemek (kép, forráslink) jelzése. A források tényszerűségét és képhasználati jogokat ez nem ellenőrzi.
- **Címlap / Rovatok / Hirdetések:** a 6.0-s kezelés változatlan.
- **Médiatár:** a GitHub `media/` mappájának képeit listázza, fájlnév alapján szűri; egy kiválasztott kép borítóképnek vagy szövegközi képnek használható. Új képet a Cikkek oldalon tölthetsz fel. A képekhez tartozó jogi engedélyekről a szerkesztőnek kell gondoskodnia.
- **Verziókövetés:** közvetlen hivatkozás a GitHub `articles.json` commit-előzményeire. Ez NEM teljes adminon belüli változat-visszaállítás; a visszaállítás a GitHubon végezhető.
- **Kijelentkezés:** üríti a tokenmezőt és frissíti az adminoldalt. A helyi piszkozatokat nem törli.

### Biztonsági modell és korlátok

A token kizárólag az aktuális böngészőlap mezőjében/memóriájában marad, nem mentjük localStorage-ba, sessionStorage-ba vagy a weboldal kódjába. Az adminoldal HTML/JavaScript kódja továbbra is nyilvános, a GitHub jogosultságait a GitHub API ellenőrzi. Ez NEM szerveroldali autentikáció, és NEM többfelhasználós jogosultságrendszer. A sikeres belépés azt jelenti, hogy az adatok elérhetők; írási jogosultság csak az első mentéskor bizonyosodik be. Csak szűk jogosultságú, lejárattal rendelkező tokennel és megbízható gépen használd. Token kompromittálódásakor vond vissza a GitHubon.

### Telepítés

1. Készíts biztonsági másolatot a GitHub repositoryról.
2. A ZIP-ben található fájlokat a repository **gyökerébe** másold fel, felülírva a korábbi kódfájlokat.
3. Az `articles.json`, `ads.json` és `media/` mappa meglévő tartalmát **ne töröld / ne írd felül**; ezek nincsenek a frissítőcsomagban.
4. Commit, majd ellenőrizd a Cloudflare tényleges telepítését.
5. Nyisd meg az `admin.html` oldalt, jelentkezz be a korábbi fine-grained GitHub-tokeneddel.

### Nem része a 6.1-nek

Szerveroldali felhasználókezelés, több szerkesztő szerepkörei, külön privát szerveroldali piszkozatadatbázis, időzített publikálás, valódi olvasottsági statisztikai rendszer, automatikus képlicenc-ellenőrzés. Ezek későbbi, külön infrastruktúrát igénylő fejlesztések.
