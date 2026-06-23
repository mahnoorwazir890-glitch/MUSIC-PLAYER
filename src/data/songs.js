// Playlist data using royalty-free/public domain audio from archive.org and other free sources
export const playlists = [
  {
    id: 1,
    name: "Chill Vibes",
    description: "Relaxing electronic & lo-fi beats",
    cover: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=300&h=300&fit=crop",
    color: "#7c3aed",
  },
  {
    id: 2,
    name: "Late Night Jazz",
    description: "Smooth jazz for the night owl",
    cover: "https://images.unsplash.com/photo-1415201364774-f6f0bb35f28f?w=300&h=300&fit=crop",
    color: "#059669",
  },
  {
    id: 3,
    name: "Focus Mode",
    description: "Instrumental tracks for deep work",
    cover: "https://images.unsplash.com/photo-1511379938547-c1f69419868d?w=300&h=300&fit=crop",
    color: "#dc2626",
  },
];

export const songs = [
  // Chill Vibes Playlist
  {
    id: 1,
    playlistId: 1,
    title: "Midnight Dreams",
    artist: "Lo-Fi Collective",
    album: "Night Sessions",
    duration: 187,
    cover: "https://images.unsplash.com/photo-1571330735066-03aaa9429d89?w=400&h=400&fit=crop",
    color: "#7c3aed",
    src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
  },
  {
    id: 2,
    playlistId: 1,
    title: "Ocean Breeze",
    artist: "Ambient Works",
    album: "Night Sessions",
    duration: 214,
    cover: "https://images.unsplash.com/photo-1505118380757-91f5f5632de0?w=400&h=400&fit=crop",
    color: "#0891b2",
    src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
  },
  {
    id: 3,
    playlistId: 1,
    title: "Neon Lights",
    artist: "Synthwave Studio",
    album: "Night Sessions",
    duration: 243,
    cover: "https://images.unsplash.com/photo-1518609878373-06d740f60d8b?w=400&h=400&fit=crop",
    color: "#db2777",
    src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",
  },
  {
    id: 4,
    playlistId: 1,
    title: "Forest Rain",
    artist: "Nature Sounds",
    album: "Elements",
    duration: 198,
    cover: "https://images.unsplash.com/photo-1448375240586-882707db888b?w=400&h=400&fit=crop",
    color: "#059669",
    src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3",
  },
  // Late Night Jazz Playlist
  {
    id: 5,
    playlistId: 2,
    title: "Blue Note",
    artist: "Jazz Quartet",
    album: "Midnight Sessions",
    duration: 276,
    cover: "https://images.unsplash.com/photo-1415201364774-f6f0bb35f28f?w=400&h=400&fit=crop",
    color: "#d97706",
    src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3",
  },
  {
    id: 6,
    playlistId: 2,
    title: "Smoky Room",
    artist: "The Jazz Cats",
    album: "Midnight Sessions",
    duration: 312,
    cover: "https://images.unsplash.com/photo-1421217336522-861978cec650?w=400&h=400&fit=crop",
    color: "#7c3aed",
    src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-6.mp3",
  },
  {
    id: 7,
    playlistId: 2,
    title: "Velvet Underground",
    artist: "Miles Quartet",
    album: "Midnight Sessions",
    duration: 268,
    cover: "https://images.unsplash.com/photo-1519892300165-cb5542fb47c7?w=400&h=400&fit=crop",
    color: "#dc2626",
    src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-7.mp3",
  },
  // Focus Mode Playlist
  {
    id: 8,
    playlistId: 3,
    title: "Deep Focus",
    artist: "Study Beats",
    album: "Work Zone",
    duration: 354,
    cover: "https://images.unsplash.com/photo-1511379938547-c1f69419868d?w=400&h=400&fit=crop",
    color: "#0891b2",
    src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3",
  },
  {
    id: 9,
    playlistId: 3,
    title: "Alpha Waves",
    artist: "Mind & Music",
    album: "Work Zone",
    duration: 289,
    cover: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop",
    color: "#059669",
    src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-9.mp3",
  },
  {
    id: 10,
    playlistId: 3,
    title: "Code & Coffee",
    artist: "Developer Beats",
    album: "Work Zone",
    duration: 221,
    cover: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=400&h=400&fit=crop",
    color: "#db2777",
    src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-10.mp3",
  },
];

export const formatTime = (seconds) => {
  if (!seconds || isNaN(seconds)) return "0:00";
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `${m}:${s.toString().padStart(2, "0")}`;
};
