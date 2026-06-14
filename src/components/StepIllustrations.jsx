import React from 'react';

export default function StepIllustration({ name, className = "", width = "100%", height = "100%" }) {
  const baseSvgProps = {
    viewBox: "0 0 200 200",
    width,
    height,
    className,
    style: { display: 'block', maxWidth: '100%', maxHeight: '100%' }
  };

  switch (name) {
    case 'apron':
      return (
        <svg {...baseSvgProps}>
          {/* Background circles */}
          <circle cx="100" cy="100" r="80" fill="var(--color-pink-light)" />
          {/* Apron Straps */}
          <path d="M 65 30 Q 100 10 135 30" fill="none" stroke="var(--border-color)" strokeWidth="4" strokeLinecap="round" />
          <path d="M 45 90 Q 20 120 10 120" fill="none" stroke="var(--border-color)" strokeWidth="4" strokeLinecap="round" />
          <path d="M 155 90 Q 180 120 190 120" fill="none" stroke="var(--border-color)" strokeWidth="4" strokeLinecap="round" />
          {/* Apron body */}
          <path d="M 65 60 L 135 60 L 145 90 L 140 150 L 60 150 L 55 90 Z" fill="var(--color-pink)" stroke="var(--border-color)" strokeWidth="4" strokeLinejoin="round" className="swinger" />
          {/* Apron pocket & detail */}
          <path d="M 75 100 H 125 V 130 Q 100 145 75 130 Z" fill="#FF8E9E" stroke="var(--border-color)" strokeWidth="3" />
          {/* Heart on pocket */}
          <path d="M 100 110 C 95 105 87 105 87 113 C 87 121 100 127 100 127 C 100 127 113 121 113 113 C 113 105 105 105 100 110 Z" fill="#FF4D4D" />
          {/* Neck ties */}
          <circle cx="65" cy="60" r="3" fill="var(--border-color)" />
          <circle cx="135" cy="60" r="3" fill="var(--border-color)" />
        </svg>
      );

    case 'wash_hands':
      return (
        <svg {...baseSvgProps}>
          <circle cx="100" cy="100" r="80" fill="var(--color-teal-light)" />
          {/* Faucet */}
          <path d="M 130 20 H 100 Q 85 20 85 35 V 50" fill="none" stroke="var(--border-color)" strokeWidth="6" strokeLinecap="round" />
          <path d="M 80 50 H 90" fill="none" stroke="var(--border-color)" strokeWidth="4" />
          {/* Water Streams */}
          <line x1="85" y1="55" x2="85" y2="105" stroke="var(--color-blue)" strokeWidth="4" strokeLinecap="round" strokeDasharray="5,5" className="water-drop" />
          <line x1="81" y1="58" x2="81" y2="95" stroke="var(--color-blue)" strokeWidth="2" strokeLinecap="round" className="water-drop" style={{ animationDelay: '0.2s' }} />
          <line x1="89" y1="60" x2="89" y2="100" stroke="var(--color-blue)" strokeWidth="2" strokeLinecap="round" className="water-drop" style={{ animationDelay: '0.4s' }} />
          {/* Left Hand */}
          <g transform="translate(0, 5)">
            <path d="M 40 130 Q 75 110 90 125 Q 100 115 105 125 Q 110 135 100 145 C 90 155 45 165 40 130 Z" fill="#FFE5D9" stroke="var(--border-color)" strokeWidth="4" strokeLinejoin="round" />
            <path d="M 75 110 Q 95 100 105 110 Q 110 118 100 125" fill="none" stroke="var(--border-color)" strokeWidth="4" />
          </g>
          {/* Right Hand */}
          <g transform="scale(-1, 1) translate(-200, 15)">
            <path d="M 40 130 Q 75 110 90 125 Q 100 115 105 125 Q 110 135 100 145 C 90 155 45 165 40 130 Z" fill="#FFE5D9" stroke="var(--border-color)" strokeWidth="4" strokeLinejoin="round" />
            <path d="M 75 110 Q 95 100 105 110 Q 110 118 100 125" fill="none" stroke="var(--border-color)" strokeWidth="4" />
          </g>
          {/* Soap Bubbles */}
          <circle cx="65" cy="95" r="8" fill="#FFFFFF" stroke="var(--border-color)" strokeWidth="2" className="bubble" style={{ '--x-shift': '-15px' }} />
          <circle cx="120" cy="115" r="12" fill="#FFFFFF" stroke="var(--border-color)" strokeWidth="2" className="bubble" style={{ '--x-shift': '10px', animationDelay: '0.5s' }} />
          <circle cx="85" cy="130" r="6" fill="#FFFFFF" stroke="var(--border-color)" strokeWidth="2" className="bubble" style={{ '--x-shift': '5px', animationDelay: '1.2s' }} />
          <circle cx="105" cy="90" r="10" fill="#FFFFFF" stroke="var(--border-color)" strokeWidth="2" className="bubble" style={{ '--x-shift': '25px', animationDelay: '0.8s' }} />
        </svg>
      );

    case 'make_dough':
      return (
        <svg {...baseSvgProps}>
          <circle cx="100" cy="100" r="80" fill="var(--color-gold-light)" />
          {/* Wooden Pastry Board */}
          <path d="M 30 140 L 170 140 L 160 165 L 40 165 Z" fill="#DDBB99" stroke="var(--border-color)" strokeWidth="4" strokeLinejoin="round" />
          {/* Dough ball being kneaded */}
          <path d="M 70 140 C 60 100 140 100 130 140 Z" fill="#F4E3C1" stroke="var(--border-color)" strokeWidth="4" strokeLinejoin="round" />
          {/* Hands kneading */}
          <path d="M 60 90 Q 75 115 80 130" fill="none" stroke="var(--border-color)" strokeWidth="4" strokeLinecap="round" />
          <path d="M 45 95 Q 60 115 65 128" fill="none" stroke="var(--border-color)" strokeWidth="4" strokeLinecap="round" />
          <path d="M 50 75 Q 70 95 72 120" fill="none" stroke="var(--border-color)" strokeWidth="4" strokeLinecap="round" />
          
          <path d="M 140 90 Q 125 115 120 130" fill="none" stroke="var(--border-color)" strokeWidth="4" strokeLinecap="round" />
          <path d="M 155 95 Q 140 115 135 128" fill="none" stroke="var(--border-color)" strokeWidth="4" strokeLinecap="round" />
          <path d="M 150 75 Q 130 95 128 120" fill="none" stroke="var(--border-color)" strokeWidth="4" strokeLinecap="round" />
          
          {/* Flour puffs */}
          <path d="M 35 125 C 32 120 45 115 45 125 Z" fill="#FFFFFF" />
          <path d="M 165 130 C 160 120 150 125 155 135 Z" fill="#FFFFFF" />
        </svg>
      );

    case 'roll_dough':
      return (
        <svg {...baseSvgProps}>
          <circle cx="100" cy="100" r="80" fill="var(--color-blue-light)" />
          {/* Rolled out flat dough */}
          <ellipse cx="100" cy="120" rx="70" ry="30" fill="#F4E3C1" stroke="var(--border-color)" strokeWidth="4" />
          <ellipse cx="100" cy="120" rx="60" ry="24" fill="#EAD5AC" />
          
          {/* Rolling Pin */}
          <g transform="translate(0, -10)">
            {/* Left handle */}
            <rect x="15" y="105" width="20" height="10" rx="4" fill="#C19A6B" stroke="var(--border-color)" strokeWidth="3" />
            {/* Right handle */}
            <rect x="165" y="105" width="20" height="10" rx="4" fill="#C19A6B" stroke="var(--border-color)" strokeWidth="3" />
            {/* Main pin roller */}
            <rect x="35" y="95" width="130" height="30" rx="6" fill="#DDBB99" stroke="var(--border-color)" strokeWidth="4" />
            {/* Wood lines */}
            <line x1="50" y1="105" x2="80" y2="105" stroke="#C19A6B" strokeWidth="2" strokeLinecap="round" />
            <line x1="120" y1="115" x2="150" y2="115" stroke="#C19A6B" strokeWidth="2" strokeLinecap="round" />
          </g>
        </svg>
      );

    case 'sauce':
      return (
        <svg {...baseSvgProps}>
          <circle cx="100" cy="100" r="80" fill="var(--color-pink-light)" />
          {/* Pizza crust */}
          <ellipse cx="100" cy="115" rx="70" ry="40" fill="#F4E3C1" stroke="var(--border-color)" strokeWidth="4" />
          {/* Tomato sauce spread */}
          <ellipse cx="100" cy="115" rx="60" ry="32" fill="var(--color-red)" stroke="var(--border-color)" strokeWidth="3" />
          {/* Sauce swirls */}
          <path d="M 70 115 Q 100 95 130 115 Q 100 135 70 115" fill="none" stroke="#D32F2F" strokeWidth="3" strokeLinecap="round" />
          <path d="M 85 115 Q 100 105 115 115" fill="none" stroke="#D32F2F" strokeWidth="3" />
          
          {/* Wooden Spoon spreading */}
          <g transform="translate(10, -5)">
            <path d="M 140 40 L 105 85" stroke="#C19A6B" strokeWidth="8" strokeLinecap="round" />
            <path d="M 140 40 L 105 85" stroke="var(--border-color)" strokeWidth="12" strokeLinecap="round" style={{ zIndex: -1 }} />
            <ellipse cx="98" cy="92" rx="16" ry="12" transform="rotate(-30, 98, 92)" fill="#DDBB99" stroke="var(--border-color)" strokeWidth="3" />
            {/* Sauce splat on spoon */}
            <circle cx="95" cy="94" r="6" fill="var(--color-red)" />
          </g>
        </svg>
      );

    case 'toppings':
      return (
        <svg {...baseSvgProps}>
          <circle cx="100" cy="100" r="80" fill="var(--color-gold-light)" />
          {/* Base */}
          <ellipse cx="100" cy="115" rx="70" ry="40" fill="#F4E3C1" stroke="var(--border-color)" strokeWidth="4" />
          <ellipse cx="100" cy="115" rx="62" ry="33" fill="var(--color-red)" stroke="var(--border-color)" strokeWidth="2" />
          
          {/* Pepperoni slices */}
          <circle cx="70" cy="105" r="10" fill="#B71C1C" stroke="var(--border-color)" strokeWidth="2.5" />
          <circle cx="72" cy="107" r="3" fill="#D32F2F" />
          
          <circle cx="130" cy="110" r="10" fill="#B71C1C" stroke="var(--border-color)" strokeWidth="2.5" />
          <circle cx="128" cy="112" r="3" fill="#D32F2F" />
          
          <circle cx="100" cy="130" r="10" fill="#B71C1C" stroke="var(--border-color)" strokeWidth="2.5" />
          <circle cx="102" cy="128" r="3" fill="#D32F2F" />

          {/* Mushroom slices */}
          <path d="M 90 95 C 90 90 110 90 110 95 C 110 100 90 100 90 95 Z" fill="#E2E4E9" stroke="var(--border-color)" strokeWidth="2" />
          <rect x="97" y="97" width="5" height="8" rx="2" fill="#E2E4E9" stroke="var(--border-color)" strokeWidth="2" />

          <path d="M 60 125 C 60 120 75 120 75 125 Q 75 130 60 130 Z" fill="#E2E4E9" stroke="var(--border-color)" strokeWidth="2" transform="rotate(25, 67, 125)" />
          <rect x="65" y="127" width="4" height="6" rx="2" fill="#E2E4E9" stroke="var(--border-color)" strokeWidth="2" transform="rotate(25, 67, 125)" />

          {/* Green Peppers */}
          <path d="M 115 125 Q 125 135 135 123" fill="none" stroke="#2E7D32" strokeWidth="4.5" strokeLinecap="round" />
          <path d="M 80 110 Q 85 120 95 112" fill="none" stroke="#2E7D32" strokeWidth="4.5" strokeLinecap="round" />
          <path d="M 110 100 Q 120 95 125 105" fill="none" stroke="#2E7D32" strokeWidth="4.5" strokeLinecap="round" />
        </svg>
      );

    case 'cheese':
      return (
        <svg {...baseSvgProps}>
          <circle cx="100" cy="100" r="80" fill="var(--color-purple-light)" />
          {/* Pizza base with toppings */}
          <ellipse cx="100" cy="125" rx="65" ry="35" fill="#F4E3C1" stroke="var(--border-color)" strokeWidth="4" />
          <ellipse cx="100" cy="125" rx="58" ry="29" fill="var(--color-red)" />
          
          {/* Cheese sprinkles (yellow lines/blocks) */}
          <ellipse cx="100" cy="125" rx="54" ry="25" fill="#FFE082" stroke="var(--border-color)" strokeWidth="2" strokeDasharray="6,4" />
          <line x1="65" y1="120" x2="75" y2="125" stroke="#FFD54F" strokeWidth="3" strokeLinecap="round" />
          <line x1="120" y1="115" x2="130" y2="122" stroke="#FFD54F" strokeWidth="3" strokeLinecap="round" />
          <line x1="90" y1="130" x2="105" y2="132" stroke="#FFD54F" strokeWidth="3" strokeLinecap="round" />
          <line x1="95" y1="115" x2="110" y2="118" stroke="#FFD54F" strokeWidth="3" strokeLinecap="round" />
          
          {/* Cheese Grater & Block */}
          <g transform="translate(0, -15)">
            {/* Cheese block */}
            <path d="M 40 40 L 80 20 L 90 50 L 50 70 Z" fill="#FFCA28" stroke="var(--border-color)" strokeWidth="3" strokeLinejoin="round" />
            <circle cx="55" cy="45" r="4" fill="#FFB300" />
            <circle cx="75" cy="35" r="5" fill="#FFB300" />
            <circle cx="68" cy="55" r="3" fill="#FFB300" />
            
            {/* Grater */}
            <path d="M 110 30 L 150 45 L 140 90 L 100 75 Z" fill="#CFD8DC" stroke="var(--border-color)" strokeWidth="3" strokeLinejoin="round" />
            {/* Grater Holes */}
            <circle cx="115" cy="48" r="1.5" fill="var(--border-color)" />
            <circle cx="125" cy="52" r="1.5" fill="var(--border-color)" />
            <circle cx="135" cy="56" r="1.5" fill="var(--border-color)" />
            <circle cx="120" cy="62" r="1.5" fill="var(--border-color)" />
            <circle cx="130" cy="66" r="1.5" fill="var(--border-color)" />
            {/* Grater Handle */}
            <path d="M 125 15 L 135 25" fill="none" stroke="var(--border-color)" strokeWidth="6" strokeLinecap="round" />
          </g>
        </svg>
      );

    case 'bake':
      return (
        <svg {...baseSvgProps}>
          <circle cx="100" cy="100" r="80" fill="var(--color-red-light)" />
          {/* Cute Oven */}
          <rect x="40" y="45" width="120" height="110" rx="16" fill="#546E7A" stroke="var(--border-color)" strokeWidth="4" />
          {/* Controls top */}
          <rect x="50" y="55" width="100" height="20" rx="6" fill="#37474F" stroke="var(--border-color)" strokeWidth="3" />
          <circle cx="60" cy="65" r="4" fill="#E2E4E9" />
          <circle cx="75" cy="65" r="4" fill="#E2E4E9" />
          <circle cx="90" cy="65" r="4" fill="#E2E4E9" />
          {/* Oven screen/light indicator */}
          <rect x="125" y="60" width="18" height="10" fill="#FF5252" rx="2" />
          
          {/* Oven window */}
          <rect x="52" y="85" width="96" height="58" rx="8" fill="#FF8F00" stroke="var(--border-color)" strokeWidth="3" />
          {/* Pizza baking inside */}
          <ellipse cx="100" cy="120" rx="35" ry="12" fill="#FFA000" stroke="var(--border-color)" strokeWidth="2" />
          <ellipse cx="100" cy="120" rx="30" ry="9" fill="#D84315" />
          
          {/* Oven Glass Shine lines */}
          <line x1="60" y1="95" x2="80" y2="135" stroke="#FFB74D" strokeWidth="3" strokeLinecap="round" opacity="0.6" />
          <line x1="70" y1="92" x2="85" y2="122" stroke="#FFB74D" strokeWidth="3" strokeLinecap="round" opacity="0.6" />
          
          {/* Steam / Heat Waves */}
          <path d="M 80 35 Q 85 25 80 15" fill="none" stroke="var(--border-color)" strokeWidth="2.5" strokeLinecap="round" className="oven-steam" />
          <path d="M 100 32 Q 105 22 100 12" fill="none" stroke="var(--border-color)" strokeWidth="2.5" strokeLinecap="round" className="oven-steam" style={{ animationDelay: '0.4s' }} />
          <path d="M 120 35 Q 125 25 120 15" fill="none" stroke="var(--border-color)" strokeWidth="2.5" strokeLinecap="round" className="oven-steam" style={{ animationDelay: '0.8s' }} />
        </svg>
      );

    case 'eat':
      return (
        <svg {...baseSvgProps}>
          <circle cx="100" cy="100" r="80" fill="var(--color-pink-light)" />
          {/* Platter plate */}
          <ellipse cx="100" cy="140" rx="75" ry="30" fill="#ECEFF1" stroke="var(--border-color)" strokeWidth="4" />
          {/* Full pizza on plate cut into slices */}
          <ellipse cx="100" cy="138" rx="65" ry="24" fill="#FFA000" stroke="var(--border-color)" strokeWidth="3" />
          {/* Pizza slices lines */}
          <line x1="100" y1="114" x2="100" y2="162" stroke="var(--border-color)" strokeWidth="2" />
          <line x1="35" y1="138" x2="165" y2="138" stroke="var(--border-color)" strokeWidth="2" />
          
          {/* Lifted slice with stretching cheese */}
          <g transform="translate(0, -18)">
            {/* Cheese stretch lines */}
            <path d="M 80 110 Q 90 125 90 140" fill="none" stroke="#FFD54F" strokeWidth="4" />
            <path d="M 120 110 Q 110 125 110 140" fill="none" stroke="#FFD54F" strokeWidth="4" />
            <path d="M 100 105 Q 100 125 102 140" fill="none" stroke="#FFD54F" strokeWidth="6" />
            
            {/* Slice triangle */}
            <path d="M 100 60 L 70 110 L 130 110 Z" fill="#FFE082" stroke="var(--border-color)" strokeWidth="4" strokeLinejoin="round" />
            {/* Slice crust back */}
            <path d="M 70 110 Q 100 120 130 110" fill="none" stroke="#FFA000" strokeWidth="8" strokeLinecap="round" />
            <path d="M 70 110 Q 100 120 130 110" fill="none" stroke="var(--border-color)" strokeWidth="12" strokeLinecap="round" style={{ zIndex: -1 }} />
            
            {/* Sauce layer & Pepperoni */}
            <path d="M 100 70 L 78 105 L 122 105 Z" fill="var(--color-red)" />
            <circle cx="100" cy="95" r="5" fill="#B71C1C" />
            <circle cx="88" cy="100" r="4" fill="#B71C1C" />
            <circle cx="112" cy="100" r="4" fill="#B71C1C" />
            
            {/* Happy Face Eating Pizza (kid hand/face snippet optional, keeping slice prominent) */}
            {/* Bites eaten */}
            <path d="M 93 57 C 95 62 105 62 107 57 Z" fill="var(--color-pink-light)" />
          </g>
        </svg>
      );

    /* --- FAILURE / DISASTER SCENARIOS --- */
    case 'germs_pizza':
      return (
        <svg {...baseSvgProps}>
          <circle cx="100" cy="100" r="80" fill="#E8F5E9" />
          {/* Pizza crust */}
          <ellipse cx="100" cy="115" rx="70" ry="40" fill="#F4E3C1" stroke="var(--border-color)" strokeWidth="4" />
          
          {/* Germ Monsters */}
          <g transform="translate(10, 0)">
            {/* Monster 1 (Teal/Green) */}
            <circle cx="60" cy="90" r="16" fill="#4CAF50" stroke="var(--border-color)" strokeWidth="3" />
            {/* Eyes */}
            <circle cx="55" cy="85" r="4" fill="#FFFFFF" stroke="var(--border-color)" strokeWidth="2" />
            <circle cx="55" cy="85" r="1.5" fill="#000000" />
            <circle cx="65" cy="85" r="4" fill="#FFFFFF" stroke="var(--border-color)" strokeWidth="2" />
            <circle cx="65" cy="85" r="1.5" fill="#000000" />
            {/* Spikes */}
            <path d="M 60 74 L 60 68" stroke="var(--border-color)" strokeWidth="3" strokeLinecap="round" />
            <path d="M 44 90 L 38 90" stroke="var(--border-color)" strokeWidth="3" strokeLinecap="round" />
            <path d="M 76 90 L 82 90" stroke="var(--border-color)" strokeWidth="3" strokeLinecap="round" />
            {/* Angry Brow */}
            <path d="M 52 80 L 68 80" stroke="var(--border-color)" strokeWidth="2" />
            {/* Mouth */}
            <path d="M 54 98 Q 60 104 66 98" fill="none" stroke="var(--border-color)" strokeWidth="2" strokeLinecap="round" />
          </g>

          <g transform="translate(-10, 20)">
            {/* Monster 2 (Purple) */}
            <rect x="110" y="80" width="26" height="26" rx="8" fill="#9C27B0" stroke="var(--border-color)" strokeWidth="3" />
            {/* Unieye */}
            <circle cx="123" cy="90" r="6" fill="#FFFFFF" stroke="var(--border-color)" strokeWidth="2" />
            <circle cx="123" cy="90" r="2.5" fill="#FF0000" />
            {/* Antennas */}
            <path d="M 123 80 L 123 70" stroke="var(--border-color)" strokeWidth="2" />
            <circle cx="123" cy="70" r="3" fill="#9C27B0" stroke="var(--border-color)" strokeWidth="1.5" />
            {/* Sad Mouth */}
            <path d="M 118 100 Q 123 96 128 100" fill="none" stroke="var(--border-color)" strokeWidth="2" strokeLinecap="round" />
          </g>
          
          {/* Bubbles / Germ spores */}
          <circle cx="50" cy="130" r="5" fill="#81C784" />
          <circle cx="140" cy="125" r="6" fill="#BA68C8" />
          <circle cx="95" cy="100" r="4" fill="#81C784" />
        </svg>
      );

    case 'messy_shirt':
      return (
        <svg {...baseSvgProps}>
          <circle cx="100" cy="100" r="80" fill="var(--color-red-light)" />
          {/* T-Shirt */}
          <path d="M 60 50 L 80 35 L 100 45 L 120 35 L 140 50 L 130 75 L 120 70 L 120 160 L 80 160 L 80 70 L 70 75 Z" fill="#FFFFFF" stroke="var(--border-color)" strokeWidth="4" strokeLinejoin="round" />
          {/* Collar detail */}
          <path d="M 80 35 Q 100 55 120 35" fill="none" stroke="var(--border-color)" strokeWidth="4" />
          
          {/* Red Sauce Splats! */}
          <path d="M 90 80 C 85 75 75 85 82 92 C 85 95 98 90 90 80 Z" fill="var(--color-red)" stroke="var(--border-color)" strokeWidth="2" />
          <path d="M 115 110 C 105 105 100 120 112 125 C 120 128 125 115 115 110 Z" fill="var(--color-red)" stroke="var(--border-color)" strokeWidth="2" />
          <circle cx="85" cy="118" r="4" fill="var(--color-red)" />
          <circle cx="108" cy="85" r="3" fill="var(--color-red)" />
          <circle cx="100" cy="135" r="6" fill="var(--color-red)" />
        </svg>
      );

    case 'bread_ball':
      return (
        <svg {...baseSvgProps}>
          <circle cx="100" cy="100" r="80" fill="#EFEBE9" />
          {/* Wooden board */}
          <path d="M 30 140 H 170" stroke="var(--border-color)" strokeWidth="6" strokeLinecap="round" />
          {/* Hard Bread Ball (Round baked loaf) */}
          <circle cx="100" cy="100" r="45" fill="#8D6E63" stroke="var(--border-color)" strokeWidth="4" />
          {/* Texture cracks */}
          <path d="M 80 85 Q 100 100 120 85" fill="none" stroke="#4E342E" strokeWidth="3" strokeLinecap="round" />
          <path d="M 70 110 Q 100 115 130 100" fill="none" stroke="#4E342E" strokeWidth="3" strokeLinecap="round" />
          {/* Band of steam showing heat but rock hardness */}
          <path d="M 90 50 L 85 40" stroke="var(--border-color)" strokeWidth="2" strokeLinecap="round" />
          <path d="M 110 50 L 115 40" stroke="var(--border-color)" strokeWidth="2" strokeLinecap="round" />
          {/* Sad face on loaf */}
          <circle cx="88" cy="95" r="3" fill="#4E342E" />
          <circle cx="112" cy="95" r="3" fill="#4E342E" />
          <path d="M 94 106 Q 100 100 106 106" fill="none" stroke="#4E342E" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );

    case 'raw_dough':
      return (
        <svg {...baseSvgProps}>
          <circle cx="100" cy="100" r="80" fill="#ECEFF1" />
          {/* Cold / Blue ice background detail */}
          <circle cx="70" cy="60" r="4" fill="#B0BEC5" />
          <circle cx="130" cy="65" r="6" fill="#B0BEC5" />
          
          {/* Raw Dough Ball */}
          <path d="M 55 120 Q 100 70 145 120 Q 145 145 100 145 Q 55 145 55 120 Z" fill="#E8E0D5" stroke="var(--border-color)" strokeWidth="4" />
          
          {/* Sad cold face */}
          <circle cx="85" cy="115" r="4" fill="var(--border-color)" />
          <circle cx="115" cy="115" r="4" fill="var(--border-color)" />
          {/* Shivering teeth lines */}
          <path d="M 92 130 H 108" stroke="var(--border-color)" strokeWidth="3" />
          <path d="M 94 127 V 133" stroke="var(--border-color)" strokeWidth="2" />
          <path d="M 100 127 V 133" stroke="var(--border-color)" strokeWidth="2" />
          <path d="M 106 127 V 133" stroke="var(--border-color)" strokeWidth="2" />
          
          {/* Shivering lines around */}
          <path d="M 45 110 Q 40 120 45 130" fill="none" stroke="#90A4AE" strokeWidth="2" />
          <path d="M 155 110 Q 160 120 155 130" fill="none" stroke="#90A4AE" strokeWidth="2" />
        </svg>
      );

    case 'empty_air':
      return (
        <svg {...baseSvgProps}>
          <circle cx="100" cy="100" r="80" fill="var(--color-blue-light)" />
          {/* Table */}
          <path d="M 30 130 H 170" stroke="var(--border-color)" strokeWidth="4" />
          {/* Rolling Pin rolling nothing */}
          <g transform="translate(0, 5)">
            <rect x="15" y="95" width="20" height="10" rx="4" fill="#C19A6B" stroke="var(--border-color)" strokeWidth="3" />
            <rect x="165" y="95" width="20" height="10" rx="4" fill="#C19A6B" stroke="var(--border-color)" strokeWidth="3" />
            <rect x="35" y="85" width="130" height="30" rx="6" fill="#DDBB99" stroke="var(--border-color)" strokeWidth="4" />
          </g>
          {/* Confusion lines */}
          <path d="M 75 50 Q 80 40 70 30" fill="none" stroke="var(--border-color)" strokeWidth="3" strokeLinecap="round" />
          <path d="M 100 45 Q 105 32 95 22" fill="none" stroke="var(--border-color)" strokeWidth="3" strokeLinecap="round" />
          <path d="M 125 50 Q 120 40 130 30" fill="none" stroke="var(--border-color)" strokeWidth="3" strokeLinecap="round" />
          <circle cx="70" cy="20" r="2" fill="var(--border-color)" />
          <circle cx="95" cy="12" r="2" fill="var(--border-color)" />
          <circle cx="130" cy="20" r="2" fill="var(--border-color)" />
        </svg>
      );

    case 'plain_bread':
      return (
        <svg {...baseSvgProps}>
          <circle cx="100" cy="100" r="80" fill="var(--color-gold-light)" />
          {/* Dry baked bread crust base with no toppings */}
          <ellipse cx="100" cy="110" rx="70" ry="38" fill="#D84315" stroke="var(--border-color)" strokeWidth="4" />
          <ellipse cx="100" cy="110" rx="60" ry="30" fill="#E65100" />
          <ellipse cx="100" cy="110" rx="48" ry="22" fill="#F57C00" />
          
          {/* Steam */}
          <path d="M 90 50 Q 95 40 90 30" fill="none" stroke="var(--border-color)" strokeWidth="2" strokeLinecap="round" className="oven-steam" />
          <path d="M 110 52 Q 115 42 110 32" fill="none" stroke="var(--border-color)" strokeWidth="2" strokeLinecap="round" className="oven-steam" style={{ animationDelay: '0.5s' }} />
        </svg>
      );

    case 'dry_sauce':
      return (
        <svg {...baseSvgProps}>
          <circle cx="100" cy="100" r="80" fill="var(--color-red-light)" />
          {/* Baked crust */}
          <ellipse cx="100" cy="115" rx="70" ry="40" fill="#8D6E63" stroke="var(--border-color)" strokeWidth="4" />
          {/* Burnt sauce */}
          <ellipse cx="100" cy="115" rx="60" ry="32" fill="#5D4037" stroke="var(--border-color)" strokeWidth="2" />
          {/* Texture crack lines */}
          <path d="M 80 115 Q 100 100 120 120" fill="none" stroke="#3E2723" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M 70 122 Q 100 128 130 112" fill="none" stroke="#3E2723" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      );

    default:
      return (
        <svg {...baseSvgProps}>
          <circle cx="100" cy="100" r="80" fill="#E2E4E9" stroke="var(--border-color)" strokeWidth="4" />
          <line x1="60" y1="60" x2="140" y2="140" stroke="var(--border-color)" strokeWidth="8" strokeLinecap="round" />
          <line x1="140" y1="60" x2="60" y2="140" stroke="var(--border-color)" strokeWidth="8" strokeLinecap="round" />
        </svg>
      );
  }
}
