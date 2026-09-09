import React, { useRef, useState } from "react";
import { Card, Button } from "antd";
import {
  HeartOutlined,
  CalendarOutlined,
  EnvironmentOutlined,
} from "@ant-design/icons";

import "./FirstCard.css";
import ScratchCard from "./ScratchCard";
import Counting from "./Counting";
import Location from "./Location";

function CornerFlourish({ position }) {
  return (
    <svg
      className={`first-card-flourish first-card-flourish-${position}`}
      viewBox="0 0 120 120"
      aria-hidden="true"
    >
      <path d="M4 4 C40 4, 4 40, 4 4 Z" />
      <path d="M4 4 Q60 4 4 60" />
      <path d="M4 4 Q4 60 60 4" />
      <circle cx="4" cy="4" r="3" />
    </svg>
  );
}

function OrnamentDivider() {
  return (
    <div className="first-card-divider" aria-hidden="true">
      <span className="first-card-divider-line" />
      <span className="first-card-divider-diamond" />
      <span className="first-card-divider-line" />
    </div>
  );
}

function FirstCard({ weddingData }) {
  const [doorOpen, setDoorOpen] = useState(false);
  const [showInvitation, setShowInvitation] = useState(false);

  // Audio reference
  const audioRef = useRef(null);

  const handleDoorOpen = () => {
    if (doorOpen) return;

    setDoorOpen(true);

    // ============================
    // START WEDDING MUSIC
    // ============================
    if (audioRef.current) {
      audioRef.current.volume = 0.6;

      audioRef.current.play().catch((error) => {
        console.log("Music could not start:", error);
      });
    }

    // Open invitation after door animation
    setTimeout(() => {
      setShowInvitation(true);
    }, 1150);
  };

  return (
    <>
      {/* ==========================================
          WEDDING MUSIC
      ========================================== */}

      <audio
        ref={audioRef}
        src="/audio/wedding-musics.mp3"
        loop
        preload="auto"
      />

      {/* ==========================================
          WEDDING DOOR + INVITATION
      ========================================== */}

      <section className="first-card-section" id="home">
        {/* WEDDING DOOR */}

        <div
          className={`door-intro-overlay ${
            doorOpen ? "door-opening" : ""
          } ${showInvitation ? "door-finished" : ""}`}
          onClick={handleDoorOpen}
          role="button"
          tabIndex={0}
          aria-label="Open wedding invitation"
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              handleDoorOpen();
            }
          }}
        >
          <div className="door-inside" />

          {/* LEFT DOOR */}
          <div className="door-panel door-panel-left">
            <img
              src="/images/door.png"
              alt=""
              className="door-image door-image-left"
              draggable="false"
            />
          </div>

          {/* RIGHT DOOR */}
          <div className="door-panel door-panel-right">
            <img
              src="/images/door.png"
              alt=""
              className="door-image door-image-right"
              draggable="false"
            />
          </div>
        </div>

        {/* INVITATION BACKGROUND */}
        <div className="first-card-overlay" />

        {/* INVITATION CARD */}
        <Card
          className={`first-card ${showInvitation ? "invitation-visible" : ""}`}
          bordered={false}
        >
          <CornerFlourish position="tl" />
          <CornerFlourish position="tr" />
          <CornerFlourish position="bl" />
          <CornerFlourish position="br" />

          <div className="first-card-content">
            {/* Brand */}
            <div className="card-brand-header">
              <span className="card-brand-name">Invora</span>
            </div>

            {/* Wedding Icon */}
            <div className="first-card-emblem">
              <HeartOutlined />
            </div>

            {/* Small Heading */}
            <p className="first-card-eyebrow">Together with their families</p>

            {/* Main Heading */}
            <h1 className="first-card-title">Wedding Invitation</h1>

            {/* Couple Names */}
            <div className="first-card-names">
              <span className="first-card-name">Prabakaran</span>

              <span className="first-card-amp">&amp;</span>

              <span className="first-card-name">Bavatha</span>
            </div>

            {/* Divider */}
            <OrnamentDivider />

            {/* Date */}
            <div className="first-card-info-row">
              <CalendarOutlined className="first-card-info-icon" />

              <p className="first-card-date">
                Sunday, 13 September 2026
                <span className="first-card-dot">·</span>
                9:00 AM to 10:30 AM
              </p>
            </div>

            {/* Venue */}
            <div className="first-card-info-row first-card-location">
              <EnvironmentOutlined className="first-card-info-icon" />

              <p className="first-card-venue">
                MNS Mahal, Thiruvallur District
              </p>
            </div>

            {/* Button */}
            <Button
              type="default"
              className="first-card-button"
              icon={<HeartOutlined />}
            >
              View Invitation
            </Button>
          </div>
        </Card>
      </section>

      {/* ==========================================
          SCRATCH CARD
      ========================================== */}

      <section className="first-card-section-one" id="scratch">
        <ScratchCard weddingData={weddingData} />
      </section>

      {/* ==========================================
          COUNTING
      ========================================== */}

      <section className="first-card-section-two" id="countdown">
        <Counting />
      </section>

      {/* ==========================================
          LOCATION
      ========================================== */}

      <section className="first-card-section-three" id="venue">
        <Location />
      </section>
    </>
  );
}

export default FirstCard;
