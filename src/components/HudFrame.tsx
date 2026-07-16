import { useEffect, useState } from 'react';
import './HudFrame.css';

const HudFrame = () => {
  const [time, setTime] = useState(new Date().toLocaleTimeString());

  useEffect(() => {
    const interval = setInterval(() => setTime(new Date().toLocaleTimeString()), 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="hud-overlay">
      {/* Corner decorations */}
      <div className="hud-corner hud-corner--tl"><div className="hud-corner__inner" /></div>
      <div className="hud-corner hud-corner--tr"><div className="hud-corner__inner" /></div>
      <div className="hud-corner hud-corner--bl"><div className="hud-corner__inner" /></div>
      <div className="hud-corner hud-corner--br"><div className="hud-corner__inner" /></div>

      {/* Scanline */}
      <div className="hud-scanline" />

      {/* Top HUD bar */}
      <div className="hud-topbar">
        <div className="hud-topbar__left">
          <span className="hud-dot hud-dot--active" />
          <span className="hud-label">NIMSARA&nbsp;OS</span>
          <span className="hud-label hud-label--dim">v2.0.7</span>
        </div>
        <div className="hud-topbar__center">
          <svg viewBox="0 0 220 42" width="220" height="42">
            <path d="M10,38 Q110,2 210,38" stroke="rgba(0,243,255,0.5)" strokeWidth="1" fill="none" />
            <path d="M35,32 Q110,8 185,32" stroke="rgba(0,243,255,0.25)" strokeWidth="1" fill="none" />
            <circle cx="110" cy="8" r="3" fill="var(--hud-cyan)" className="hud-pulse-dot" />
          </svg>
        </div>
        <div className="hud-topbar__right">
          <span className="hud-clock">{time}</span>
          <span className="hud-dot hud-dot--active" />
          <span className="hud-label hud-label--dim">ONLINE</span>
        </div>
      </div>

      {/* Bottom HUD bar */}
      <div className="hud-bottombar">
        <div className="hud-bottombar__stat">
          <span className="hud-label hud-label--dim">POWER</span>
          <div className="hud-bar"><div className="hud-bar__fill" style={{ width: '87%' }} /></div>
          <span className="hud-label">87%</span>
        </div>
        <div className="hud-bottombar__center">
          <svg viewBox="0 0 64 64" width="64" height="64" className="hud-ring-svg">
            <circle cx="32" cy="32" r="28" stroke="rgba(0,243,255,0.15)" strokeWidth="1" fill="none" />
            <path d="M32,4 A28,28 0 0,1 60,32" stroke="var(--hud-cyan)" strokeWidth="1.5" fill="none" className="hud-ring-outer" />
            <circle cx="32" cy="32" r="19" stroke="rgba(0,243,255,0.1)" strokeWidth="1" fill="none" />
            <path d="M32,13 A19,19 0 0,0 51,32" stroke="rgba(0,136,255,0.7)" strokeWidth="1.5" fill="none" className="hud-ring-inner" />
            <circle cx="32" cy="32" r="5" fill="var(--hud-cyan)" opacity="0.8" />
            <circle cx="32" cy="32" r="2.5" fill="#fff" />
          </svg>
        </div>
        <div className="hud-bottombar__stat">
          <span className="hud-label hud-label--dim">NETWORK</span>
          <div className="hud-bar"><div className="hud-bar__fill hud-bar__fill--gold" style={{ width: '62%' }} /></div>
          <span className="hud-label hud-label--gold">SECURE</span>
        </div>
      </div>

      {/* Left sidebar stats */}
      <div className="hud-sidebar hud-sidebar--left">
        {[{ label: 'CPU', val: '34%', w: '34%' }, { label: 'RAM', val: '61%', w: '61%' }, { label: 'GPU', val: '12%', w: '12%' }].map((item, i) => (
          <div key={i} className="hud-data-block">
            <span className="hud-label hud-label--dim">{item.label}</span>
            <div className="hud-mini-bar"><div className="hud-mini-bar__fill" style={{ width: item.w }} /></div>
            <span className="hud-label">{item.val}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default HudFrame;
