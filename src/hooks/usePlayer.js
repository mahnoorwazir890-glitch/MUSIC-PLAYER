import { useState, useRef, useEffect, useCallback } from "react";
import { songs } from "../data/songs";

export function usePlayer() {
  const audioRef = useRef(null);
  const [currentSongId, setCurrentSongId] = useState(1);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(0.8);
  const [isMuted, setIsMuted] = useState(false);
  const [isRepeat, setIsRepeat] = useState(false);
  const [isShuffle, setIsShuffle] = useState(false);
  const [favorites, setFavorites] = useState(new Set([3, 7]));
  const [activePlaylistId, setActivePlaylistId] = useState(1);
  const [theme, setTheme] = useState("dark");
  const [isLoading, setIsLoading] = useState(false);

  const currentSong = songs.find((s) => s.id === currentSongId) || songs[0];
  const playlistSongs = songs.filter((s) => s.playlistId === activePlaylistId);

  useEffect(() => {
    audioRef.current = new Audio();
    const audio = audioRef.current;

    const handleTimeUpdate = () => setCurrentTime(audio.currentTime);
    const handleDurationChange = () => setDuration(audio.duration || 0);
    const handleEnded = () => handleNext();
    const handleCanPlay = () => setIsLoading(false);
    const handleWaiting = () => setIsLoading(true);

    audio.addEventListener("timeupdate", handleTimeUpdate);
    audio.addEventListener("durationchange", handleDurationChange);
    audio.addEventListener("ended", handleEnded);
    audio.addEventListener("canplay", handleCanPlay);
    audio.addEventListener("waiting", handleWaiting);
    audio.volume = 0.8;

    return () => {
      audio.removeEventListener("timeupdate", handleTimeUpdate);
      audio.removeEventListener("durationchange", handleDurationChange);
      audio.removeEventListener("ended", handleEnded);
      audio.removeEventListener("canplay", handleCanPlay);
      audio.removeEventListener("waiting", handleWaiting);
      audio.pause();
    };
  }, []);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio || !currentSong) return;
    const wasPlaying = isPlaying;
    audio.src = currentSong.src;
    audio.load();
    if (wasPlaying) {
      audio.play().catch(() => setIsPlaying(false));
    }
  }, [currentSongId]);

  const togglePlay = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
    } else {
      audio.play().then(() => setIsPlaying(true)).catch(() => setIsPlaying(false));
    }
  }, [isPlaying]);

  const handleSeek = useCallback((value) => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.currentTime = value;
    setCurrentTime(value);
  }, []);

  const handleVolumeChange = useCallback((value) => {
    const audio = audioRef.current;
    if (!audio) return;
    const v = parseFloat(value);
    audio.volume = v;
    setVolume(v);
    setIsMuted(v === 0);
  }, []);

  const toggleMute = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    if (isMuted) {
      audio.volume = volume || 0.8;
      setIsMuted(false);
    } else {
      audio.volume = 0;
      setIsMuted(true);
    }
  }, [isMuted, volume]);

  const handleNext = useCallback(() => {
    const currentIndex = playlistSongs.findIndex((s) => s.id === currentSongId);
    let nextIndex;
    if (isShuffle) {
      do { nextIndex = Math.floor(Math.random() * playlistSongs.length); }
      while (nextIndex === currentIndex && playlistSongs.length > 1);
    } else {
      nextIndex = (currentIndex + 1) % playlistSongs.length;
    }
    const nextSong = playlistSongs[nextIndex];
    if (nextSong) {
      setCurrentSongId(nextSong.id);
      setIsPlaying(true);
      setTimeout(() => {
        audioRef.current?.play().catch(() => setIsPlaying(false));
      }, 100);
    }
  }, [currentSongId, playlistSongs, isShuffle]);

  const handlePrev = useCallback(() => {
    const audio = audioRef.current;
    if (audio && audio.currentTime > 3) {
      audio.currentTime = 0;
      return;
    }
    const currentIndex = playlistSongs.findIndex((s) => s.id === currentSongId);
    const prevIndex = (currentIndex - 1 + playlistSongs.length) % playlistSongs.length;
    const prevSong = playlistSongs[prevIndex];
    if (prevSong) {
      setCurrentSongId(prevSong.id);
      setIsPlaying(true);
      setTimeout(() => {
        audioRef.current?.play().catch(() => setIsPlaying(false));
      }, 100);
    }
  }, [currentSongId, playlistSongs]);

  const playSong = useCallback((songId) => {
    if (songId === currentSongId) {
      togglePlay();
      return;
    }
    setCurrentSongId(songId);
    setIsPlaying(true);
    setTimeout(() => {
      audioRef.current?.play().catch(() => setIsPlaying(false));
    }, 100);
  }, [currentSongId, togglePlay]);

  const toggleFavorite = useCallback((songId) => {
    setFavorites((prev) => {
      const next = new Set(prev);
      if (next.has(songId)) next.delete(songId);
      else next.add(songId);
      return next;
    });
  }, []);

  const toggleRepeat = useCallback(() => setIsRepeat((r) => !r), []);
  const toggleShuffle = useCallback(() => setIsShuffle((s) => !s), []);
  const toggleTheme = useCallback(() => setTheme((t) => (t === "dark" ? "light" : "dark")), []);

  const switchPlaylist = useCallback((playlistId) => {
    setActivePlaylistId(playlistId);
    const firstSong = songs.find((s) => s.playlistId === playlistId);
    if (firstSong) {
      setCurrentSongId(firstSong.id);
      setIsPlaying(false);
      if (audioRef.current) audioRef.current.pause();
    }
  }, []);

  return {
    currentSong,
    isPlaying,
    currentTime,
    duration,
    volume: isMuted ? 0 : volume,
    isMuted,
    isRepeat,
    isShuffle,
    favorites,
    activePlaylistId,
    theme,
    isLoading,
    playlistSongs,
    togglePlay,
    handleSeek,
    handleVolumeChange,
    toggleMute,
    handleNext,
    handlePrev,
    playSong,
    toggleFavorite,
    toggleRepeat,
    toggleShuffle,
    toggleTheme,
    switchPlaylist,
  };
}
