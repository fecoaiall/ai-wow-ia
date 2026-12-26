# AI wow IA – heti frissítés (péntek 12:00)

Cél: a portál mindig az elmúlt kb. 15 nap 100 legnagyobb wow hatású AI-projektjét mutassa.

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
     A kiesett videók sorai törölhetők.
   - `AWI_PW=<jelszó> python3 build/sze_tool.py enc build/sze.txt`, majd a buildet is `AWI_PW` beállításával futtasd
     (így ellenőrzi, hogy mind a 100 videóhoz van ötlet). A végén töröld a `build/sze.txt` fájlt.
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
- Gyűjtés (csak ha a Claude in Chrome elérhető): a YouTube-on egyesével, lassan nyisd meg a videókat, a leírás alatti „Átirat megjelenítése” gombbal olvasd be a feliratot, a csúcsot a `/youtubei/v1/next` válasz `MARKER_TYPE_HEATMAP` listájából vedd. Párhuzamos kérés tilos. Ha a Chrome nem érhető el, az új videók bejegyzés nélkül maradnak (ilyenkor a fejezetjelölés és az általános buktató látszik); a kieső videók sorait töröld.
- Futtatás: `python3 build/deep_src.py` (a build előtt).

## 3f. Megosztható oldalak és archívum (v1.5)

- A build minden kiadásnál újraírja a `p/<videóazonosító>/` megosztható oldalakat, a `badge/` jelvényeket, az `embed.html` dobozt, a `sitemap.xml`-t és az `archive/<kiadás napja>/` másolatot; a `publish.sh` ezeket a repó gyökerébe másolja. A kiesett videók `p/` és `badge/` mappáit ne töröld (a régi megosztott linkek működjenek tovább).
- Ha a portál saját domainre költözik, a teljes címet (perjellel a végén) a `build/BASE_URL` fájlba kell írni; minden megosztható cím ebből készül.
