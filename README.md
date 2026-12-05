# LALITA — A Little Universe of Her Own

A cinematic, Korean-inspired interactive web experience: a digital exhibition, a secret diary, a BTS music room, Hinglish shayari, a star map, four mood worlds, a Korean postcard, a fortune machine, a time capsule, a darkroom gallery and the (very official) Lalita Roast Department.

Built with **React 19 + TypeScript + Vite**, **Motion for React** for animation, and **Lucide** icons. It is a fully static site — no backend, no analytics, no tracking, and nothing is collected from visitors.

---

## 1. Run it locally

Requires **Node.js 20.19+** (22 recommended).

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # type-checks, then builds into dist/
npm run preview    # serves the production build
```

To preview exactly as GitHub Pages will serve it (under a sub-path):

```bash
BASE_PATH=/lalita-universe/ npm run build
BASE_PATH=/lalita-universe/ npm run preview   # http://localhost:4173/lalita-universe/
```

---

## 2. Edit the content (no UI code needed)

All personal content lives in `src/data/`. Components never hard-code it.

| What | File |
| --- | --- |
| Name, tagline, intro lines, finale lines, **secret letter**, section on/off switches, **gallery photos** | `src/data/lalita.ts` (central config) |
| Shayari | `src/data/poetry.ts` |
| **Featured BTS song**, song recommendations | `src/data/music.ts` |
| Star notes, moods, Korean postcard, time capsule, surprise messages, **every roast** | `src/data/messages.ts` |

- **Hide a section:** set it to `false` in `sections` inside `lalita.ts`. It disappears from the page, the cover index and the navigation.
- **Change the song:** edit `featuredSong` in `music.ts`. Use the ID from an **official** upload only (HYBE LABELS / BANGTANTV on YouTube, the official BTS artist page on Spotify). Never paste lyrics.
- **Add photos:** put files in `public/photos/` and list them in `photos` in `lalita.ts` (see `public/photos/README.md`). Use only photos you have permission to use. Missing or broken images fall back to illustrated frames automatically.

### ⚠ Check before you publish

These were added from memory, because the build machine could not reach YouTube or Spotify. Open each link and confirm it is the official upload:

- YouTube — BTS "봄날 (Spring Day)" Official MV: https://www.youtube.com/watch?v=xEeFrLSkMm8
- Spotify — BTS "Spring Day": https://open.spotify.com/track/0WNGsQ1oAuHzNTk8jivBKW

The Korean in the source PDF did not survive export (the glyphs were missing), so the postcard text was rebuilt from the English translations and the character counts in the PDF:

- 안녕, 랄리타! — "Hello, Lalita!" (informal)
- 오늘도 행복한 하루가 되길. — "May today be a happy day too."

Both are correct Korean, but if you had different wording in mind, change it in `messages.ts` → `postcard`.

---

## 3. Deploy to GitHub Pages

The workflow is already in `.github/workflows/deploy.yml`. It checks out the repo, sets up Node 22, runs `npm ci`, builds with the right base path, uploads `dist/` and deploys to Pages.

1. **Create a repository** on GitHub, e.g. `lalita-universe` (public, or private on a plan that supports Pages).
2. **Push the project:**
   ```bash
   cd lalita-universe
   git init
   git add .
   git commit -m "Lalita universe"
   git branch -M main
   git remote add origin https://github.com/<your-username>/lalita-universe.git
   git push -u origin main
   ```
3. **Enable Pages:** in the repository, go to **Settings → Pages → Build and deployment → Source** and choose **GitHub Actions**.
4. **Run it:** the push to `main` triggers the workflow. Watch it in the **Actions** tab (or run it by hand with **Run workflow**).
5. **Open it:** when it finishes, the URL is shown on the workflow run and under Settings → Pages:
   `https://<your-username>.github.io/lalita-universe/`

The base path comes from GitHub automatically, so it works at a repository sub-path, on a `<user>.github.io` repository, and on a custom domain. A copy of `index.html` is saved as `404.html` so deep links such as `/#letter` always load.

---

## 4. Project structure

```
src/
  App.tsx, main.tsx
  data/          lalita.ts (central config), poetry.ts, music.ts, messages.ts, types.ts
  sections/      Intro, Home, MusicRoom, PoetryGallery, KoreanPostcard, Constellation,
                 MoodUniverse, SecretLetter, RoastDepartment, SurpriseMachine,
                 TimeCapsule, PhotoGallery, FinalScene
  components/    Navigation, MusicPlayer, MiniPlayer, Visualizer, StarField, Moon,
                 Envelope, PoetryCard, Postcard, Modal, CustomCursor, MagneticButton,
                 PlaceholderArt, Reveal
  music/         MusicContext (one shared player state), embedApis (official API loaders)
  hooks/         useActiveSection, useMagnetic, useMediaQuery, useTypewriter, useSound
  animations/    shared Motion variants
  styles/        global tokens + one stylesheet per section
public/          favicon, photos/
```

---

## 5. How the music works (and its honest limits)

- **Nothing loads or plays until the visitor asks.** The official YouTube player (privacy-enhanced `youtube-nocookie.com`) or Spotify embed only loads after a click.
- **One source at a time.** Starting YouTube pauses Spotify and the other way round. Switching tabs pauses whatever is playing.
- **Controls are real:** play/pause works for both sources; volume and mute work for YouTube. Spotify's embed does not allow outside volume control, so the slider is disabled there and the page says so.
- **The visualiser is decorative.** Audio inside an official embed cannot be analysed by the page, so the bars follow the real play/pause state rather than the actual sound.
- **If an embed is blocked** (network, ad blocker, or the song does not allow embedding), the player shows a clearly labelled button to the official source instead.
- A floating mini-player appears once a player is loaded and you scroll away from the music room. The music button in the navigation works from anywhere.

---

## 6. Accessibility and motion

- Full keyboard support: skip link, visible focus, arrow keys for the mood tabs, poetry viewer and gallery lightbox, Enter/Space on stars, Escape to close the menu and lightbox, focus trapped in dialogs.
- Screen readers get whole poems and roasts at once, not letter by letter.
- `prefers-reduced-motion` is respected throughout: the intro shows at once, the starfield stops moving, typing appears instantly, and parallax and particles are turned off.
- The custom cursor and magnetic buttons only appear on devices with a precise pointer (mouse/trackpad).
- Roast sound effects are generated in the browser (no audio files) and are **off** until switched on.

---

## 7. What was tested

Automated browser tests (Playwright + Chromium) ran on the production build served at `/lalita-universe/`, in three setups: desktop 1440×900, iPhone 13, and desktop with reduced motion. **120 of 120 checks passed**, covering: intro, skip and enter; music load, blocked-embed fallback, official link and source tabs; poetry next/previous/random and save as PNG; postcard flip; star notes by mouse and keyboard; all four moods; envelope and letter; case files, roast generator, sound toggle, defence and stamp; surprise ticket; all four capsule messages; gallery lightbox with arrow keys and Escape; finale and replay; navigation scrolling and the active-section marker; no sideways scrolling; no console errors; no failed local requests. Dev mode was also checked for console errors and warnings (none).

Not tested here: actual playback from YouTube or Spotify, because both are blocked on the build machine. Test playback once the site is live.

---

## Credits

All poetry, letters, roasts, messages and illustrations are original to this project. BTS, "Spring Day" and the album artwork belong to their owners; this site only links to and embeds official sources. Fonts: Fraunces, Manrope, Caveat, JetBrains Mono, Special Elite, Gowun Batang and Mrs Saint Delafield (SIL Open Font License), self-hosted through Fontsource.
