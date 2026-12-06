"use client";

import { useRef, useState } from "react";
import type { TrackItem } from "@/lib/content";
import { safeAssetSrc } from "@/lib/media";

function formatTime(seconds: number) {
  if (!Number.isFinite(seconds) || seconds < 0) return "0:00";
  const minutes = Math.floor(seconds / 60);
  const rest = Math.floor(seconds % 60);
  return `${minutes}:${rest.toString().padStart(2, "0")}`;
}

export function MusicPlayer({ tracks, artist }: { tracks: TrackItem[]; artist: string }) {
  const audioRef = useRef<HTMLAudioElement>(null);
  const currentRef = useRef<string | null>(null);
  const [currentId, setCurrentId] = useState<string | null>(null);
  const [playing, setPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);
  const [error, setError] = useState("");

  const current = tracks.find((track) => track.id === currentId) ?? null;

  function playTrack(track: TrackItem, resumeIfSame = true) {
    const audio = audioRef.current;
    const src = safeAssetSrc(track.src);
    if (!audio || !src) {
      setError("This track path is not one the player can open.");
      return;
    }
    setError("");
    if (!(resumeIfSame && currentRef.current === track.id)) {
      setProgress(0);
      setDuration(0);
    }
    if (resumeIfSame && currentRef.current === track.id) {
      if (audio.paused) void audio.play();
      else audio.pause();
      return;
    }
    audio.src = src;
    currentRef.current = track.id;
    setCurrentId(track.id);
    void audio.play().catch(() => {
      setError("This track did not play. Check the file in content/tracks.json.");
    });
  }

  function onEnded() {
    const index = tracks.findIndex((track) => track.id === currentRef.current);
    const next = tracks[index + 1];
    if (!next) {
      setPlaying(false);
      return;
    }
    playTrack(next, false);
  }

  if (tracks.length === 0) {
    return <p className="empty">No tracks yet. Add one in content/tracks.json.</p>;
  }

  return (
    <div className="music-layout">
      <div className="now">
        <p className="chip">{playing ? "Playing" : "Ready"}</p>
        <p className="now-kicker">{artist}</p>
        <p className="now-title">{current ? current.title : "Select a track"}</p>
        <div className="transport">
          <button
            type="button"
            className="btn btn-cobalt"
            onClick={() => playTrack(current ?? tracks[0])}
          >
            {playing ? "Pause" : "Play"}
          </button>
          <span className="time">
            {formatTime(progress)} / {formatTime(duration)}
          </span>
        </div>
        <label className="seek-label">
          <span className="sr-only">Seek</span>
          <input
            className="seek"
            type="range"
            min={0}
            max={duration || 0}
            step={0.1}
            value={Math.min(progress, duration || 0)}
            disabled={!duration}
            onChange={(event) => {
              const time = Number(event.target.value);
              if (audioRef.current) audioRef.current.currentTime = time;
              setProgress(time);
            }}
          />
        </label>
        {error ? <p className="form-status err">{error}</p> : null}
        <audio
          ref={audioRef}
          preload="none"
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
          onTimeUpdate={(event) => setProgress(event.currentTarget.currentTime)}
          onLoadedMetadata={(event) => setDuration(event.currentTarget.duration)}
          onEnded={onEnded}
        />
      </div>
      <ol className="track-list">
        {tracks.map((track, index) => {
          const active = track.id === currentId;
          return (
            <li key={track.id}>
              <button
                type="button"
                aria-current={active ? "true" : undefined}
                onClick={() => playTrack(track)}
              >
                <span className="track-index">{String(index + 1).padStart(2, "0")}</span>
                <span>
                  <span className="track-title">{track.title}</span>
                  {track.placeholder ? <span className="track-note">Placeholder tone</span> : null}
                </span>
                <span className="track-state">{active && playing ? "Pause" : "Play"}</span>
              </button>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
