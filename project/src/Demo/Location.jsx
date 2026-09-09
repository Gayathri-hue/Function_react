import React from "react";
import { Typography, Button, Card } from "antd";
import {
  EnvironmentOutlined,
  CompassOutlined,
  HeartOutlined,
  CalendarOutlined,
} from "@ant-design/icons";
import "./location.css";

const { Title, Text } = Typography;

const groomBrideImage = "/images/groombride.jpeg";

export default function Location({ venue = {}, displayDate = {}, time = "" }) {
  // Engagement Google Maps
  const engagementMapsUrl =
    "https://www.google.com/maps/search/?api=1&query=" +
    encodeURIComponent("Revathi Mahal, Thiruthuraipoondi");

  // Wedding Google Maps
  const weddingMapsUrl =
    "https://www.google.com/maps/search/?api=1&query=" +
    encodeURIComponent(venue?.mapsQuery || "MNS Hall, Thiruthuraipoondi");

  return (
    <section id="venue" className="venue-section">
      {/* ================= HEADER ================= */}
      <div className="venue-header">
        <Text className="venue-subtitle">OUR SPECIAL EVENTS</Text>

        <Title level={2} className="venue-section-title">
          Two Beautiful Moments
        </Title>

        <Text className="venue-header-description">One Lifelong Journey</Text>

        <div className="venue-divider">
          <span></span>
          <HeartOutlined />
          <span></span>
        </div>
      </div>

      {/* ================= ENGAGEMENT ================= */}
      <Card className="event-card engagement-card" bordered={false}>
        <div className="event-card-inner">
          {/* IMAGE */}
          <div className="event-image-wrapper">
            <img
              src={groomBrideImage}
              alt="Bride and Groom"
              className="event-image"
            />

            <div className="image-overlay">
              <span>Our Engagement</span>
            </div>
          </div>

          {/* CONTENT */}
          <div className="event-content">
            <div className="event-top-icon">
              <HeartOutlined />
            </div>

            <Text className="event-small-title">A BEAUTIFUL BEGINNING</Text>

            <Title level={3} className="event-title">
              பரிசம் விழா
            </Title>

            <Text className="event-english-title">ENGAGEMENT CEREMONY</Text>

            <div className="event-divider">
              <span></span>
              <span className="event-diamond">◆</span>
              <span></span>
            </div>

            {/* DATE */}
            <div className="event-info">
              <div className="info-icon">
                <CalendarOutlined />
              </div>

              <div className="info-content">
                <strong>Saturday, 12 September 2026</strong>

                <span>10:30 AM – 12:00 PM</span>
              </div>
            </div>

            {/* LOCATION */}
            <div className="event-location">
              <div className="info-icon">
                <EnvironmentOutlined />
              </div>

              <div className="info-content">
                <strong>Revathi Mahal</strong>

                <span>Thiruthuraipoondi</span>
              </div>
            </div>

            {/* DIRECTIONS */}
            <Button
              type="primary"
              shape="round"
              icon={<CompassOutlined />}
              href={engagementMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="event-direction-btn"
            >
              GET DIRECTIONS
            </Button>
          </div>
        </div>
      </Card>

      {/* ================= NEXT CHAPTER ================= */}
      <div className="next-chapter">
        <div className="next-line"></div>

        <HeartOutlined className="next-heart" />

        <div className="next-line"></div>

        <span className="next-title">NEXT CHAPTER</span>

        <span className="next-description">
          Same Love, A Bigger Celebration
        </span>
      </div>

      {/* ================= WEDDING ================= */}
      <Card className="event-card wedding-event-card" bordered={false}>
        <div className="event-card-inner">
          {/* IMAGE */}
          <div className="event-image-wrapper">
            <img
              src={groomBrideImage}
              alt="Bride and Groom"
              className="event-image"
            />

            <div className="image-overlay">
              <span>Our Special Day</span>
            </div>
          </div>

          {/* CONTENT */}
          <div className="event-content">
            <div className="event-top-icon wedding-icon">
              <HeartOutlined />
            </div>

            <Text className="event-small-title">THE CELEBRATION CONTINUES</Text>

            <Title level={3} className="event-title">
              திருமண விழா
            </Title>

            <Text className="event-english-title">WEDDING CEREMONY</Text>

            <div className="event-divider">
              <span></span>
              <span className="event-diamond">◆</span>
              <span></span>
            </div>

            {/* DATE */}
            <div className="event-info">
              <div className="info-icon">
                <CalendarOutlined />
              </div>

              <div className="info-content">
                <strong>Sunday, 13 September 2026</strong>

                <span>09:00 AM – 10:30 AM</span>
              </div>
            </div>

            {/* LOCATION */}
            <div className="event-location">
              <div className="info-icon">
                <EnvironmentOutlined />
              </div>

              <div className="info-content">
                <strong>MNS Hall</strong>

                <span>Thiruthuraipoondi</span>
              </div>
            </div>

            {/* DIRECTIONS */}
            <Button
              type="primary"
              shape="round"
              icon={<CompassOutlined />}
              href={weddingMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="event-direction-btn"
            >
              GET DIRECTIONS
            </Button>
          </div>
        </div>
      </Card>

      {/* ================= FOOTER ================= */}
      <div className="venue-footer">
        <div className="footer-line"></div>

        <span>Join Us to Make Beautiful Memories</span>

        <div className="footer-line"></div>
      </div>
    </section>
  );
}
