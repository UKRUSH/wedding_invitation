type FloralCornerProps = {
  className?: string;
};

export default function FloralCorner({ className = "" }: FloralCornerProps) {
  return (
    <svg
      viewBox="0 0 200 200"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M10 10 C 60 10, 40 60, 90 55 C 130 51, 120 15, 160 25"
        stroke="url(#fc-gold)"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path
        d="M10 10 C 10 60, 60 40, 55 90 C 51 130, 15 120, 25 160"
        stroke="url(#fc-gold)"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path
        d="M10 10 C 45 30, 30 45, 10 10 Z"
        fill="url(#fc-gold)"
        opacity="0.25"
      />
      {[
        { cx: 90, cy: 55, r: 6 },
        { cx: 55, cy: 90, r: 6 },
        { cx: 35, cy: 35, r: 4 },
      ].map((c, i) => (
        <g key={i}>
          <circle cx={c.cx} cy={c.cy} r={c.r} fill="var(--color-rose)" opacity="0.55" />
          <circle cx={c.cx} cy={c.cy} r={c.r / 2.4} fill="var(--color-gold)" />
        </g>
      ))}
      <path
        d="M30 12 C 34 20, 38 24, 46 26"
        stroke="var(--color-gold)"
        strokeWidth="1"
        opacity="0.6"
      />
      <path
        d="M12 30 C 20 34, 24 38, 26 46"
        stroke="var(--color-gold)"
        strokeWidth="1"
        opacity="0.6"
      />
      <defs>
        <linearGradient id="fc-gold" x1="0" y1="0" x2="160" y2="160" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="var(--color-gold-deep)" />
          <stop offset="0.5" stopColor="var(--color-gold)" />
          <stop offset="1" stopColor="var(--color-gold-light)" />
        </linearGradient>
      </defs>
    </svg>
  );
}
