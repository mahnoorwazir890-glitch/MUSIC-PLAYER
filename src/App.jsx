import React from "react";
import { usePlayer } from "./hooks/usePlayer";
import Sidebar from "./components/Sidebar";
import NowPlaying from "./components/NowPlaying";

export default function App() {
  const player = usePlayer();

  return (
    <div className={`app ${player.theme}`} style={{ "--accent": player.currentSong?.color || "#7c3aed" }}>
      {/* Background blur art */}
      <div
        className="bg-art"
        style={{ backgroundImage: `url(${player.currentSong?.cover})` }}
      />
      <div className="bg-overlay" />

      <div className="app-layout">
        <Sidebar
          activePlaylistId={player.activePlaylistId}
          switchPlaylist={player.switchPlaylist}
          playlistSongs={player.playlistSongs}
          currentSong={player.currentSong}
          isPlaying={player.isPlaying}
          favorites={player.favorites}
          playSong={player.playSong}
          toggleFavorite={player.toggleFavorite}
          theme={player.theme}
        />
        <NowPlaying {...player} />
      </div>
    </div>
  );
}
