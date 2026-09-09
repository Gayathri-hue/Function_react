import React, { useEffect, useRef, useState } from "react";
import "./Scarch.css";

export default function ScratchCard({ weddingData }) {
  const canvasRef = useRef(null);
  const [isRevealed, setIsRevealed] = useState(false);
  const [hearts, setHearts] = useState([]);
  const isDrawing = useRef(false);
  const lastPos = useRef(null);
  const heartId = useRef(0);

  const displayDate = weddingData?.displayDate || {
    day: "13",
    month: "September",
    year: "2026",
    weekday: "Sunday",
  };

  // Optimized flying heart spawner (Smooth & lightweight)
  const spawnHeart = (x, y, isBurst = false) => {
    const id = heartId.current++;
    const angle = isBurst
      ? Math.random() * Math.PI * 2
      : -Math.PI / 2 + (Math.random() - 0.5) * 1.5;
    const speed = isBurst ? 2 + Math.random() * 4 : 1.5 + Math.random() * 2.5;

    const newHeart = {
      id,
      x: x || 150,
      y: y || 75,
      size: 16 + Math.random() * 14,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed - (isBurst ? 1 : 2),
      rotation: Math.random() * 360,
      rotSpeed: (Math.random() - 0.5) * 6,
    };

    setHearts((prev) => [...prev.slice(-25), newHeart]); // Keep max 25 elements to prevent lag
  };

  // Fast animation loop using requestAnimationFrame for zero lag
  useEffect(() => {
    if (hearts.length === 0) return;

    let animationFrameId;
    const updateHearts = () => {
      setHearts((prev) =>
        prev
          .map((h) => ({
            ...h,
            x: h.x + h.vx,
            y: h.y + h.vy,
            vy: h.vy + 0.08, // light gravity
            rotation: h.rotation + h.rotSpeed,
          }))
          .filter((h) => h.y > -50 && h.y < 200 && h.x > -50 && h.x < 350),
      );
      animationFrameId = requestAnimationFrame(updateHearts);
    };

    animationFrameId = requestAnimationFrame(updateHearts);
    return () => cancelAnimationFrame(animationFrameId);
  }, [hearts.length]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = window.devicePixelRatio || 1;
    const rect = canvas.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;

    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;
    ctx.scale(dpr, dpr);

    // Soft champagne foil
    const gradient = ctx.createLinearGradient(0, 0, rect.width, rect.height);
    gradient.addColorStop(0, "#f8efe6");
    gradient.addColorStop(0.4, "#f0d9c8");
    gradient.addColorStop(0.7, "#e8c9b5");
    gradient.addColorStop(1, "#dfb9a3");

    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, rect.width, rect.height);

    // Shimmer dots
    for (let i = 0; i < 40; i++) {
      const x = Math.random() * rect.width;
      const y = Math.random() * rect.height;
      ctx.beginPath();
      ctx.arc(x, y, Math.random() * 1.2 + 0.3, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255, 245, 230, 0.4)`;
      ctx.fill();
    }

    // Border
    ctx.strokeStyle = "rgba(139, 46, 56, 0.22)";
    ctx.lineWidth = 1.5;
    ctx.strokeRect(6, 6, rect.width - 12, rect.height - 12);

    ctx.strokeStyle = "rgba(201, 164, 74, 0.4)";
    ctx.lineWidth = 1;
    ctx.strokeRect(10, 10, rect.width - 20, rect.height - 20);

    // Text
    // Premium Scratch Text
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";

    // Main text
    ctx.fillStyle = "#641d25";
    ctx.font = "600 1.55rem 'Cormorant Garamond', serif";
    ctx.fillText(" Scratch & Open It", rect.width / 2, rect.height / 2 - 15);

    // Small decorative line
    ctx.strokeStyle = "rgba(157, 112, 38, 0.65)";
    ctx.lineWidth = 1;

    ctx.beginPath();
    ctx.moveTo(rect.width / 2 - 38, rect.height / 2 + 2);
    ctx.lineTo(rect.width / 2 + 38, rect.height / 2 + 2);
    ctx.stroke();

    // Subtitle
    ctx.fillStyle = "rgba(92, 26, 34, 0.72)";
    ctx.font = "italic 400 1rem 'EB Garamond', serif";

    ctx.fillText(
      "With Family & Blessings",
      rect.width / 2,
      rect.height / 2 + 21,
    );
  }, []);

  const getPos = (e) => {
    const canvas = canvasRef.current;
    if (!canvas) return { x: 0, y: 0 };
    const rect = canvas.getBoundingClientRect();
    if (e.touches?.[0]) {
      return {
        x: e.touches[0].clientX - rect.left,
        y: e.touches[0].clientY - rect.top,
      };
    }
    return {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    };
  };

  const scratch = (x, y) => {
    const canvas = canvasRef.current;
    if (!canvas || isRevealed) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    ctx.globalCompositeOperation = "destination-out";
    ctx.beginPath();
    ctx.arc(x, y, 24, 0, Math.PI * 2);
    ctx.fill();

    if (lastPos.current) {
      ctx.lineWidth = 48;
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      ctx.beginPath();
      ctx.moveTo(lastPos.current.x, lastPos.current.y);
      ctx.lineTo(x, y);
      ctx.stroke();
    }

    lastPos.current = { x, y };

    // Throttle heart spawning during scratch for smooth performance
    if (Math.random() > 0.7) {
      spawnHeart(x, y, false);
    }

    // Check reveal percentage
    const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
    let transparent = 0;
    for (let i = 3; i < imageData.data.length; i += 4) {
      if (imageData.data[i] < 128) transparent++;
    }
    const percent = transparent / (imageData.data.length / 4);

    if (percent > 0.35 && !isRevealed) {
      setIsRevealed(true);
      // Grand Celebration Burst when fully revealed!
      for (let i = 0; i < 18; i++) {
        setTimeout(() => {
          spawnHeart(150, 75, true);
        }, i * 40);
      }
    }
  };

  const handleStart = (e) => {
    e.preventDefault();
    isDrawing.current = true;
    lastPos.current = getPos(e);
    scratch(lastPos.current.x, lastPos.current.y);
  };

  const handleMove = (e) => {
    if (!isDrawing.current) return;
    e.preventDefault();
    const pos = getPos(e);
    scratch(pos.x, pos.y);
  };

  const handleEnd = () => {
    isDrawing.current = false;
    lastPos.current = null;
  };

  return (
    <div className="luxury-scratch-container">
      <div className="luxury-scratch-card">
        {/* Revealed Content */}
        <div
          className={`luxury-scratch-reveal ${isRevealed ? "revealed" : ""}`}
        >
          <div className="reveal-heart-static">
            <svg
              viewBox="0 0 24 24"
              width="30"
              height="30"
              fill="none"
              stroke="#8b0000"
              strokeWidth="1.7"
            >
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
            </svg>
          </div>
          <span className="reveal-weekday">{displayDate.weekday}</span>
          <div className="reveal-date-row">
            <span className="reveal-month">{displayDate.month}</span>
            <span className="reveal-day">{displayDate.day}</span>
            <span className="reveal-year">{displayDate.year}</span>
          </div>
          <div className="reveal-badge">Save The Date</div>
        </div>

        {/* Scratch Canvas */}
        {!isRevealed && (
          <canvas
            ref={canvasRef}
            className="luxury-scratch-canvas"
            onMouseDown={handleStart}
            onMouseMove={handleMove}
            onMouseUp={handleEnd}
            onMouseLeave={handleEnd}
            onTouchStart={handleStart}
            onTouchMove={handleMove}
            onTouchEnd={handleEnd}
          />
        )}

        {/* Flying Hearts Explosion Layer */}
        <div className="flying-hearts-layer">
          {hearts.map((h) => (
            <div
              key={h.id}
              className="flying-heart"
              style={{
                left: `${h.x}px`,
                top: `${h.y}px`,
                width: `${h.size}px`,
                height: `${h.size}px`,
                transform: `translate(-50%, -50%) rotate(${h.rotation}deg)`,
              }}
            >
              <svg
                viewBox="0 0 24 24"
                width="100%"
                height="100%"
                fill="#d43f4a"
                stroke="#8b0000"
                strokeWidth="1"
              >
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
              </svg>
            </div>
          ))}
        </div>
      </div>

      {!isRevealed && (
        <p className="luxury-scratch-hint">
          ✨ Use your finger or mouse to scratch & reveal ✨
        </p>
      )}
    </div>
  );
}
