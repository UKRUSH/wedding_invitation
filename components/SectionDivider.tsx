type SectionDividerProps = {
  fromClassName: string;
  toColor: string;
  flip?: boolean;
};

export default function SectionDivider({
  fromClassName,
  toColor,
  flip = false,
}: SectionDividerProps) {
  return (
    <div
      className={`relative w-full overflow-hidden leading-[0] ${fromClassName}`}
      aria-hidden="true"
    >
      <svg
        className={`divider-wave ${flip ? "-scale-x-100" : ""}`}
        viewBox="0 0 1440 100"
        preserveAspectRatio="none"
      >
        <path
          d="M0,40 C240,90 480,0 720,30 C960,60 1200,95 1440,45 L1440,100 L0,100 Z"
          style={{ fill: toColor }}
        />
        <path
          d="M0,40 C240,90 480,0 720,30 C960,60 1200,95 1440,45"
          fill="none"
          stroke="var(--color-gold)"
          strokeWidth="1"
          opacity="0.4"
        />
      </svg>
    </div>
  );
}
