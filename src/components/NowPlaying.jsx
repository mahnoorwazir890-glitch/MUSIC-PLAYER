import React, { useState } from "react";
import { formatTime } from "../data/songs";
import Equalizer from "./Equalizer";

export default function NowPlaying({
  currentSong,
  isPlaying,
  currentTime,
  duration,
  volume,
  isMuted,
  isRepeat,
  isShuffle,
  favorites,
  isLoading,
  togglePlay,
  handleSeek,
  handleVolumeChange,
  toggleMute,
  handleNext,
  handlePrev,
  toggleFavorite,
  toggleRepeat,
  toggleShuffle,
  theme,
  toggleTheme,
}) {
  const [imgError, setImgError] = useState(false);
  const progress = duration ? (currentTime / duration) * 100 : 0;
  const isFav = favorites.has(currentSong?.id);

  return (
    <main className="now-playing">
      {/* Theme toggle */}
      <div className="top-bar">
        <div className="now-playing-label">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M12 3v10.55A4 4 0 1 0 14 17V7h4V3h-6z"/></svg>
          NOW PLAYING
        </div>
        <button className="theme-btn" onClick={toggleTheme} title="Toggle theme">
          {theme === "dark" ? (
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/>
              <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/>
              <line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/>
              <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/>
            </svg>
          ) : (
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>
            </svg>
          )}
        </button>
      </div>

      {/* Album Art */}
      <div className="album-art-wrapper">
        <div
          className={`album-art-glow ${isPlaying ? "pulsing" : ""}`}
          style={{ "--song-color": currentSong?.color || "#7c3aed" }}
        />
        <div className={`album-art-container ${isPlaying ? "spinning-slow" : ""}`}>
          {!imgError ? (
            <img
              src={currentSong?.cover}
              alt={currentSong?.title}
              className="album-art"
              onError={() => setImgError(true)}
            />
          ) : (
            <div className="album-art album-placeholder">
              <svg width="64" height="64" viewBox="0 0 24 24" fill="currentColor" opacity="0.4">
                <path d="M12 3v10.55A4 4 0 1 0 14 17V7h4V3h-6z"/>
              </svg>
            </div>
          )}
          <div className="vinyl-center" />
        </div>
        {isPlaying && (
          <div className="eq-overlay">
            <Equalizer isPlaying={isPlaying} color="#fff" />
          </div>
        )}
      </div>

      {/* Song Info */}
      <div className="song-info">
        <div className="song-meta">
          <div>
            <h2 className="song-title">{currentSong?.title}</h2>
            <p className="song-artist">{currentSong?.artist}</p>
            <p className="song-album">{currentSong?.album}</p>
          </div>
          <button
            className={`fav-btn large ${isFav ? "active" : ""}`}
            onClick={() => toggleFavorite(currentSong?.id)}
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill={isFav ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2">
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
            </svg>
          </button>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="progress-section">
        <div className="time-display">
          <span>{formatTime(currentTime)}</span>
          <span>{formatTime(duration || currentSong?.duration)}</span>
        </div>
        <div className="progress-bar-wrapper" onClick={(e) => {
          const rect = e.currentTarget.getBoundingClientRect();
          const pct = (e.clientX - rect.left) / rect.width;
          handleSeek(pct * (duration || currentSong?.duration || 0));
        }}>
          <div className="progress-bar-bg">
            <div
              className="progress-bar-fill"
              style={{
                width: `${progress}%`,
                background: `linear-gradient(90deg, ${currentSong?.color || "#7c3aed"}, ${currentSong?.color || "#7c3aed"}aa)`
              }}
            />
            <div
              className="progress-thumb"
              style={{
                left: `${progress}%`,
                background: currentSong?.color || "#7c3aed",
              }}
            />
          </div>
        </div>
      </div>

      {/* Controls */}
      <div className="controls">
        <button
          className={`ctrl-btn secondary ${isShuffle ? "active" : ""}`}
          onClick={toggleShuffle}
          title="Shuffle"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <polyline points="16 3 21 3 21 8"/><line x1="4" y1="20" x2="21" y2="3"/>
            <polyline points="21 16 21 21 16 21"/><line x1="15" y1="15" x2="21" y2="21"/>
            <line x1="4" y1="4" x2="9" y2="9"/>
          </svg>
        </button>

        <button className="ctrl-btn" onClick={handlePrev} title="Previous">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
            <polygon points="19 20 9 12 19 4 19 20"/><line x1="5" y1="19" x2="5" y2="5" stroke="currentColor" strokeWidth="2"/>
          </svg>
        </button>

        <button
          className="ctrl-btn play-btn"
          onClick={togglePlay}
          style={{ "--song-color": currentSong?.color || "#7c3aed" }}
          disabled={isLoading}
          title={isPlaying ? "Pause" : "Play"}
        >
          {isLoading ? (
            <div className="spinner" />
          ) : isPlaying ? (
            <svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor">
              <rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/>
            </svg>
          ) : (
            <svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor">
              <polygon points="5 3 19 12 5 21 5 3"/>
            </svg>
          )}
        </button>

        <button className="ctrl-btn" onClick={handleNext} title="Next">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
            <polygon points="5 4 15 12 5 20 5 4"/><line x1="19" y1="5" x2="19" y2="19" stroke="currentColor" strokeWidth="2"/>
          </svg>
        </button>

        <button
          className={`ctrl-btn secondary ${isRepeat ? "active" : ""}`}
          onClick={toggleRepeat}
          title="Repeat"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <polyline points="17 1 21 5 17 9"/><path d="M3 11V9a4 4 0 0 1 4-4h14"/>
            <polyline points="7 23 3 19 7 15"/><path d="M21 13v2a4 4 0 0 1-4 4H3"/>
          </svg>
        </button>
      </div>

      {/* Volume */}
      <div className="volume-section">
        <button className="ctrl-btn secondary" onClick={toggleMute} title={isMuted ? "Unmute" : "Mute"}>
          {isMuted || volume === 0 ? (
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/>
              <line x1="23" y1="9" x2="17" y2="15"/><line x1="17" y1="9" x2="23" y2="15"/>
            </svg>
          ) : volume < 0.5 ? (
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/>
              <path d="M15.54 8.46a5 5 0 0 1 0 7.07"/>
            </svg>
          ) : (
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/>
              <path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07"/>
            </svg>
          )}
        </button>
        <div className="volume-slider-wrapper">
          <input
            type="range"
            min="0"
            max="1"
            step="0.01"
            value={volume}
            onChange={(e) => handleVolumeChange(e.target.value)}
            className="volume-slider"
            style={{ "--vol-color": currentSong?.color || "#7c3aed", "--vol-pct": `${volume * 100}%` }}
          />
        </div>
        <span className="vol-pct">{Math.round(volume * 100)}%</span>
      </div>
    </main>
  );
}
