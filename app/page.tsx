"use client";

import { useState, useEffect } from "react";

export default function Home() {
  const [message, setMessage] = useState("");
  const [reply, setReply] = useState("");
  const [loading, setLoading] = useState(false);

  const [compliance, setCompliance] = useState(87);
  const [purity, setPurity] = useState(91);

  const loadingMessages = [
    "SCANNING EMOTIONAL PROFILE...",
    "ANALYZING SPEECH PATTERNS...",
    "UPDATING CONDITIONING STATUS...",
    "CALCULATING COMPLIANCE INDEX...",
    "MONITORING BEHAVIORAL STABILITY...",
  ];

  const evaluations = [
    "Mild emotional instability detected.",
    "Independent thought patterns observed.",
    "Behavior remains socially acceptable.",
    "Cognitive conformity improving.",
    "Behavioral harmony maintained.",
  ];

  const [loadingText, setLoadingText] =
    useState(loadingMessages[0]);

  const [evaluation, setEvaluation] =
    useState(evaluations[0]);

  useEffect(() => {
    setCompliance(
      Math.floor(Math.random() * 30) + 70
    );

    setPurity(
      Math.floor(Math.random() * 20) + 80
    );

    const interval = setInterval(() => {
      setLoadingText(
        loadingMessages[
          Math.floor(
            Math.random() *
              loadingMessages.length
          )
        ]
      );
    }, 1500);

    return () => clearInterval(interval);
  }, []);

  async function sendMessage() {
    if (!message) return;

    setLoading(true);

    setEvaluation(
      evaluations[
        Math.floor(
          Math.random() * evaluations.length
        )
      ]
    );

    const res = await fetch("/api/chat", {
      method: "POST",

      headers: {
        "Content-Type": "application/json",
      },

      body: JSON.stringify({
        message,
      }),
    });

    const data = await res.json();

    setReply(data.reply);

    setLoading(false);

    const utterance =
      new SpeechSynthesisUtterance(
        data.reply
      );

    utterance.rate = 0.9;
    utterance.pitch = 0.6;

    speechSynthesis.speak(utterance);
  }

  return (
    <main
      style={{
        background:
          "radial-gradient(circle at center, #001100 0%, black 70%)",
        color: "#00ff99",
        minHeight: "100vh",
        padding: "30px",
        fontFamily: "monospace",
        overflow: "hidden",
        animation: "flicker 0.12s infinite",
      }}
    >
      {/* Scanlines */}
      <div
        style={{
          position: "fixed",
          inset: 0,
          pointerEvents: "none",
          background:
            "repeating-linear-gradient(to bottom, rgba(0,255,150,0.03), rgba(0,255,150,0.03) 1px, transparent 1px, transparent 4px)",
          zIndex: 999,
        }}
      />

      {/* Citizen ID */}
      <div
        style={{
          position: "fixed",
          top: 20,
          left: 20,
          color: "#00ff99",
          fontSize: "12px",
          zIndex: 1000,
          opacity: 0.8,
        }}
      >
        CITIZEN ID: AX-4471
        <br />
        SOCIAL RANK: BETA
        <br />
        MONITORING STATUS: ACTIVE
      </div>

      {/* Surveillance */}
      <div
        style={{
          position: "fixed",
          top: 20,
          right: 20,
          border: "1px solid red",
          padding: "10px",
          color: "red",
          fontSize: "12px",
          background: "rgba(0,0,0,0.8)",
          zIndex: 1000,
        }}
      >
        ● LIVE SURVEILLANCE
        <br />
        SUBJECT TRACKED
        <br />
        CAM-04 ACTIVE
      </div>

      {/* Main Box */}
      <div
        style={{
          maxWidth: "1000px",
          margin: "0 auto",
          marginTop: "100px",
          border: "1px solid #00ff99",
          padding: "30px",
          background: "rgba(0,0,0,0.85)",
          boxShadow:
            "0 0 30px #00ff99",
        }}
      >
        <h1
          style={{
            fontSize: "54px",
            letterSpacing: "8px",
            textShadow:
              "0 0 15px #00ff99",
          }}
        >
          HYPNOPAEDIA SYSTEM
        </h1>

        <p
          style={{
            opacity: 0.7,
            marginBottom: "30px",
          }}
        >
          COMMUNITY • IDENTITY •
          STABILITY
        </p>

        {/* Metrics */}
        <div
          style={{
            border:
              "1px solid #00ff99",
            padding: "15px",
            marginBottom: "25px",
          }}
        >
          COMPLIANCE INDEX:
          {" "}
          {compliance}%
          <br />
          THOUGHT PURITY:
          {" "}
          {purity}%
          <br />
          SURVEILLANCE STATUS:
          ACTIVE
        </div>

        {/* Input */}
        <input
          value={message}
          onChange={(e) =>
            setMessage(e.target.value)
          }
          placeholder="State your thoughts..."
          style={{
            width: "100%",
            padding: "18px",
            background: "black",
            color: "#00ff99",
            border:
              "1px solid #00ff99",
            fontSize: "18px",
            outline: "none",
          }}
        />

        {/* Button */}
        <button
          onClick={sendMessage}
          style={{
            marginTop: "20px",
            padding:
              "15px 35px",
            background: "black",
            color: "#00ff99",
            border:
              "1px solid #00ff99",
            cursor: "pointer",
            fontSize: "18px",
            boxShadow:
              "0 0 15px #00ff99",
          }}
        >
          TRANSMIT
        </button>

        {/* Response */}
        <div
          style={{
            marginTop: "35px",
            border:
              "1px solid #00ff99",
            padding: "25px",
            minHeight: "320px",
            whiteSpace: "pre-wrap",
            lineHeight: "1.8",
            background:
              "rgba(0,255,150,0.03)",
          }}
        >
          {loading
            ? loadingText
            : reply}
        </div>

        {/* Evaluation */}
        <div
          style={{
            marginTop: "20px",
            color: "#ff4444",
            opacity: 0.8,
          }}
        >
          PSYCHOLOGICAL EVALUATION:
          <br />
          {evaluation}
        </div>

        {/* Propaganda */}
        <marquee
          style={{
            marginTop: "30px",
            opacity: 0.6,
            color: "#00ff99",
          }}
        >
          COMMUNITY • IDENTITY •
          STABILITY • ENDING IS
          BETTER THAN MENDING •
          HAPPINESS THROUGH
          CONDITIONING • EVERYONE
          BELONGS TO EVERYONE ELSE
        </marquee>
      </div>

      <style jsx global>{`
        @keyframes flicker {
          0% {
            opacity: 0.98;
          }

          50% {
            opacity: 1;
          }

          100% {
            opacity: 0.97;
          }
        }
      `}</style>
    </main>
  );
}