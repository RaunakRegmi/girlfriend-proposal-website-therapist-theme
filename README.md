# Girlfriend proposal website (therapist theme)

A mobile-first, fully static keepsake site (Vite + React + TypeScript + Tailwind v4 + Framer Motion).
It opens as a playful "case file" for your favourite doctor, then turns into a letter, the
date reveal, the question, and a keepsake certificate she can save.

---

## 1. Personalise it (one file)

Everything personal lives in **`src/config/keepsakeConfig.ts`**. Search it for `TODO`:

| What | Key |
|---|---|
| Her name (shown as "Dr. …") | `herName` |
| Your name | `hisName` |
| **Your letter** (`// TODO: PASTE PERSONAL LETTER HERE`) | `letter.paragraphs`: one string per paragraph |
| **Notes on My Therapist**: your honest lines about her | `notes.items`: one string per note |
| Milestone titles, stories, polaroid captions, optional dates | `milestones[]` |
| Extra photos under the timeline | `evidence[]` |
| Song title, artist, file path | `music` |
| **Date of proposal** (the seals, calendar, lucky number and certificate follow it) | `proposalDate` |
| Birthdays | `herBirthday`, `hisBirthday` |
| Her favourite drink and food | `prescription.comfort` |
| Dodge-button excuses, certificate text, etc. | `question`, `certificate`, … |

> The names, dates, letter, notes and stories in this repo are made-up samples, and no photos or music are
> included. Replace them with your own.
>
> Letter paragraphs and notes that start with `[PLACEHOLDER` show a dashed outline on the page, so you
> can't miss one you forgot to replace. Before you share it, make sure none are left.

The age gap is **calculated** from `herBirthday` and `hisBirthday`, so it updates by itself when you
change them.

## 2. Drop in your files

```
public/
├── music/
│   └── our-song.mp3             ← the song (exact name)
└── photos/
    ├── photo-1.jpg   Milestone 1
    ├── photo-2.jpg   Milestone 2
    ├── photo-3.jpg   Milestone 3
    ├── photo-4.jpg   Milestone 4
    ├── photo-5.jpg   Attached evidence A
    └── photo-6.jpg   Attached evidence B
```

* File names are **case-sensitive** on Vercel (`Photo-1.JPG` ≠ `photo-1.jpg`).
* Portrait photos (4:5) fit the polaroids best. Export at about 1200px on the long edge and
  ~80% JPEG quality (under ~500 KB each) so it loads fast on mobile data.
* Until a file exists, the page shows a tidy placeholder (photos) or "Track not added yet" (music),
  so nothing breaks.
* Music starts when she taps **Open Your File**. Mobile browsers only allow sound after a tap.
  iPhones ignore volume fades, and the silent switch mutes web audio.

## 3. Run it locally

```bash
npm install
npm run dev        # http://localhost:5173. Also printed: a LAN URL you can open on your phone
```

Other scripts: `npm run build` (typecheck + production build), `npm run preview`.

**Testing tips**

* Progress is saved in `localStorage` (game unlocked, answer recorded). To start over, visit
  **`/?reset`**, which clears it.
* There's a discreet *Skip to the letter* link under the mini-game.
* Answering on your own phone while testing records a "yes" with a timestamp on the
  certificate. Use `/?reset` afterwards so her copy starts fresh.

## 4. Deploy to Vercel

```bash
npm i -g vercel     # once
vercel              # first deploy (accept the defaults: Vite is detected)
vercel --prod       # production URL
```

`vercel.json` is already set up (build command, `dist/` output). Redeploying with `vercel --prod` updates the same URL; replaced photos or music show up right away.
Then turn the production URL into a QR code with any QR generator.

> Privacy: the page sets `noindex`, so search engines won't list it, but anyone with the link can
> open it. Don't post the URL publicly.

## 5. What's inside

```
src/
├── config/keepsakeConfig.ts   ← all content
├── App.tsx                    ← page flow + saved state
├── audio/AudioProvider.tsx    ← single <audio>, tap-to-play, missing-file handling
├── components/
│   ├── EntryGate.tsx          ← "Open Your File" check-in (starts music)
│   ├── Hero.tsx               ← intake form + compatibility & stats strip (lucky number pulse)
│   ├── Prescription.tsx       ← bento: bouquet builder, favourite drink / food flip cards, soundtrack
│   ├── CaseHistory.tsx        ← scroll-drawn timeline + polaroids
│   ├── Notes.tsx              ← "Notes on My Therapist": your honest lines
│   ├── UnlockGame.tsx         ← catch-the-favourites mini-game (CSS-transform floats for 60fps)
│   ├── Reveal.tsx             ← envelope → letter → date calendar → the question
│   ├── Certificate.tsx        ← keepsake card + save/share as PNG (html2canvas-pro)
│   ├── MusicPlayer.tsx        ← floating vinyl mini-player
│   └── illustrations.tsx      ← hand-drawn SVG flowers, drinks, pasta, wax seal
└── lib/                       ← date maths, localStorage helpers
```

Respects `prefers-reduced-motion`. Tested at 375px and 390px widths.
