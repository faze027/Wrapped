# Leona Wrapped — Fayez & Leona, 2026

A Spotify-Wrapped-style story of Fayez and Leona's year in WhatsApp messages
(1 Jan – 2 Dec 2026), built from their full chat export. It is one standalone page:
**double-click `index.html`** and it opens in the browser. No server, no audio, no room.

It started inside a bigger project (`C:\Users\fayez\Downloads\StoryLBD`, a 3D "room" site
with records and story books) as a spinning cube on a coffee table. This folder is the
Wrapped on its own, so it can be worked on in a fresh chat.

---

## What's in the folder

```
Leona Wrapped/
├── index.html        the page structure (card, progress bars, header, arrows)
├── style.css         all the styles (palette, layout, slide pieces, animations)
├── script.js         DATA (every number), the SLIDES, and the player (freeze, swipe, quiz)
├── assets/
│   ├── poster.webp   the "YOUR 2026 WRAPPED" collage poster (intro + summary card)
│   ├── *.jpg         memes found in the chat (see "Memes" below)
│   └── covers/       album covers for the soundtrack slide
├── tools/            the Python scripts that produced the numbers (see "Re-counting")
└── README.md         this file
```

Only Google Fonts are loaded from the internet (Archivo Black, Space Grotesk,
Space Mono, Caveat). Offline it still works, with fallback fonts.

---

## How it behaves

- **Intro slide** waits for "Tap to start" (or a tap anywhere, Enter, or →).
- Each slide **auto-advances** after its `dur` seconds; progress bars fill at the top.
- **Click or tap** anywhere freezes the slide ("Frozen · tap to play" badge appears
  top-right); click again to carry on.
- **Hold** a finger or mouse button down: frozen while held, plays again on release.
- **Swipe** left/right, the **side arrows**, or **← / →** keys: previous / next.
- **Space** toggles freeze.
- Freezing only stops the timer; the entrance animations still finish, so a slide
  never freezes half-drawn.
- The last slide is a summary card with "Watch it again".
- The header and progress bars take the slide's text colour (`fg`) so they're
  visible on light slides.

---

## How the code is organised (`style.css` = 1, `script.js` = 2–5)

1. **CSS** at the top. Palette from the poster:
   `--navy #23223b`, `--ink #17162a`, `--orange #ff5a1f`, `--pink #ff3ea5`,
   `--lime #c8f53a`, `--purple #6b2fe0`, `--cream #f4efdc`, `--violet #b18cff`.
   The card is 9:16 and uses **container query units (`cqw`)**, so every size scales
   with the card (full screen on phones, a centred card on desktop).
2. **`DATA`**: every number on every slide. Change a number here and the slide follows.
3. **Helpers**: `smiley()`, `eyes()` (SVG stickers, deliberately no font emoji
   decorations), `stack()` (outlined repeated words), `vs()` (head-to-head bars),
   `vn()` (a static "voice note" stat pill).
4. **`SLIDES`**: an array of `{ bg, fg, dur, html }`. `dur: 0` means "don't auto-advance"
   (intro and summary). Inside `html`, elements with class `a` rise in and `pop`
   pops in; `style="--i:N"` staggers them. `data-count="N"` counts up from 0.
5. **Player**: `show(k)`, `tick()`, freeze/hold/swipe handling, keys.

To **add a slide**, add an object to `SLIDES` where you want it; the progress bars
are built from the array automatically.

---

## The slides (in order) and where each number comes from

All counts are for 2026 only (1 Jan – 2 Dec). F = Fayez, L = Leona.

| # | Slide | Numbers | How it was counted |
|---|---|---|---|
| 0 | Intro | poster | — |
| 1 | First message of 2026 | 00:00:24, Fayez | first message after midnight |
| 2 | Total messages | 14,380 on 309 of 336 days | every message line in the export |
| 3 | Busiest day | 6 Jan, 537; quote: "You're special in a creative way" / "BUT U DONT HAVE TO LIE" | messages per calendar day |
| 4 | Who carried the chat | msgs F 8,625 / L 5,755; words F 70,741 / L 23,904 | words = text messages only |
| 5 | Great Wall of Yap | L 999 voice notes, 323 min, 19 in a row (13 Feb 4:28 am); L longest 2:43 | durations read from the `.opus` files (last Ogg granule ÷ 48000) |
| 6 | Great Wall of Text | F 70,741 words, longest msg 1,975 chars (10 Oct), 38 in a row; F longest voice note 3:22 | |
| 7 | Who texts back faster | F 56 min, L 2 h 50 min average; L over a day 40 times; record 4.5 days (16–21 Jul) | **reply time = from the FIRST message of one person's turn to the other's first reply, no cap**, so multi-day waits count (an earlier version wrongly capped at 12 h and used medians) |
| 8 | Time spent waiting | F waited 6,062 hours total, L 1,994 | sum of those reply waits, in hours |
| 9 | Funniest | **Fayez 161** (47 typed laughs + 114 voice-note replies) vs Leona 78 | Leona laughs in voice notes, so: a Fayez turn containing a joke (meme/photo/sticker/GIF, or 😝😛😜🤪🤓🙃😂💀🤡 lol lmao jk haha joking kidding) that Leona answered first with a voice note counts as a laugh. Typed laughs = HAHA/lol/lmao/😂/💀/😭 etc. in the first 3 messages of the reply. An estimate. |
| 10 | Meanest | F 91 vs L 41 | word list: stupid, idiot, b\*\*\*\*, shut up, hate you, dumb, 🖕, loser, annoying, ugly, clown/🤡, stfu, weirdo, disgusting, go away… |
| 11 | Most loving | "love you" F 165 / L 157 | F counted (love you / love u / love ya / ily). **L is set by hand to F − 8**: she says many of hers in voice notes, which can't be counted, and the slide says it's an estimate (typed count was 92) |
| 12 | Most replayed track | the two Drake memes | see Memes |
| 13 | Night shift (midnight–8 am) | msgs L 700 / F 507; nights up after midnight (msg 0–5 am) L 72 / F 31; hour-by-hour chart (`night.hoursL/hoursF`); L peaks at 4 am (103), F takes over at 7 am | |
| 14 | Signature words, top emojis | L: "bre" 81, "brother" 65, "bro" 51; F: "love" 346, "Leona" 268 | |
| 15 | On the phone | 48 calls, 32 connected, ~28 h; longest 4-hour video call 30 Jan (Leona called) | lines like `Voice call, 2 hr` / `No answer` (unanswered count kept in DATA but no longer shown) |
| 16 | Caps lock | ALL-CAPS msgs L 1,129 / F 410; longest laugh 59 chars "…HAJAHA" (14 Oct) | |
| 17 | The overthinker | edited F 183 / L 5; deleted F 98 / L 9 | `<This message was edited>`, `This message was deleted` |
| 18 | Streak & silence | 70 days in a row (1 Jan – 11 Mar); longest silence 3 days 22 h (28 May – 1 Jun), Fayez broke it | |
| 19 | Sticker king / interrogator | stickers F 191 / L 14; photos F 273 / L 25; questions L 509 / F 370; 🤨 134 | |
| 20 | Supporting cast | Elita 38, Kosova 37, Principessa 46 ("Buongiorno / Bonne nuit principessa", 44 from Fayez) | capitalised words, picked by hand ("Loki" was autocorrect for "lowkey", so it was dropped) |
| 21 | Meme hall of fame | 5 memes | see Memes |
| 22 | Month by month | Jan 2,813 … Dec 185 | |
| 23 | Soundtrack | 7 songs, titles + covers only | the songs from the StoryLBD room |
| 24 | "Proud of you" | proud F 32 / L 29; thank you F 72 / L 130 | **L's thank-yous set by hand to 2 × F − 10%** (typed count was 71; she says it in voice notes too) |
| 25 | Summary card | | |


### Added later (not numbered in the table above)

The full order now is: intro, first message, total, busiest day, who carried the chat, wall of yap,
wall of text, reply time, waiting, funniest, meanest, most loving, Drake track, night shift,
signature words, calls, caps lock, overthinker, streak, sticker king, **personality: Leona**,
**personality: Fayez**, **websites Fayez made**, supporting cast, meme hall of fame, **who said it? ×5**, month by month,
soundtrack, proud, summary card (34 slides).

| Slide | Where it lives in `DATA` | Notes |
|---|---|---|
| Personality: Leona, "The Night Owl Yapper" (N·O·Y) | uses `voice.L`, `night.nightsL`, `caps.L` | |
| Personality: Fayez, "The Great Wall of Text" (W·O·T) | uses `words.F`, `longestMsg.chars`, `edits.F + deletes.F` | |
| 6 websites Fayez made for Leona | `sites: [[date, title, line, url]]` | Birthday Website (`LBD`, 27 Feb), Forehead Game (`LMM`, 25 Jul), Middle Finger (`LeonaMiddleF`, 1 Oct), QAFA 3D (`QAFA-3D-2.0`; first version `-QAFA3D`, 28 Oct), P3 Podcast (`p3-podcast`, 29 Oct), 3D Leona (`3DLEONA`, 10 Nov), all on https://faze027.github.io/. Each row is a link (opens in a new tab; tapping a link doesn't freeze the slide). Not included: `eye`, `yinntester`/`YY`, `FGC_Volunteers` |
| Who said it? (5 questions) | `quiz: [{ line, who, when, note }]` | real lines from the chat. Each slide waits for an answer (buttons Fayez / Leona), shows Correct/Nope + the note, then moves on after 5 s. The last one shows the score. Add or remove entries freely. |

## Memes (all found in the chat's own media)

| File | Original in the export | When / who | Context |
|---|---|---|---|
| `wall-of-yap.jpg` | `00016501-PHOTO-2026-09-28-17-38-45.jpg` | 28 Sep, Fayez | "The Great Wall of Yap is back" (Michael Scott), sent after four voice notes from Leona |
| `drake-uni.jpg` | `00008490-PHOTO-2026-02-10-07-54-32.jpg` | 10 Feb, Fayez | Drake: "POV: walking to university". Listening to music ✗ / Listening to Leona ✓ |
| `drake-work.jpg` | `00016536-PHOTO-2026-09-29-08-49-58.jpg` | 29 Sep, Fayez | the same with "University" crossed out → "Work"; followed by "The setting change but you stay (That's a threat btw)" |
| `absolute-cinema.jpg` | `00016448-PHOTO-2026-09-28-10-26-43.jpg` | 28 Sep | after the Love Island conversation |
| `good-girl-star.jpg` | `00016724-PHOTO-2026-10-03-13-17-47.jpg` | 3 Oct | "you earned 1 good girl star" |
| `blood-clots.jpg` | `00007334-PHOTO-2026-01-30-18-36-59.jpg` | 30 Jan | "The doctor said I had blood clots / But I ain't Jamaican, man" |
| `shrek.jpg` | `00014145-PHOTO-2026-06-18-22-56-40.jpg` | 18 Jun | Shrek, "the home wrecker" |
| `this-is-fine.jpg` | `00001353-PHOTO-2025-12-07-20-16-36.jpg` | 7 Dec 2025 | "This is fine" dog |

Other candidates seen in the export but not used: the chick photo (recurring), uno reverse,
Bugs Bunny "our", pufferfish, hamster, Toadette, panda.

---

## Re-counting (if the chat changes)

The source export is `C:\Users\fayez\Downloads\popoWhatsApp Chat - Leona`
(`_chat.txt` + ~2,100 media files). Lines look like
`[2025-07-14, 6:14:08 PM] Leona ✨: text`, with media as `<attached: 00000021-PHOTO-….jpg>`.

```powershell
cd "C:\Users\fayez\Downloads\Leona Wrapped\tools"
python -I parse_full.py "C:\Users\fayez\Downloads\popoWhatsApp Chat - Leona"   # writes full_chat.json
python -I stats.py "C:\Users\fayez\Downloads\popoWhatsApp Chat - Leona"        # main stats + voice-note durations -> stats.json
python -I stats2.py      # reply times (no cap) and the funniest estimate
python -I stats3.py      # calls, caps, edits/deletes, streaks, stickers, questions, names
```

`full_chat.json` is a list of `[who 'F'|'L', 'YYYY-MM-DD HH:MM:SS', text, attachment-filename-or-'']`.
Then copy the new numbers into `DATA` in `index.html` by hand.

Notes for whoever picks this up:
- The numbers in `stats.py`'s **reply_*** fields are the old capped/median version; use `stats2.py` for reply time.
- `stats.py`'s `laughs_*` are typed laughs only; the funniest slide uses `stats2.py`'s estimate.
- Word counts include "omitted"/"image"/"message" from export placeholders; ignore those.
- Hand-set numbers (not straight counts): Leona's "love you" (F − 8) and "thank you" (2 × F − 10%), at Fayez's request.
- Fayez's preferences so far: no font emojis as decoration (data emojis on the top-emoji
  line are fine), imported/real images only (memes come from the chat), metric-ish plain
  English, and funny but warm in tone.
