const THEMES = {
  konsert: {
    bg: 'linear-gradient(135deg, #2a0845 0%, #6441a5 48%, #ff5533 100%)',
    accent1: '#ff9a76',
    accent2: '#c084fc',
  },
  seminar: {
    bg: 'linear-gradient(135deg, #0f2027 0%, #203a43 50%, #2c5364 100%)',
    accent1: '#38bdf8',
    accent2: '#818cf8',
  },
  hackathon: {
    bg: 'linear-gradient(135deg, #0b0f19 0%, #1e1b4b 52%, #4338ca 100%)',
    accent1: '#34d399',
    accent2: '#a78bfa',
  },
  masterklass: {
    bg: 'linear-gradient(135deg, #422006 0%, #9a3412 52%, #f59e0b 100%)',
    accent1: '#fde68a',
    accent2: '#fb7185',
  },
  networking: {
    bg: 'linear-gradient(135deg, #064e3b 0%, #0f766e 54%, #14b8a6 100%)',
    accent1: '#a7f3d0',
    accent2: '#67e8f9',
  },
};

export default function EventArtwork({ theme = 'seminar', seed = 'event' }) {
  const palette = THEMES[theme] || THEMES.seminar;
  const shift = (seed.length * 13) % 40;

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        background: palette.bg,
        overflow: 'hidden',
      }}
      aria-hidden="true"
    >
      <svg
        width="100%"
        height="100%"
        viewBox="0 0 400 180"
        preserveAspectRatio="xMidYMid slice"
        style={{ display: 'block', opacity: 0.9 }}
      >
        <defs>
          <radialGradient id={`glow-${seed}`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor={palette.accent1} stopOpacity="0.45" />
            <stop offset="100%" stopColor={palette.accent1} stopOpacity="0" />
          </radialGradient>
        </defs>

        <circle cx={310 - shift} cy="45" r="95" fill={`url(#glow-${seed})`} />
        <circle cx={75 + shift} cy="135" r="70" fill={palette.accent2} fillOpacity="0.16" />

        {theme === 'konsert' && (
          <g stroke="rgba(255,255,255,0.22)" strokeWidth="2" fill="none">
            <path d="M0 110 Q 50 70, 100 110 T 200 110 T 300 110 T 400 110" />
            <path d="M0 128 Q 50 88, 100 128 T 200 128 T 300 128 T 400 128" strokeOpacity="0.55" />
            <circle cx="295" cy="64" r="24" stroke={palette.accent1} strokeOpacity="0.55" />
            <circle cx="295" cy="64" r="40" stroke="rgba(255,255,255,0.16)" strokeDasharray="4 6" />
          </g>
        )}

        {theme === 'hackathon' && (
          <g stroke="rgba(255,255,255,0.14)" strokeWidth="1" fill="none">
            <path d="M0 40 H400 M0 80 H400 M0 120 H400 M80 0 V180 M160 0 V180 M240 0 V180 M320 0 V180" />
            <rect x="235" y="42" width="110" height="62" rx="10" stroke={palette.accent1} strokeOpacity="0.6" strokeWidth="2" />
            <path d="M258 72 L272 60 M258 72 L272 84 M322 72 L308 60 M322 72 L308 84 M296 56 L284 88" stroke={palette.accent1} strokeWidth="2.5" strokeLinecap="round" />
          </g>
        )}

        {theme === 'seminar' && (
          <g fill="none" stroke="rgba(255,255,255,0.18)" strokeWidth="1.5">
            <circle cx="300" cy="82" r="56" />
            <circle cx="300" cy="82" r="34" stroke={palette.accent1} strokeOpacity="0.55" />
            <rect x="46" y="48" width="130" height="72" rx="12" strokeOpacity="0.2" />
            <line x1="66" y1="74" x2="150" y2="74" stroke={palette.accent1} strokeWidth="3" strokeLinecap="round" />
            <line x1="66" y1="92" x2="128" y2="92" strokeOpacity="0.4" strokeWidth="3" strokeLinecap="round" />
          </g>
        )}

        {theme === 'masterklass' && (
          <g fill="none" stroke="rgba(255,255,255,0.22)" strokeWidth="2">
            <polygon points="295,28 352,60 295,92 238,60" stroke={palette.accent1} strokeOpacity="0.65" />
            <polyline points="238,82 295,114 352,82" />
            <rect x="48" y="54" width="68" height="68" rx="16" strokeOpacity="0.3" transform="rotate(-12 82 88)" />
          </g>
        )}

        {theme === 'networking' && (
          <g stroke="rgba(255,255,255,0.24)" strokeWidth="1.8" fill="none">
            <line x1="240" y1="92" x2="310" y2="48" />
            <line x1="240" y1="92" x2="336" y2="112" />
            <line x1="310" y1="48" x2="336" y2="112" />
            <circle cx="240" cy="92" r="10" fill={palette.accent1} fillOpacity="0.35" />
            <circle cx="310" cy="48" r="8" fill="#fff" fillOpacity="0.35" />
            <circle cx="336" cy="112" r="12" fill={palette.accent2} fillOpacity="0.35" />
          </g>
        )}
      </svg>
    </div>
  );
}
