import React from 'react';

// Web Audio API Sound Synthesizer
let audioCtx = null;
function getAudioContext() {
  if (!audioCtx) {
    audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  }
  return audioCtx;
}

export const playSound = (type) => {
  try {
    const ctx = getAudioContext();
    if (ctx.state === 'suspended') {
      ctx.resume();
    }
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain);
    gain.connect(ctx.destination);

    const now = ctx.currentTime;

    switch (type) {
      case 'click':
        // Short wooden click/pop
        osc.type = 'sine';
        osc.frequency.setValueAtTime(900, now);
        osc.frequency.exponentialRampToValueAtTime(150, now + 0.08);
        gain.gain.setValueAtTime(0.18, now);
        gain.gain.linearRampToValueAtTime(0, now + 0.08);
        osc.start(now);
        osc.stop(now + 0.08);
        break;
      case 'success':
        // Arpeggio chime: C4 -> E4 -> G4 -> C5
        const successNotes = [261.63, 329.63, 392.00, 523.25];
        successNotes.forEach((freq, idx) => {
          const o = ctx.createOscillator();
          const g = ctx.createGain();
          o.connect(g);
          g.connect(ctx.destination);
          o.type = 'triangle';
          o.frequency.setValueAtTime(freq, now + idx * 0.1);
          g.gain.setValueAtTime(0, now + idx * 0.1);
          g.gain.linearRampToValueAtTime(0.2, now + idx * 0.1 + 0.03);
          g.gain.linearRampToValueAtTime(0, now + idx * 0.1 + 0.28);
          o.start(now + idx * 0.1);
          o.stop(now + idx * 0.1 + 0.3);
        });
        break;
      case 'error':
        // Disappointing low double buzz
        [110, 95].forEach((freq, idx) => {
          const o = ctx.createOscillator();
          const g = ctx.createGain();
          o.connect(g);
          g.connect(ctx.destination);
          o.type = 'sawtooth';
          o.frequency.setValueAtTime(freq, now + idx * 0.15);
          g.gain.setValueAtTime(0.15, now + idx * 0.15);
          g.gain.linearRampToValueAtTime(0, now + idx * 0.15 + 0.18);
          o.start(now + idx * 0.15);
          o.stop(now + idx * 0.15 + 0.2);
        });
        break;
      case 'baking':
        // Continuous sizzling sound using rapid frequency modulation
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(1200, now);
        // Add random pitch wiggles to sound like sizzling grease
        for (let i = 0; i < 8; i++) {
          osc.frequency.setValueAtTime(1000 + Math.random() * 1500, now + i * 0.06);
        }
        gain.gain.setValueAtTime(0.05, now);
        gain.gain.linearRampToValueAtTime(0, now + 0.45);
        osc.start(now);
        osc.stop(now + 0.45);
        break;
      case 'correct':
        // Sparkly correct chime (E6 -> G6)
        [659.25, 783.99].forEach((freq, idx) => {
          const o = ctx.createOscillator();
          const g = ctx.createGain();
          o.connect(g);
          g.connect(ctx.destination);
          o.type = 'sine';
          o.frequency.setValueAtTime(freq, now + idx * 0.08);
          g.gain.setValueAtTime(0.15, now + idx * 0.08);
          g.gain.linearRampToValueAtTime(0, now + idx * 0.08 + 0.2);
          o.start(now + idx * 0.08);
          o.stop(now + idx * 0.08 + 0.25);
        });
        break;
      case 'pop':
        // Smooth bubble pop
        osc.type = 'sine';
        osc.frequency.setValueAtTime(600, now);
        osc.frequency.exponentialRampToValueAtTime(1200, now + 0.05);
        gain.gain.setValueAtTime(0.12, now);
        gain.gain.linearRampToValueAtTime(0, now + 0.05);
        osc.start(now);
        osc.stop(now + 0.05);
        break;
      default:
        break;
    }
  } catch (err) {
    console.warn("Browser AudioContext not supported or blocked by user interaction.", err);
  }
};

export function ChefAlgoSprite({ expression = "happy", size = 90 }) {
  return (
    <svg viewBox="0 0 100 100" width={size} height={size} style={{ display: 'block' }}>
      {/* Slice Crust (Orange-brown) */}
      <path d="M 12 75 Q 50 85 88 75 C 92 68 86 56 86 56 L 50 15 L 14 56 C 14 56 8 68 12 75 Z" fill="#D3A26A" stroke="var(--border-color)" strokeWidth="3.5" strokeLinejoin="round" />
      {/* Golden Cheese body */}
      <path d="M 17 71 Q 50 78 83 71 L 50 21 Z" fill="#FFC72C" stroke="var(--border-color)" strokeWidth="2.5" strokeLinejoin="round" />
      
      {/* Red Pepperoni spots */}
      <circle cx="30" cy="60" r="6" fill="#D50000" stroke="var(--border-color)" strokeWidth="1.5" />
      <circle cx="70" cy="60" r="5" fill="#D50000" stroke="var(--border-color)" strokeWidth="1.5" />
      <circle cx="50" cy="42" r="7" fill="#D50000" stroke="var(--border-color)" strokeWidth="1.5" />

      {/* Chef Hat */}
      <g transform="translate(36, -5)">
        <path d="M 4 20 C -2 15 2 5 12 8 C 16 0 26 0 30 8 C 40 5 44 15 38 20 Z" fill="#FFFFFF" stroke="var(--border-color)" strokeWidth="3.5" strokeLinejoin="round" />
        <rect x="7" y="18" width="28" height="6" rx="2" fill="#FFFFFF" stroke="var(--border-color)" strokeWidth="3" />
        {/* Red chef stripe */}
        <rect x="9" y="19.5" width="24" height="2" fill="#FF5A5F" />
      </g>

      {/* Dynamic Face Expression */}
      {expression === 'happy' && (
        <g>
          {/* Smiling curved eyes */}
          <path d="M 36 50 Q 40 45 44 50" fill="none" stroke="var(--border-color)" strokeWidth="3" strokeLinecap="round" />
          <path d="M 56 50 Q 60 45 64 50" fill="none" stroke="var(--border-color)" strokeWidth="3" strokeLinecap="round" />
          {/* Pink rosy cheeks */}
          <ellipse cx="32" cy="56" rx="4" ry="2.5" fill="#FF8A8A" />
          <ellipse cx="68" cy="56" rx="4" ry="2.5" fill="#FF8A8A" />
          {/* Big happy mouth */}
          <path d="M 44 56 Q 50 66 56 56 Z" fill="#D50000" stroke="var(--border-color)" strokeWidth="2.5" strokeLinejoin="round" />
        </g>
      )}

      {expression === 'thinking' && (
        <g>
          {/* Curious open eyes looking up */}
          <circle cx="40" cy="51" r="4" fill="var(--border-color)" />
          <circle cx="39" cy="49" r="1.5" fill="#FFFFFF" />
          <circle cx="60" cy="51" r="4" fill="var(--border-color)" />
          <circle cx="59" cy="49" r="1.5" fill="#FFFFFF" />
          {/* One raised eyebrow */}
          <path d="M 35 44 Q 40 41 45 44" fill="none" stroke="var(--border-color)" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M 55 45 Q 60 45 65 45" fill="none" stroke="var(--border-color)" strokeWidth="2.5" strokeLinecap="round" />
          {/* Little O mouth */}
          <circle cx="50" cy="60" r="3.5" fill="none" stroke="var(--border-color)" strokeWidth="3" />
        </g>
      )}

      {expression === 'excited' && (
        <g>
          {/* Star eyes! */}
          <path d="M 40 43 L 42 47 L 46 47 L 43 50 L 44 54 L 40 51 L 36 54 L 37 50 L 34 47 L 38 47 Z" fill="#FFB300" stroke="var(--border-color)" strokeWidth="1" />
          <path d="M 60 43 L 62 47 L 66 47 L 63 50 L 64 54 L 60 51 L 56 54 L 57 50 L 54 47 L 58 47 Z" fill="#FFB300" stroke="var(--border-color)" strokeWidth="1" />
          {/* Wide open mouth */}
          <path d="M 40 54 Q 50 70 60 54 Z" fill="#D50000" stroke="var(--border-color)" strokeWidth="2.5" strokeLinejoin="round" />
          {/* Pink rosy cheeks */}
          <ellipse cx="32" cy="58" rx="4" ry="2.5" fill="#FF8A8A" />
          <ellipse cx="68" cy="58" rx="4" ry="2.5" fill="#FF8A8A" />
        </g>
      )}

      {expression === 'sad' && (
        <g>
          {/* Sad/crying diagonal eyes */}
          <path d="M 36 46 L 44 52" stroke="var(--border-color)" strokeWidth="3" strokeLinecap="round" />
          <path d="M 64 46 L 56 52" stroke="var(--border-color)" strokeWidth="3" strokeLinecap="round" />
          {/* Sweat drop / tear */}
          <path d="M 33 55 C 33 58 31 60 30 60 C 29 60 27 58 27 55 C 27 52 30 48 30 48 C 30 48 33 52 33 55 Z" fill="#29B6F6" />
          {/* Curved down mouth */}
          <path d="M 45 61 Q 50 55 55 61" fill="none" stroke="var(--border-color)" strokeWidth="3" strokeLinecap="round" />
        </g>
      )}
    </svg>
  );
}

export function PizzaChefMascot({ text, expression = "happy", size = 90 }) {
  return (
    <div className="chef-container">
      <div className={`chef-sprite-box ${expression === 'excited' ? 'excited' : ''}`}>
        <ChefAlgoSprite expression={expression} size={size} />
      </div>
      <div className="chef-bubble">
        <p>{text}</p>
      </div>
    </div>
  );
}
