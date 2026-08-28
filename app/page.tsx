"use client";

import { useState } from "react";

const WHATSAPP_LINK = "https://wa.me/6287874708955";

const noMessages = [
  'kamu ga mungkin jawab "no" kan? 😭',
  "coba pikirin lagi ya? 🥺",
  "gracee??? 🥹",
  "maafin ya pls? 💗",
  "aku minta maaf banget 😭💗",
];

const yesScales = [1, 1.25, 1.55, 1.95, 2.45, 8];

function Lily({ className = "" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M60 108C60 108 60 70 60 51"
        stroke="#6fa86b"
        strokeWidth="5"
        strokeLinecap="round"
      />

      <path
        d="M60 83C47 74 37 78 31 88C43 93 53 92 60 83Z"
        fill="#82b879"
      />

      <path
        d="M60 74C73 65 83 69 89 79C77 84 67 83 60 74Z"
        fill="#82b879"
      />

      <path
        d="M60 55C48 43 34 38 27 45C31 59 43 67 60 67"
        fill="#fff7fb"
        stroke="#f5a8c7"
        strokeWidth="2"
      />

      <path
        d="M60 55C72 43 86 38 93 45C89 59 77 67 60 67"
        fill="#fff7fb"
        stroke="#f5a8c7"
        strokeWidth="2"
      />

      <path
        d="M60 59C49 48 47 30 57 20C65 31 66 45 60 59Z"
        fill="#fffafd"
        stroke="#f5a8c7"
        strokeWidth="2"
      />

      <path
        d="M60 59C71 48 73 30 63 20C55 31 54 45 60 59Z"
        fill="#fffafd"
        stroke="#f5a8c7"
        strokeWidth="2"
      />

      <circle cx="60" cy="60" r="5" fill="#f2c95c" />

      <path
        d="M60 61C54 54 50 50 45 48"
        stroke="#e6a1bd"
        strokeWidth="1.5"
        strokeLinecap="round"
      />

      <path
        d="M60 61C66 54 70 50 75 48"
        stroke="#e6a1bd"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

function Capybara() {
  return (
    <div className="capybara" aria-label="cute capybara">
      <div className="capybara-ear ear-left" />
      <div className="capybara-ear ear-right" />

      <div className="capybara-body">
        <div className="capybara-face">
          <div className="capy-eye eye-left" />
          <div className="capy-eye eye-right" />

          <div className="capy-nose">
            <span />
            <span />
          </div>

          <div className="capy-mouth">⌣</div>
        </div>

        <div className="capy-flower">
          <span>🌸</span>
        </div>
      </div>
    </div>
  );
}

function FloatingDecorations() {
  return (
    <div className="decorations" aria-hidden="true">
      <span className="floating-flower flower-1">🌸</span>
      <span className="floating-flower flower-2">🌷</span>
      <span className="floating-flower flower-3">🌸</span>

      <span className="sparkle sparkle-1">✦</span>
      <span className="sparkle sparkle-2">✧</span>
      <span className="sparkle sparkle-3">✦</span>
      <span className="sparkle sparkle-4">♡</span>

      <span className="heart heart-1">♡</span>
      <span className="heart heart-2">♥</span>
      <span className="heart heart-3">♡</span>
    </div>
  );
}

export default function Home() {
  const [noCount, setNoCount] = useState(0);
  const [success, setSuccess] = useState(false);

  const level = Math.min(noCount, 5);
  const scale = yesScales[level];

  function onYes() {
    setSuccess(true);
  }

  function onNo() {
    if (noCount < 5) {
      setNoCount((current) => current + 1);
    }
  }

  if (success) {
    return (
      <main className="success-page">
        <FloatingDecorations />

        <div className="success-lilies">
          <Lily className="lily lily-a" />
          <Lily className="lily lily-b" />
          <Lily className="lily lily-c" />
          <Lily className="lily lily-d" />
          <Lily className="lily lily-e" />
          <Lily className="lily lily-f" />
        </div>

        <div className="success-content">
          <div className="success-capy">
            <Capybara />
          </div>

          <div className="success-flowers">🌸 🌷 🌸</div>

          <h1 className="success-title">makasihh yaa 🥹💗</h1>

          <p className="success-text">
            screenshot ini dan kirim buktinya
            <br />
            ke WA akuhh 📸✨
          </p>

          <a
            href={WHATSAPP_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="whatsapp-button"
          >
            <span>💗</span>
            Kirim bukti ke WhatsApp
            <span>→</span>
          </a>

          <p className="success-small">
            jangan lupa ss yaa hehe 🌸
          </p>
        </div>
      </main>
    );
  }

  return (
    <main className="main-page">
      <FloatingDecorations />

      <div className="lily-corner lily-corner-left">
        <Lily />
      </div>

      <div className="lily-corner lily-corner-right">
        <Lily />
      </div>

      <section className="question-card">
        <div className="top-capy">
          <Capybara />
        </div>

        <div className="mini-flowers">
          <span>🌸</span>
          <span>♡</span>
          <span>🌷</span>
        </div>

        <p className="greeting">hai grace, marah ya? 🥺</p>

        <h1 className="question">dimaafin gak?</h1>

        <div className="buttons-area">
          <div
            className="yes-wrapper"
            style={{
              transform: `scale(${scale})`,
              margin: `${level * 10}px 0`,
            }}
          >
            <div
              className={
                level >= 3 ? "yes-bounce" : ""
              }
            >
              <button
                onClick={onYes}
                className="yes-btn"
                type="button"
              >
                YES 💗
              </button>
            </div>
          </div>

          <div className="no-wrapper">
            <button
              onClick={onNo}
              className="no-btn"
              type="button"
            >
              NO
            </button>

            {noCount > 0 && (
              <p className="no-message">
                {noMessages[level - 1]}
              </p>
            )}
          </div>
        </div>

        <div className="bottom-decoration">
          <span>🌸</span>
          <span>made with love & apology</span>
          <span>🌸</span>
        </div>
      </section>
    </main>
  );
}