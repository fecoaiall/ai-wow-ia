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
4. `build/meta.json`: `version` növelése, `from` = mai nap − 15, `to` = mai nap, a `changes` lista ELEJÉRE új
   bejegyzés (hu + en): hány új belépő, kik estek ki, a legnagyobb emelkedők, új modellek.
5. `sh build/publish.sh`, majd `python3 build/test.py` (ERRORS [] és OVERFLOW nélkül).
   A nyitófilmet csak akkor kell újrarenderelni (`python3 build/render.py hu en`), ha a szövege vagy a logó változott.
6. `git add -A && git commit -m "AI wow IA v<x.y> – <dátum>" && git push origin main`.
7. A dátumozott `build/dist/AI_wow_IA_<dátum>_<óra>.html` fájlt küldd el letöltőkártyaként, rövid összefoglalóval.

Szabályok: Szauter Ferenc civil, a JKK-ban központvezető (soha nem „igazgató”). Sehol ne legyen „powered by” felirat.
A statisztika-oldal jelszó-ellenőrző kódját és a számlálók névterét ne változtasd meg; a jelszó sehol nem
szerepelhet olvasható formában a repóban.
