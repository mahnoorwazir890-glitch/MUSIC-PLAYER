import React from "react";
import { playlists, songs } from "../data/songs";
import { formatTime } from "../data/songs";
import Equalizer from "./Equalizer";

export default function Sidebar({
  activePlaylistId,
  switchPlaylist,
  playlistSongs,
  currentSong,
  isPlaying,
  favorites,
  playSong,
  toggleFavorite,
  theme,
}) {
  return (
    <aside className="sidebar">
      {/* Library Header */}
      <div className="sidebar-header">
        <div className="sidebar-title">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 3v10.55A4 4 0 1 0 14 17V7h4V3h-6z"/>
          </svg>
          Your Library
        </div>
      </div>

      {/* Playlists */}
      <div className="section-label">PLAYLISTS</div>
      <div className="playlist-list">
        {playlists.map((pl) => (
          <button
            key={pl.id}
            className={`playlist-item ${activePlaylistId === pl.id ? "active" : ""}`}
            onClick={() => switchPlaylist(pl.id)}
            style={activePlaylistId === pl.id ? { "--pl-color": pl.color } : {}}
          >
            <img src={pl.cover} alt={pl.name} className="playlist-thumb" />
            <div className="playlist-info">
              <div className="playlist-name">{pl.name}</div>
              <div className="playlist-desc">{pl.description}</div>
            </div>
            {activePlaylistId === pl.id && (
              <div className="active-dot" style={{ background: pl.color }} />
            )}
          </button>
        ))}
      </div>

      {/* Track List */}
      <div className="section-label" style={{ marginTop: 24 }}>
        TRACKS — {playlistSongs.length} songs
      </div>
      <div className="track-list">
        {playlistSongs.map((song, idx) => {
          const isActive = song.id === currentSong?.id;
          const isFav = favorites.has(song.id);
          return (
            <div
              key={song.id}
              className={`track-item ${isActive ? "active" : ""}`}
              onClick={() => playSong(song.id)}
            >
              <div className="track-num">
                {isActive && isPlaying ? (
                  <Equalizer isPlaying={isPlaying} color={song.color} />
                ) : (
                  <span className="idx-num">{idx + 1}</span>
                )}
              </div>
              <img src={song.cover} alt={song.title} className="track-cover" />
              <div className="track-details">
                <div className="track-title">{song.title}</div>
                <div className="track-artist">{song.artist}</div>
              </div>
              <button
                className={`fav-btn ${isFav ? "active" : ""}`}
                onClick={(e) => { e.stopPropagation(); toggleFavorite(song.id); }}
                title={isFav ? "Remove from favorites" : "Add to favorites"}
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill={isFav ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2">
                  <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
                </svg>
              </button>
              <div className="track-duration">{formatTime(song.duration)}</div>
            </div>
          );
        })}
      </div>
    </aside>
  );
}
