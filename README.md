# Sarkpont 6.3 – célzott katolikus mottó és tudományos hivatkozások

**Ez csak egy módosításcsomag a Sarkpont 6.2-höz, nem teljes weboldal.**

## Módosítások
- Új nyilvános felső mottó: **KATOLIKUS SZELLEMISÉG · TUDOMÁNYOS IGÉNYESSÉG**. A korábbi mottó más előfordulásait a címlap és a cikkoldal láblécében is lecseréltük.
- Új *Tudományos / szakmai cikk* mód az admin szerkesztőjében.
- DOI-alapú Crossref-adatlekérés (ellenőrizendő), kézi forrásfelvitel és alap BibTeX-import.
- Szövegközi `[@kulcs]` hivatkozások: automatikus számozás és kattintható forrásjegyzék a cikk végén.
- Absztrakt, korlátok és tényleges lektor neve/ellenőrzési státusza; ábrák automatikus sorszámozása.
- Az adatok az adott cikk `science` mezőjében tárolódnak az `articles.json` fájlban. A régi cikkek változatlanul megjelennek.
- A helyi automatikus piszkozatmentés és visszatöltés a tudományos mezőket is kezeli.

## Telepítés
1. Készíts biztonsági másolatot a GitHub-repository aktuális állapotáról.
2. A ZIP-ben lévő **nyolc** módosított vagy új kódfájlt másold a `Forhex/sarkpont` repository főkönyvtárába, a meglévő azonos nevű fájlokat felülírva.
3. Az új `science.js` fájlt is töltsd fel ugyanide.
4. **Ne módosítsd** a `homepage.json`, `sections.json`, `articles.json`, `ads.json` állományokat vagy a `media/` mappát; egyik sincs benne ebben a csomagban.
5. Ellenőrizd a Cloudflare új telepítését; frissítsd az adminoldalt és a nyilvános oldalt `Ctrl+F5`-tel.

## Használat
1. Jelentkezz be az admin felületén a korábbi módon, nyiss egy cikket.
2. Válaszd a *Tudományos / szakmai cikk* módot, adj meg absztraktot és a bizonytalanságokat.
3. A hivatkozáskezelőben DOI alapján tölts be adatokat vagy add meg őket kézzel; rendelj a forráshoz pl. `lem1927` kulcsot, majd mentsd a forrást.
4. A cikk szövegébe írd `[@lem1927]`, vagy kattints a „Beszúrás” gombra. A megjelenésben ebből [1] lesz.
5. Előnézetben nézd meg a sorszámokat és a cikk végi „Hivatkozások” jegyzéket, majd publikálj.

## Korlátok
- A DOI-lekéréshez elérhető Crossref-szolgáltatás és böngészőből engedélyezett hálózati kapcsolat kell. Nem minden DOI szerepel a Crossrefben.
- A BibTeX-import egyszerű rekordokra való; összetett zárójelek, több rekord és LaTeX-makrók kézi javítást igényelhetnek.
- A program nem minősíti egy forrás minőségét, és nem végez valódi tudományos lektorálást. A szakmai ellenőrzés emberi feladat.
- Ez a csomag nem tartalmaz backend hitelesítést vagy privát piszkozat-szinkronizálást.
- Az éles Cloudflare telepítést külön kell kipróbálni.
