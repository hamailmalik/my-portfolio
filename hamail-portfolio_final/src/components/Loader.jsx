import { useEffect, useState } from "react";

export default function Loader({ onDone }) {
  const [progress, setProgress] = useState(0);
  const [hide, setHide] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((p) => {
        if (p >= 100) {
          clearInterval(interval);
          setTimeout(() => setHide(true), 220);
          setTimeout(() => onDone?.(), 600);
          return 100;
        }
        return p + Math.random() * 18 + 6;
      });
    }, 90);
    return () => clearInterval(interval);
  }, [onDone]);

  const clamped = Math.min(progress, 100);

  return (
    <div className={`loader ${hide ? "loader--hide" : ""}`}>
      <div className="loader__content">
        <p className="loader__brand mono">hamail_shaukat</p>
        <div className="loader__bar-track">
          <div className="loader__bar-fill" style={{ width: `${clamped}%` }} />
        </div>
        <p className="loader__pct mono">{Math.floor(clamped)}%</p>
      </div>
    </div>
  );
}
