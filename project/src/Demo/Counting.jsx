import React, { useEffect, useMemo, useState } from "react";
import "./count.css";

export default function Counting({ targetDate = "2026-09-13T00:00:00" }) {
  const target = useMemo(() => new Date(targetDate).getTime(), [targetDate]);

  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
    done: false,
  });

  useEffect(() => {
    const tick = () => {
      const now = Date.now();
      const diff = target - now;

      if (diff <= 0) {
        setTimeLeft({
          days: 0,
          hours: 0,
          minutes: 0,
          seconds: 0,
          done: true,
        });
        return;
      }

      setTimeLeft({
        days: Math.floor(diff / (1000 * 60 * 60 * 24)),
        hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((diff / (1000 * 60)) % 60),
        seconds: Math.floor((diff / 1000) % 60),
        done: false,
      });
    };

    tick();

    const interval = setInterval(tick, 1000);

    return () => clearInterval(interval);
  }, [target]);

  const units = [
    {
      label: "Days",
      value: timeLeft.days,
    },
    {
      label: "Hours",
      value: timeLeft.hours,
    },
    {
      label: "Minutes",
      value: timeLeft.minutes,
    },
    {
      label: "Seconds",
      value: timeLeft.seconds,
    },
  ];

  return (
    <section className="luxury-countdown-section">
      <div className="luxury-countdown-header">
        <span className="luxury-countdown-subtitle">The Journey Begins In</span>

        <h2 className="luxury-countdown-title">Counting Down to Forever</h2>

        <div className="luxury-countdown-divider" aria-hidden="true" />
      </div>

      {timeLeft.done ? (
        <div className="luxury-countdown-done">
          <div className="done-heart-glow">❤️</div>

          <h3>The Celebration Has Begun!</h3>

          <p>Thank you for sharing in our joy and blessed union.</p>
        </div>
      ) : (
        <div className="luxury-countdown-grid">
          {units.map((unit, index) => (
            <div
              key={unit.label}
              className="luxury-countdown-card"
              style={{
                animationDelay: `${index * 0.15}s`,
              }}
            >
              <div className="countdown-card-inner">
                <span className="luxury-countdown-value">
                  {String(unit.value).padStart(2, "0")}
                </span>

                <span className="luxury-countdown-label">{unit.label}</span>
              </div>

              <div className="countdown-shine" />
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
