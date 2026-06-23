# 🎵 SoundWave – Modern Music Player

A Spotify-inspired music player built with **React + Vite**, featuring a rich audio experience with a sleek, animated UI.

---

## 🚀 Quick Start

### Prerequisites
- Node.js 16+ installed

### Installation & Run

```bash
# 1. Extract the zip and open the project folder
cd soundwave-music-player

# 2. Install dependencies
npm install

# 3. Start the dev server
npm run dev

# 4. Open in browser
# → http://localhost:5173
```

### Build for Production
```bash
npm run build
npm run preview
```

---

## 🎨 Features

| Feature | Status |
|---|---|
| ▶️ Play / Pause / Next / Prev | ✅ |
| 🎵 Song title, artist, album, duration | ✅ |
| ⏱️ Interactive progress bar (seek) | ✅ |
| 🔊 Volume slider + mute toggle | ✅ |
| 📃 Playlist sidebar with 10 songs | ✅ |
| 🔁 Auto-play next track on end | ✅ |
| 🔀 Shuffle mode | ✅ |
| 🔂 Repeat toggle | ✅ |
| ❤️ Favorite songs system | ✅ |
| 📂 3 dynamic playlist categories | ✅ |
| 🌙 Dark / Light theme toggle | ✅ |
| 🎧 Animated equalizer bars | ✅ |
| 💿 Spinning vinyl album art animation | ✅ |
| 🎨 Per-song color accents | ✅ |
| 📱 Fully responsive (mobile + desktop) | ✅ |

---

## 🗂️ Project Structure

```
src/
├── App.jsx              # Root component & layout
├── main.jsx             # React DOM entry point
├── index.css            # All styles (dark/light themes, animations)
├── data/
│   └── songs.js         # Playlist & song data, formatTime util
├── hooks/
│   └── usePlayer.js     # All audio logic & state (custom hook)
└── components/
    ├── NowPlaying.jsx   # Central player panel
    ├── Sidebar.jsx      # Library, playlists & track list
    └── Equalizer.jsx    # Animated equalizer bars
```

---

## 🎵 Audio Sources

Audio files are streamed from **SoundHelix** (royalty-free, no attribution required for personal/educational use). Album art is sourced from **Unsplash** (free to use).

---

## 🛠️ Tech Stack

- **React 18** – Functional components + hooks
- **Vite** – Lightning-fast build tool
- **HTML5 Audio API** – Native browser audio
- **CSS Custom Properties** – Dynamic theming
- **Google Fonts** – Space Grotesk + Inter

---

## 📝 Customizing Songs

Edit `src/data/songs.js` to add your own tracks:

```js
{
  id: 11,
  playlistId: 1,               // Which playlist (1, 2, or 3)
  title: "My Song",
  artist: "My Artist",
  album: "My Album",
  duration: 180,               // seconds
  cover: "https://...",        // Square image URL
  color: "#ff6b6b",            // Accent color for this song
  src: "https://.../audio.mp3" // Audio file URL
}
```

---

Built with ❤️ using React + Vite
