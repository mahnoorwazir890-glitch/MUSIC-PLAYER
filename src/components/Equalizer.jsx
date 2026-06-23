import React from "react";

export default function Equalizer({ isPlaying, color = "#a855f7" }) {
  return (
    <div className="equalizer" style={{ "--eq-color": color }}>
      {[1, 2, 3, 4, 5].map((i) => (
        <span
          key={i}
          className={`eq-bar ${isPlaying ? "playing" : ""}`}
          style={{ animationDelay: `${(i - 1) * 0.12}s` }}
        />
      ))}
    </div>
  );
}
