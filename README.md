# For My People

A thank-you gallery site: a sliding photo hero, a flippable polaroid "wall of gratitude,"
and a background song that plays via YouTube's official embed.

## Run it locally

```bash
npm install
npm run dev
```

Then open the URL it prints (usually http://localhost:5173).

Because this runs in a real browser instead of a sandboxed preview, the background
song (Christina Perri — A Thousand Years) should actually play: it starts muted
automatically, then unmutes on your first click/tap/scroll anywhere on the page.

## Deploy to Vercel

```bash
npm install -g vercel   # if you don't have it
vercel
```

Or push this folder to a GitHub repo and import it in the Vercel dashboard —
it auto-detects Vite and needs no extra config.

## Editing content

- **Friends / messages**: edit `src/friends.js`. Each entry is one polaroid —
  add or remove entries freely.
- **Friend photos**: drop image files into `public/assets/friends/` and point
  `photo:` at them in `friends.js` (e.g. `/assets/friends/newphoto.jpg`).
- **Hero slideshow photos**: swap files in `public/assets/hero/` (keep the
  same filenames, or update the list in `src/components/HeroPhotos.jsx`).
- **Hero title/subtitle**: `src/components/HeroText.jsx`.
- **Background song**: `src/components/MusicPlayer.jsx`, change the `VIDEO_ID`
  constant to any YouTube video ID. Note: this only works for videos where the
  owner has allowed embedding.
- **Colors**: `tailwind.config.js` under `theme.extend.colors`.

## A note on the song

This plays the song by embedding YouTube's official player (muted, hidden,
looping), not by hosting an audio file. That's the only way to legally use
a copyrighted commercial track without owning a license to redistribute it.
If you'd rather have a fully offline, self-contained audio file (no
dependency on YouTube being reachable), swap in a royalty-free track you have
the rights to, or your own recording, as an `.mp3` in `public/` and use a
plain `<audio>` tag instead.
