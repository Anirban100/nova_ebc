import React, { useEffect, useRef, useState } from "react";
import "./NovaOverlay.css";

const VOICE_BAR_COUNT = 10;

export default function NovaOverlay({ visible, onClose, children, isSpeaking = false, lipsyncPhoneme = "closed" }) {
  const canvasRef = useRef(null);
  const [orbitAngle, setOrbitAngle] = useState(0);
  const [glowPulse, setGlowPulse] = useState(0.6);
  const [voiceHeights, setVoiceHeights] = useState(Array(VOICE_BAR_COUNT).fill(0.3));
  const [statusText, setStatusText] = useState("IDLE — AWAITING QUERY");
  const [statusColor, setStatusColor] = useState("var(--muted)");
  const orbitRef = useRef();
  const glowRef = useRef();
  const voiceRef = useRef();
  const statusRef = useRef();

  // Face animation (existing)
  useEffect(() => {
    if (!visible) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let animationFrameId;
    let lastBlink = performance.now();
    let blinkInterval = 10000 + Math.random() * 5000;
    let isBlinking = false;
    let blinkProgress = 0;
    let eyeDrift = 0;
    let eyeDriftDir = 1;
    let eyeDriftStart = performance.now();
    let mouthShape = lipsyncPhoneme;
    let mouthTransition = 0;
    let lastPhoneme = lipsyncPhoneme;
    let t0 = performance.now();

    function lerp(a, b, t) {
      return a + (b - a) * t;
    }

    function drawFace(t) {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const centerX = canvas.width / 2;
      const centerY = 180;
      const scale = 1.0;
      const glowMult = isSpeaking ? 1.4 : 1.0;
      // --- Face Gradient ---
      const faceGrad = ctx.createRadialGradient(centerX, centerY, 60, centerX, centerY, 140);
      faceGrad.addColorStop(0, "rgba(155,235,255,0.99)");
      faceGrad.addColorStop(1, "rgba(0,30,76,0.99)");
      ctx.save();
      ctx.beginPath();
      // Feminine oval face shape
      ctx.moveTo(centerX - 60, centerY - 40);
      ctx.bezierCurveTo(centerX - 70, centerY + 30, centerX - 40, centerY + 120, centerX, centerY + 130);
      ctx.bezierCurveTo(centerX + 40, centerY + 120, centerX + 70, centerY + 30, centerX + 60, centerY - 40);
      ctx.bezierCurveTo(centerX + 50, centerY - 80, centerX - 50, centerY - 80, centerX - 60, centerY - 40);
      ctx.closePath();
      ctx.fillStyle = faceGrad;
      ctx.shadowColor = `rgba(155,235,255,${0.18 * glowMult})`;
      ctx.shadowBlur = 24 * glowMult;
      ctx.fill();
      ctx.restore();

      // --- Cheekbone Highlights ---
      function cheekHighlight(x, y) {
        const grad = ctx.createRadialGradient(x, y, 0, x, y, 22);
        grad.addColorStop(0, `rgba(155,235,255,${0.32 * glowMult})`);
        grad.addColorStop(1, "rgba(155,235,255,0)");
        ctx.beginPath();
        ctx.arc(x, y, 22, 0, 2 * Math.PI);
        ctx.fillStyle = grad;
        ctx.fill();
      }
      cheekHighlight(centerX - 34, centerY + 10);
      cheekHighlight(centerX + 34, centerY + 10);

      // --- Crown Glow ---
      const crownY = centerY - 80;
      const crownGrad = ctx.createRadialGradient(centerX, crownY, 0, centerX, crownY, 54);
      crownGrad.addColorStop(0, `rgba(155,235,255,${0.18 * glowMult})`);
      crownGrad.addColorStop(1, "rgba(155,235,255,0)");
      ctx.beginPath();
      ctx.arc(centerX, crownY, 54, 0, 2 * Math.PI);
      ctx.fillStyle = crownGrad;
      ctx.fill();

      // --- Neck & Shoulders ---
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(centerX - 28, centerY + 130);
      ctx.bezierCurveTo(centerX - 40, centerY + 180, centerX - 80, centerY + 220, centerX, centerY + 220);
      ctx.bezierCurveTo(centerX + 80, centerY + 220, centerX + 40, centerY + 180, centerX + 28, centerY + 130);
      ctx.lineTo(centerX + 12, centerY + 130);
      ctx.bezierCurveTo(centerX + 10, centerY + 170, centerX - 10, centerY + 170, centerX - 12, centerY + 130);
      ctx.closePath();
      const neckGrad = ctx.createLinearGradient(centerX, centerY + 130, centerX, centerY + 220);
      neckGrad.addColorStop(0, "rgba(155,235,255,0.45)");
      neckGrad.addColorStop(1, "rgba(0,30,76,0.01)");
      ctx.fillStyle = neckGrad;
      ctx.globalAlpha = 0.92;
      ctx.fill();
      ctx.globalAlpha = 1.0;
      ctx.restore();
      // SCM muscle shading
      ctx.save();
      ctx.strokeStyle = "rgba(155,235,255,0.13)";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(centerX - 10, centerY + 130);
      ctx.bezierCurveTo(centerX - 18, centerY + 170, centerX - 30, centerY + 210, centerX, centerY + 220);
      ctx.moveTo(centerX + 10, centerY + 130);
      ctx.bezierCurveTo(centerX + 18, centerY + 170, centerX + 30, centerY + 210, centerX, centerY + 220);
      ctx.stroke();
      ctx.restore();
      // Collarbone
      ctx.save();
      ctx.strokeStyle = "rgba(155,235,255,0.09)";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(centerX - 38, centerY + 150);
      ctx.bezierCurveTo(centerX - 18, centerY + 160, centerX + 18, centerY + 160, centerX + 38, centerY + 150);
      ctx.stroke();
      ctx.restore();

      // --- Skull Synaptic Web ---
      ctx.save();
      ctx.beginPath();
      ctx.arc(centerX, centerY - 40, 60, Math.PI, 0, false);
      ctx.clip();
      const webNodes = [
        { x: centerX, y: centerY - 80 },
        { x: centerX - 30, y: centerY - 60 },
        { x: centerX + 30, y: centerY - 60 },
        { x: centerX - 50, y: centerY - 30 },
        { x: centerX + 50, y: centerY - 30 },
        { x: centerX - 20, y: centerY - 10 },
        { x: centerX + 20, y: centerY - 10 },
      ];
      const pulse = (Math.sin(t / 600) * 0.5 + 0.5) * (isSpeaking ? 1.4 : 1.0);
      ctx.strokeStyle = `rgba(155,235,255,${0.22 * pulse})`;
      ctx.lineWidth = 2.2;
      for (let i = 0; i < webNodes.length; i++) {
        for (let j = i + 1; j < webNodes.length; j++) {
          ctx.beginPath();
          ctx.moveTo(webNodes[i].x, webNodes[i].y);
          ctx.lineTo(webNodes[j].x, webNodes[j].y);
          ctx.stroke();
        }
      }
      // Glowing nodes
      for (let node of webNodes) {
        const nodeGrad = ctx.createRadialGradient(node.x, node.y, 0, node.x, node.y, 8);
        nodeGrad.addColorStop(0, `rgba(155,235,255,${0.38 * pulse})`);
        nodeGrad.addColorStop(1, "rgba(155,235,255,0)");
        ctx.fillStyle = nodeGrad;
        ctx.fillRect(node.x - 4, node.y - 4, 8, 8);
      }
      ctx.restore();

      // --- Brows ---
      ctx.save();
      ctx.strokeStyle = "rgba(255,255,255,0.18)";
      ctx.lineWidth = 2.2;
      ctx.shadowColor = `rgba(155,235,255,${0.12 * glowMult})`;
      ctx.shadowBlur = 6 * glowMult;
      // Left brow
      ctx.beginPath();
      ctx.moveTo(centerX - 28, centerY - 18);
      ctx.bezierCurveTo(centerX - 18, centerY - 28, centerX - 8, centerY - 22, centerX - 2, centerY - 18);
      ctx.stroke();
      // Right brow
      ctx.beginPath();
      ctx.moveTo(centerX + 28, centerY - 18);
      ctx.bezierCurveTo(centerX + 18, centerY - 28, centerX + 8, centerY - 22, centerX + 2, centerY - 18);
      ctx.stroke();
      ctx.restore();

      // --- Eyes ---
      // Eye drift
      let driftT = ((t - eyeDriftStart) % 6000) / 6000;
      eyeDrift = Math.sin(driftT * Math.PI * 2) * 8;
      // Blinking
      if (!isBlinking && t - lastBlink > blinkInterval) {
        isBlinking = true;
        blinkProgress = 0;
      }
      if (isBlinking) {
        blinkProgress += 0.13;
        if (blinkProgress >= 1) {
          isBlinking = false;
          lastBlink = t;
          blinkInterval = 10000 + Math.random() * 5000;
        }
      }
      // Eye positions
      function drawEye(x, y, side = 1) {
        ctx.save();
        ctx.translate(x + eyeDrift * side, y);
        // Eye white
        ctx.beginPath();
        ctx.ellipse(0, 0, 18, 8, 0, 0, 2 * Math.PI);
        ctx.fillStyle = "rgba(255,255,255,0.92)";
        ctx.shadowColor = `rgba(155,235,255,${0.08 * glowMult})`;
        ctx.shadowBlur = 8 * glowMult;
        ctx.fill();
        ctx.shadowBlur = 0;
        // Iris
        ctx.beginPath();
        ctx.ellipse(0, 0, 7, 7, 0, 0, 2 * Math.PI);
        ctx.fillStyle = "rgba(0,180,255,0.82)";
        ctx.fill();
        // Pupil
        ctx.beginPath();
        ctx.ellipse(0, 0, 2.7, 2.7, 0, 0, 2 * Math.PI);
        ctx.fillStyle = "#0e1e4c";
        ctx.fill();
        // Catchlight
        ctx.beginPath();
        ctx.arc(-2, -2, 1.2, 0, 2 * Math.PI);
        ctx.fillStyle = "#fff";
        ctx.globalAlpha = 0.85;
        ctx.fill();
        ctx.globalAlpha = 1.0;
        // Blinking
        if (isBlinking) {
          ctx.save();
          ctx.globalAlpha = Math.min(1, blinkProgress * 2);
          ctx.beginPath();
          ctx.ellipse(0, 0, 18, 8, 0, 0, 2 * Math.PI);
          ctx.fillStyle = "rgba(0,30,76,0.99)";
          ctx.fill();
          ctx.restore();
        }
        ctx.restore();
      }
      drawEye(centerX - 22, centerY + 2, -1);
      drawEye(centerX + 22, centerY + 2, 1);

      // --- Nose ---
      ctx.save();
      ctx.strokeStyle = "rgba(155,235,255,0.13)";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(centerX, centerY - 2);
      ctx.bezierCurveTo(centerX, centerY + 10, centerX - 2, centerY + 20, centerX, centerY + 22);
      ctx.stroke();
      // Tip highlight
      ctx.beginPath();
      ctx.arc(centerX, centerY + 22, 4, Math.PI, 2 * Math.PI);
      ctx.strokeStyle = "rgba(155,235,255,0.09)";
      ctx.stroke();
      ctx.restore();

      // --- Mouth/Lips ---
      // Phoneme shapes
      const mouthShapes = {
        closed: { upper: [ -14, 0, 0, 4, 14, 0 ], lower: [ -14, 0, 0, 8, 14, 0 ] },
        slight: { upper: [ -14, 0, 0, 6, 14, 0 ], lower: [ -14, 0, 0, 12, 14, 0 ] },
        wide: { upper: [ -18, 0, 0, 8, 18, 0 ], lower: [ -18, 0, 0, 16, 18, 0 ] },
        o: { upper: [ -10, 0, 0, 10, 10, 0 ], lower: [ -10, 0, 0, 18, 10, 0 ] },
        e: { upper: [ -16, 0, 0, 2, 16, 0 ], lower: [ -16, 0, 0, 10, 16, 0 ] },
        m: { upper: [ -14, 0, 0, 2, 14, 0 ], lower: [ -14, 0, 0, 2, 14, 0 ] },
        f: { upper: [ -14, 0, 0, 0, 14, 0 ], lower: [ -14, 0, 0, 8, 14, 0 ] },
      };
      if (mouthShape !== lipsyncPhoneme) {
        mouthTransition += 0.08;
        if (mouthTransition >= 1) {
          mouthShape = lipsyncPhoneme;
          mouthTransition = 0;
          lastPhoneme = lipsyncPhoneme;
        }
      } else {
        mouthTransition = 0;
      }
      // Interpolate between lastPhoneme and lipsyncPhoneme
      const interp = mouthTransition;
      const upper = mouthShapes[lastPhoneme].upper.map((v, i) => lerp(v, mouthShapes[lipsyncPhoneme].upper[i], interp));
      const lower = mouthShapes[lastPhoneme].lower.map((v, i) => lerp(v, mouthShapes[lipsyncPhoneme].lower[i], interp));
      ctx.save();
      ctx.strokeStyle = `rgba(155,235,255,${0.19 * glowMult})`;
      ctx.lineWidth = 2.2;
      ctx.shadowColor = `rgba(155,235,255,${0.13 * glowMult})`;
      ctx.shadowBlur = 8 * glowMult;
      ctx.beginPath();
      ctx.moveTo(centerX + upper[0], centerY + 54 + upper[1]);
      ctx.quadraticCurveTo(centerX + upper[2], centerY + 54 + upper[3], centerX + upper[4], centerY + 54 + upper[5]);
      ctx.moveTo(centerX + lower[0], centerY + 54 + lower[1]);
      ctx.quadraticCurveTo(centerX + lower[2], centerY + 54 + lower[3], centerX + lower[4], centerY + 54 + lower[5]);
      ctx.stroke();
      ctx.restore();

      animationFrameId = requestAnimationFrame(drawFace);
    }
    animationFrameId = requestAnimationFrame(drawFace);
    return () => {
      cancelAnimationFrame(animationFrameId);
    };
  }, [visible, isSpeaking, lipsyncPhoneme]);

  // Orbit ring, glow, waveform, status animations
  useEffect(() => {
    if (!visible) return;
    let raf;
    let t0 = performance.now();
    function animate() {
      const t = performance.now() - t0;
      // Orbit ring rotation
      setOrbitAngle((t / 4000) * 360 % 360);
      // Glow pulse
      setGlowPulse(0.6 + 0.4 * (0.5 + 0.5 * Math.sin(t / 1000 * Math.PI)));
      // Voice bars
      setVoiceHeights(prev => prev.map((h, i) => {
        if (isSpeaking) {
          // Fast, random
          return 0.4 + 0.6 * Math.random();
        } else {
          // Idle: slow, staggered
          const phase = (t / 1200) + i * 0.18;
          return 0.2 + 0.2 * (0.5 + 0.5 * Math.sin(phase));
        }
      }));
      // Status line
      if (isSpeaking) {
        setStatusText("PROCESSING — AGENT ACTIVE");
        setStatusColor("var(--gold)");
      } else {
        setStatusText("IDLE — AWAITING QUERY");
        setStatusColor("var(--muted)");
      }
      raf = requestAnimationFrame(animate);
    }
    raf = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(raf);
  }, [visible, isSpeaking]);

  // Orbit dot position
  const orbitDotAngle = orbitAngle * Math.PI / 180;
  const orbitRingW = 140, orbitRingH = 36;
  const dotX = (orbitRingW / 2) + (orbitRingW / 2 - 10) * Math.cos(orbitDotAngle);
  const dotY = (orbitRingH / 2) + (orbitRingH / 2 - 10) * Math.sin(orbitDotAngle);

  return (
    <div
      id="nova-overlay"
      className={visible ? "visible" : ""}
      aria-hidden={!visible}
      tabIndex={-1}
      role="dialog"
    >
      <div className="nova-overlay__backdrop" />
      <div className="nova-overlay__grid" />
      <div className="nova-overlay__scanline" />
      {/* HUD Corner Brackets */}
      <div className="nova-overlay__hud-corner nova-overlay__hud-corner--tl" aria-hidden="true" />
      <div className="nova-overlay__hud-corner nova-overlay__hud-corner--tr" aria-hidden="true" />
      <div className="nova-overlay__hud-corner nova-overlay__hud-corner--bl" aria-hidden="true" />
      <div className="nova-overlay__hud-corner nova-overlay__hud-corner--br" aria-hidden="true" />
      {/* Top Bar */}
      <header className="nova-overlay__top-bar">
        <div className="nova-overlay__top-bar-left">
          <span className="nova-overlay__brand">NOVA / <span className="nova-overlay__brand--now">NOW ASSIST</span></span>
          <span className="nova-overlay__subtitle">AI Agent Orchestrator</span>
        </div>
        <div className="nova-overlay__top-bar-right">
          <span className="nova-overlay__status-dot" />
          <span className="nova-overlay__status-label">ONLINE</span>
        </div>
        <button
          className="nova-overlay__close"
          aria-label="Close overlay"
          onClick={onClose}
          tabIndex={visible ? 0 : -1}
        >
          ×
        </button>
        <div className="nova-overlay__top-bar-shimmer" aria-hidden="true" />
      </header>
      {/* Main Content Area */}
      <main className="nova-overlay__main">
        <div className="nova-overlay__face-canvas-container">
          <canvas
            id="novaCanvas"
            ref={canvasRef}
            width={320}
            height={420}
            style={{ display: visible ? 'block' : 'none', margin: '0 auto', background: 'transparent' }}
          />
        </div>
        {/* Ambient Avatar Elements */}
        <div className="nova-avatar-ambient">
          <div
            className="nova-avatar-orbit-ring"
            style={{
              transform: `rotateX(72deg) rotate(${orbitAngle}deg)`
            }}
          >
            <div
              className="nova-avatar-orbit-dot"
              style={{ left: dotX, top: dotY }}
            />
          </div>
          <div
            className="nova-avatar-glow"
            style={{ opacity: glowPulse }}
          />
          <div
            id="voiceBars"
            className={`nova-avatar-voicebars${isSpeaking ? " speaking" : ""}`}
          >
            {voiceHeights.map((h, i) => (
              <div
                key={i}
                className="nova-avatar-voicebar"
                style={{ height: `${Math.round(32 * h)}px` }}
              />
            ))}
          </div>
          <div
            className="nova-avatar-status"
            style={{ color: statusColor }}
          >
            {statusText}
          </div>
        </div>
        {children}
      </main>
      {/* Bottom Bar */}
      <footer className="nova-overlay__bottom-bar">
        {/* Quick-action chips and input row will be added in a later prompt */}
      </footer>
    </div>
  );
}
