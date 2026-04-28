import { useEffect, useState } from "react";

const PILLS = ["Private Estates", "Dev Bhoomi, Uttarakhand", "Limited Access"];

const BG_URL =
  "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1800&q=80";

export default function Hero() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 100);
    return () => clearTimeout(t);
  }, []);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cinzel:wght@400;600&family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;1,300;1,400&display=swap');

        .hero {
          position: relative;
          width: 100%;
          height: 100vh;
          min-height: 700px;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          overflow: hidden;
          text-align: center;
        }

        .hero-bg {
          position: absolute;
          inset: 0;
          background: url('${BG_URL}') center/cover no-repeat;
          animation: heroZoom 18s ease-in-out infinite alternate;
        }

        @keyframes heroZoom {
          from { transform: scale(1.04); }
          to   { transform: scale(1.10); }
        }

        .hero-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(
            to bottom,
            rgba(10,10,10,0.55) 0%,
            rgba(10,10,10,0.10) 40%,
            rgba(10,10,10,0.15) 60%,
            rgba(10,10,10,0.65) 100%
          );
        }

        .hero-content {
          position: relative;
          z-index: 2;
          max-width: 900px;
          padding: 0 32px;
          opacity: 0;
          transform: translateY(30px);
          transition: opacity 1.2s ease, transform 1.2s ease;
        }

        .hero-content.visible {
          opacity: 1;
          transform: translateY(0);
        }

        .gold-line {
          display: block;
          width: 48px;
          height: 1px;
          background: #C9A84C;
          margin: 0 auto 24px;
          opacity: 0.7;
        }

        .hero-headline {
          font-family: 'Cormorant Garamond', serif;
          font-size: clamp(52px, 8vw, 96px);
          font-weight: 400;
          line-height: 1.05;
          color: #ffffff;
          letter-spacing: -0.01em;
          margin-bottom: 28px;
          text-shadow: 0 4px 32px rgba(0,0,0,0.5);
        }

        .hero-sub {
          font-family: 'Cormorant Garamond', serif;
          font-style: italic;
          font-size: clamp(16px, 2vw, 22px);
          font-weight: 300;
          color: rgba(245,240,232,0.88);
          line-height: 1.65;
          max-width: 600px;
          margin: 0 auto 48px;
          text-shadow: 0 2px 16px rgba(0,0,0,0.6);
        }

        .hero-pills {
          display: flex;
          flex-wrap: wrap;
          gap: 14px;
          justify-content: center;
          margin-bottom: 64px;
        }

        .pill {
          font-family: 'Cinzel', serif;
          font-size: 10px;
          letter-spacing: 0.2em;
          color: #F5F0E8;
          border: 1px solid rgba(245,240,232,0.5);
          border-radius: 999px;
          padding: 10px 24px;
          backdrop-filter: blur(8px);
          background: rgba(255,255,255,0.06);
          transition: border-color 0.25s, background 0.25s;
          cursor: default;
          text-transform: uppercase;
        }

        .pill:hover {
          border-color: #C9A84C;
          background: rgba(201,168,76,0.08);
        }

        .hero-scroll {
          position: absolute;
          bottom: 36px;
          left: 50%;
          transform: translateX(-50%);
          z-index: 2;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 10px;
          cursor: pointer;
          text-decoration: none;
        }

        .hero-scroll span {
          font-family: 'Cinzel', serif;
          font-size: 9px;
          letter-spacing: 0.3em;
          color: rgba(245,240,232,0.55);
          text-transform: uppercase;
        }

        .scroll-line {
          width: 1px;
          height: 48px;
          background: linear-gradient(to bottom, #C9A84C, transparent);
          animation: scrollPulse 2s ease-in-out infinite;
        }

        @keyframes scrollPulse {
          0%, 100% { opacity: 0.4; transform: scaleY(1); }
          50%       { opacity: 1;   transform: scaleY(1.15); }
        }
      `}</style>

      <section className="hero">
        <div className="hero-bg" />
        <div className="hero-overlay" />

        <div className={`hero-content ${visible ? "visible" : ""}`}>
          <em className="gold-line" />
          <h1 className="hero-headline">
            A Legacy Built<br />for Generations
          </h1>
          <p className="hero-sub">
            In an era of transient luxury, we are building for the next century.
          </p>
          <div className="hero-pills">
            {PILLS.map((pill) => (
              <div key={pill} className="pill">{pill}</div>
            ))}
          </div>
        </div>

        <a className="hero-scroll" href="#philosophy">
          <span>Explore the Philosophy</span>
          <div className="scroll-line" />
        </a>
      </section>
    </>
  );
}