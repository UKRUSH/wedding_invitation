type Particle = {
  id: number;
  left: number;
  size: number;
  duration: number;
  delay: number;
  drift: number;
  kind: "dot" | "petal";
};

// Deterministic pseudo-random hash so server and client render identical
// particle positions (avoids hydration mismatch from Math.random()).
function hash(seed: number): number {
  const x = Math.sin(seed * 12.9898) * 43758.5453;
  return x - Math.floor(x);
}

function buildParticles(count: number): Particle[] {
  return Array.from({ length: count }, (_, i) => ({
    id: i,
    left: hash(i * 1.7) * 100,
    size: 4 + hash(i * 2.3) * 8,
    duration: 10 + hash(i * 3.1) * 14,
    delay: hash(i * 4.9) * 12,
    drift: (hash(i * 5.7) - 0.5) * 120,
    kind: hash(i * 6.3) > 0.6 ? "petal" : "dot",
  }));
}

export default function FloatingParticles({ count = 24 }: { count?: number }) {
  const particles = buildParticles(count);

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {particles.map((p) => (
        <span
          key={p.id}
          className="absolute bottom-0 rounded-full"
          style={
            {
              left: `${p.left}%`,
              width: p.kind === "petal" ? p.size * 1.6 : p.size,
              height: p.kind === "petal" ? p.size : p.size,
              background:
                p.kind === "petal"
                  ? "linear-gradient(135deg, var(--color-rose), var(--color-blush))"
                  : "radial-gradient(circle, var(--color-gold-light), var(--color-gold))",
              borderRadius: p.kind === "petal" ? "50% 10% 50% 10%" : "50%",
              opacity: 0.75,
              boxShadow: "0 0 6px rgba(201,161,74,0.5)",
              animation: `float-particle ${p.duration}s ease-in ${p.delay}s infinite`,
              "--drift": `${p.drift}px`,
            } as React.CSSProperties
          }
        />
      ))}
    </div>
  );
}
