# Sarkpont 5.0 – frissítés a 4.0-ról

## Telepítés

A ZIP a **módosított weboldalfájlokat** tartalmazza. A GitHub `Forhex/sarkpont` repository főkönyvtárába másold fel a ZIP-ben lévő fájlokat, a korábbi kódfájlokat felülírva. **NE töröld és NE írd felül az `articles.json`, `ads.json` és `media/` tartalmát**: ezek a meglévő cikkeidet, hirdetéseidet és képeidet tárolják. A frissítőcsomag ezért szándékosan nem tartalmazza az adatfájlokat.

A 4.0-ról frissítve a meglévő adatokkal működik. Új, üres repositoryhoz a 4.0 `articles.json` és `ads.json` fájljai is szükségesek.

## Újdonságok

- Hat rovat: Itthon, Külföld, Hit és tudomány, Gazdaság, Vélemény, Trash.
- Rovatnézetek a `?rovat=...` URL-paraméterrel. A régi rovatcímkéjű cikkek megmaradnak, át kell őket sorolni, ha az új menüpontokban szeretnéd látni őket.
- Sötét/világos mód, első alkalommal a rendszer beállítása szerint; kattintással váltható, böngészőben mentett preferencia.
- Budapest aktuális időjárása az Open-Meteo publikus API-jából. Hálózati hiba esetén helyettesítő szöveg.
- Keresés a cikk címében, bevezetőjében, szerzőjében és teljes szövegében (kliensoldali, a betöltött cikkeken).
- Az adminban a **Kiemelt cikk** jelölő; az utoljára kiemeltként publikált cikk lesz a vezető hír.
- Mobilos rovatmenü, rovatoldalak, dinamikus oldalsáv.
- A 4.0 cikk- és hirdetéskezelése, képfeltöltése megmarad.

## Fontos

A GitHub-token továbbra is csak az admin oldal memóriájában szerepel. A webes adminoldal nem teljes értékű szerveroldali autentikáció. A Cloudflare automatikus újratelepítését ellenőrizd a frissítés után. A próbacikkeket az adminban sorold át az új rovatokba.
