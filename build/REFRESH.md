# AI wow IA – heti frissítés (péntek 12:00)

Cél: a portál mindig az elmúlt kb. 15 nap 100 legnagyobb wow hatású AI-projektjét mutassa.

**ALAPSZABÁLY (Feco kérése, 2026-12-31): ami egyszer felkerült, soha nem törlődik.** A top 100 mindig pontosan 100 tétel; aki kiesik belőle, az Archívumba csúszik, és 101-től folytatja a sort. Részletek: 3g. pont.

## Lépések
1. `cp build/ranks_current.json build/prev.json` – ebből számolja a build az ÚJ jelvényt és a helyezésváltozást.
2. Jelöltgyűjtés (cél: 150+ jelölt, ebből 100 marad):
   - Ha a Claude in Chrome elérhető: YouTube-keresés nézettség szerint, „ebben a hónapban” szűrővel
     (`https://www.youtube.com/results?search_query=<kulcsszó>&sp=CAMSBAgEEAE%253D`), oldalanként a
     `ytInitialData` `videoRenderer` elemeiből: videoId, cím, csatorna, megtekintés, hossz. Lassan, egyesével
     navigálj (párhuzamos lekérésnél a YouTube letilt). A pontos megjelenési dátum és a leírás a lapon belül a
     `/youtubei/v1/player` végpontról kérhető le (microformat.publishDate), 0,7 mp szünettel.
   - Kulcsszavak: az elmúlt két hét új modelljei és eszközei (előbb WebSearch: „AI releases <hónap> <év>”),
     plusz állandó témák: world model, humanoid robot, AI short film, Two Minute Papers, AI math proof,
     Claude Code, vibe coding game, Unreal/Blender AI, local LLM, AI music.
   - Ha a Chrome nem érhető el: WebSearch + WebFetch (legfeljebb 100 hívás), és csak olyan videó kerülhet fel,
     amelynek az azonosítóját, dátumát és nézettségét forrás igazolja. Kitalált adat tilos. Ha így nem jön
     össze elég igazolt új tétel, a meglévő lista marad, csak az időszakból kiesők kerülnek le, és ezt a
     változásnapló kimondja.
3. `build/items.txt` átírása: pontosan 100 sor, formátum a fájl fejlécében. Csak az időszakba eső
   (meta.json from–to) videó maradhat. A megtekintésszámot ezer főben add meg, a régi tételekét is frissítsd.
   Pontozás: Látvány 0–25, Újdonság 0–25, Technikai mélység 0–20, Hasznosíthatóság 0–20; az Elérést a build számolja.
   A magyar és angol leírás 1–2 mondat, csak a videó címéből és leírásából igazolható állítással.
   Új téma vagy modell: a `build.py` CATS / MODELS szótárába kell felvenni.
3b. Útmutató-réteg (kötelező, a build hibát jelez, ha egy videóhoz hiányzik):
   - `build/how.txt`: minden videóhoz `=ID|recept|eszközök` fejléc, `x.hu`/`x.en` (a recept {x} helye: mit készítsen az olvasó),
     `m.hu`/`m.en` (bővebb leírás a videó TELJES leírása alapján: eszközök, számok, költségek, idők), `l:` sorok a készítő
     anyagaihoz (promptok, fájlok, GitHub; csak a leírásban szereplő link), és `s:` sorok a videó részeihez
     (`időbélyeg ~ fejezetcím ~ recept ~ x.hu ~ x.en`; recept nélkül csak ugrópont). Ha a videó több projektet mutat be,
     mindegyik kapjon saját `s:` sort recepttel. Biztonsági szempontból kényes részhez (zárak, mások adatai) ne adj receptet.
   - `build/recipes.txt`: útmutató-típusok (mi kell hozzá, specifikáció, lépések, mintaprompt, buktatók). Új típus csak akkor kell,
     ha egyik meglévő sem illik. `build/tools.txt`: eszköztár; új eszköznél csak biztosan létező hivatalos URL szerepelhet.
   - Nézettség: a friss megtekintésszámokat add hozzá a történethez: `python3 build/addviews.py "ID:szám ID:szám ..."`.
     A build ebből számolja a napi átlagot és a mért ütemet; a kiesett videók története maradhat.
   - Az útmutató csak azt állíthatja a videóról, ami a leírásában vagy a fejezeteiben szerepel; a mintaprompt saját szöveg.
3c. SZE-műhely (jelszóval védett, titkosított rész): minden videóhoz egy, a Széchenyi István Egyetemnek hasznos kipróbálási
   ötlet tartozik. A jelszót az ütemezett feladat utasítása adja meg; a tárolóba és semmilyen fájlba nem kerülhet.
   - `AWI_PW=<jelszó> python3 build/sze_tool.py dec` → `build/sze.txt` (a .gitignore kizárja, SOHA ne commitold).
   - Az új videókhoz írj sort: `ID|terület|recept|cím hu|cím en|miért hasznos hu|en|x hu|x en`. Területek: jkk, ved, mot, okt, kut,
     lab, kom, vez. Az ötlet Feco munkairányaihoz igazodjon (járműipar és önvezetés, védelmi innováció és kritikus infrastruktúra,
     drón és földi robot, motorsport és hallgatói csapatok, tananyagfejlesztés, laborok, pályázat, egyetemi kommunikáció, vezetés),
     de csak általános, nyilvánosan is vállalható formában: személynév, belső ügy, szerződés, partner nem szerepelhet benne.
A kiesett videók ötletei megmaradnak: az `enc` összefésül, így elég csak az új sorokat megírni.
   - `AWI_PW=<jelszó> python3 build/sze_tool.py enc build/sze.txt`, majd a buildet is `AWI_PW` beállításával futtasd
     (így ellenőrzi, hogy mind a 100 és minden archív videóhoz van ötlet). A végén töröld a `build/sze.txt` fájlt.
4. `build/meta.json`: `version` növelése, `from` = mai nap − 15, `to` = mai nap, a `changes` lista ELEJÉRE új
   bejegyzés (hu + en): hány új belépő, kik estek ki, a legnagyobb emelkedők, új modellek.
5. `sh build/publish.sh`, majd `python3 build/test.py` (ERRORS [] és OVERFLOW nélkül).
   A nyitófilmet csak akkor kell újrarenderelni (`python3 build/render.py hu en`), ha a szövege vagy a logó változott.
6. `git add -A && git commit -m "AI wow IA v<x.y> – <dátum>" && git push origin main`.
7. A dátumozott `build/dist/AI_wow_IA_<dátum>_<óra>.html` fájlt küldd el letöltőkártyaként, rövid összefoglalóval.

Szabályok: Szauter Ferenc civil, a JKK-ban központvezető (soha nem „igazgató”). Sehol ne legyen „powered by” felirat.
A statisztika-oldal jelszó-ellenőrző kódját és a számlálók névterét ne változtasd meg; a jelszó sehol nem
szerepelhet olvasható formában a repóban.


## 3d. Élményréteg (v1.3) – `build/extra.json`

- `story.hu` / `story.en`: a kezdőlapi „A két hét története” három mondata. **Minden kiadásnál írd újra** az új lista első helyezettjei és fő témái alapján; csak a listán szereplő, igazolt tényeket állíthat.
- `rx`: útmutató-típusonként nehézség (`d` 1–3), idő percben (`min`), költség (`cost` 0–2), `code`, `now`, szerepsúlyok (`ro`), „Tavaly ehhez még kellett” (`was`), „Mi a csapda?” (`catch`), keresőszavak (`kw`). Ezek szerkesztői becslések; csak akkor módosítsd, ha új útmutató-típus kerül a `recipes.txt`-be (akkor kötelező felvenni, különben a build megáll).
- `tg`: eszközcsoportok. **Minden új eszközt (`tools.txt`) fel kell venni egy csoportba**, különben a build megáll. A `free` listába csak biztosan ingyenes vagy nyílt eszköz kerüljön; konkrét árat sehol ne írj.
- `roles`, `paths`: szerepek és tanulási utak; rendszerint nem kell hozzányúlni.
- A nyitófilm narrált változata (`media/*.mp4`) kézzel készült; a heti frissítés ne renderelje újra. A `build/narr_ok` fájl jelzi, hogy a film narrált (ettől jelenik meg a „kapcsold be a hangot” felirat).
- Ellenőrzés: `python3 build/test.py` és `python3 build/test2.py` (interakciók); egyikben se legyen OVERFLOW, és az ERRORS lista legyen üres.


## 3e. Videóból vett adatok (v1.4) – `build/deep_src.py` → `build/deep.json`

- `W`: a YouTube „legtöbbször visszanézett” csúcsának másodperce (a csúcs kezdete mínusz 3 mp). Csak akkor vedd fel, ha a csúcs a videó 4%-a után és 92%-a előtt van, az intenzitása legalább 0,5, és nem szponzori vagy elköszönő rész.
- `WL`, `C`, `F`: címke, a videóban elhangzott buktató, illetve idő- és költségadat. **Csak az átiratban ténylegesen szereplő állítás** kerülhet be, a készítő közléseként megfogalmazva.
- Gyűjtés (csak ha a Claude in Chrome elérhető): a YouTube-on egyesével, lassan nyisd meg a videókat, a leírás alatti „Átirat megjelenítése” gombbal olvasd be a feliratot, a csúcsot a `/youtubei/v1/next` válasz `MARKER_TYPE_HEATMAP` listájából vedd. Párhuzamos kérés tilos. Ha a Chrome nem érhető el, az új videók bejegyzés nélkül maradnak (ilyenkor a fejezetjelölés és az általános buktató látszik); a kieső videók sorai maradhatnak.
- Futtatás: `python3 build/deep_src.py` (a build előtt).

## 3f. Megosztható oldalak és archívum (v1.5)

- A build minden kiadásnál újraírja a `p/<videóazonosító>/` megosztható oldalakat, a `badge/` jelvényeket, az `embed.html` dobozt, a `sitemap.xml`-t és az `archive/<kiadás napja>/` másolatot; a `publish.sh` ezeket a repó gyökerébe másolja. A kiesett videók `p/` és `badge/` mappáit ne töröld (a régi megosztott linkek működjenek tovább).
- Ha a portál saját domainre költözik, a teljes címet (perjellel a végén) a `build/BASE_URL` fájlba kell írni; minden megosztható cím ebből készül.


## 3g. Archívum (v1.7) – `build/vault.json`

- **Működés:** a `vault.json` az állandó tár. A build minden futáskor beírja a 100 aktuális tétel teljes tartalmát (szövegek, pontok, útmutató, videóadat, kiadásonkénti helyezés). Ami a tárban megvan, de az `items.txt`-ben már nincs, az automatikusan az Archívum része. Kézzel semmit nem kell átmozgatni. A tárból tilos törölni; a mentés és a `test3.py` is megállítja, ha tétel tűnne el.
- **Kiesés:** a videó sorát egyszerűen vedd ki az `items.txt`-ből. A `how.txt` és a `deep_src.py` sorai maradhatnak vagy törölhetők, a tár megőrzi a tartalmukat.
- **Amit nem szabad törölni:** modell (`MODELS`), téma (`CATS`), eszköz (`tools.txt`), útmutató-típus (`recipes.txt`, `extra.json`), mert archív tétel hivatkozhat rá. A build jelzi, ha hiányzik.
- **Pontszám frissítése (minden kiadásnál kötelező, ha a Chrome elérhető):** az archív tételek friss megtekintésszámát is kérd le (egyesével, legalább 0,7 mp szünettel), és add át az `addviews.py`-nak. Ebből a build újraszámolja az Elérést és az összpontszámot; a négy szerkesztői szempont nem változik. Ha az archívum 300 tételnél nagyobb, futásonként a 300 legrégebben frissített elég. Ha a Chrome nem érhető el, az utolsó ismert szám marad.
- **Ha nincs elég új tétel:** a százat mindig ki kell tölteni. Ilyenkor az időszakból kicsúszó legerősebb tételek maradnak (a `meta.json` `from` dátumát ennyivel hozd korábbra), és ezt a változásnapló mondja ki.
- **Visszatérés:** ha egy archív tétel megjelenési dátuma még az időszakba esik, és a frissített pontszáma nagyobb a 100. helyezettnél, tedd vissza az `items.txt`-be a leggyengébb helyére (a `how.txt`-ben is legyen meg a bejegyzése).
- **Sorrend:** az Archívum 101-től, pontszám szerint. Mivel a top 100 az elmúlt kb. 15 napot mutatja, egy archív tétel pontszáma lehet magasabb, mint a 100. helyezetté; az összevetést az „Örökranglista” rendezés adja.
- **Felület:** „Archívum” oldal, „Archívummal együtt” kapcsoló a témákban, szinteknél, elemzésekben, eszköz- és szerepoldalakon; a kezdőlap, a Wow-folyam, a galaxis és az Előadás mód mindig a top 100-at mutatja.
- **Ellenőrzés:** `cd build && python3 test3.py` is fusson le hiba nélkül (a `test.py` és a `test2.py` mellett).


## 3h. YouTuberek (v1.8) – `build/yt_int.txt`, `yt_hu.txt`, `yt_ed.txt`, `yt.py`

- `yt_int.txt` (pontosan 100 angol nyelvű csatorna) és `yt_hu.txt` (magyar csatornák, kb. 40): YouTube-adatok, a formátum a `yt.py` elején van. `yt_ed.txt`: szerkesztői pontok (Hasznosság 0–30, Mélység 0–25, Érthetőség 0–15), ajánlás (1–3), leírás, „miért érdekes”, kritika, magyarul és angolul. A Frissesség és az Elérés számolt.
- Heti frissítés (csak ha a Claude in Chrome elérhető; különben az adat és a `meta.json` `yt_day` mezője marad a régi): egy YouTube-lapon, **egyesével, legalább 1,2 mp szünettel** kérd le minden csatorna `/youtubei/v1/browse` válaszát (`browseId` = a sor 2. mezője, `params` = `EgZ2aWRlb3PyBgQKAjoA`, hl=en). A feliratkozó- és videószám a fejléc `accessibilityLabel` szövegében, a nézettség és a kor a `metadataParts` elemek `accessibilityLabel` mezőjében van; a „Members only” videókat hagyd ki; a „Popular” gomb folytatási tokenje adja a legnézettebbeket. 45 mp-nél hosszabb futást háttérben indíts, és kérdezd le az állapotát. Ha kevés az idő, elég a feliratkozó, a medián, a kor és a 3 legújabb videó. Utána írd át a sorokat, és állítsd a `yt_day` mezőt a mai napra. Kitalált adat tilos; azonosítót csak a lekérdezésből vegyél.
- **Aki egyszer felkerült, soha nem törlődik:** ha egy csatorna kikerül a `yt_int.txt` / `yt_hu.txt` fájlból, a `yt_vault.json` alapján a lista végén, „Archívum” jelöléssel marad. A `yt_ed.txt` sorát ne töröld.
- Havonta egyszer keress új csatornákat, főleg kicsi magyarokat (keresés magyar AI-kifejezésekre, az elmúlt hónapra szűrve). A módszertan-oldal figyelőlistáját (`app4.js`, `yt/how`) és a „Kire iratkozz fel?” csomagokat (`YPK`) ilyenkor nézd át.
- Ellenőrzés: a `build` mappában `python3 test4.py`. A „HIBA” sorok közül ártalmatlan, ha az ötödik érték csak a „nulláról” szó miatt igaz, vagy ha egy csatornának háromnál kevesebb videója van.
