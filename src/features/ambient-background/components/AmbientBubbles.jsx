const bubbles = Array.from({ length: 22 }, (_, index) => ({
  id: index,
  left: (index * 37 + 7) % 100,
  size: 5 + ((index * 13) % 19),
  duration: 17 + ((index * 7) % 12),
  delay: -((index * 11) % 28),
  drift: ((index * 17) % 120) - 60,
  opacity: 0.12 + ((index * 5) % 20) / 100,
}));

export default function AmbientBubbles() {
  return (
    <div className="ambient-bubbles" aria-hidden="true">
      {bubbles.map((bubble) => (
        <span
          className="ambient-bubble"
          key={bubble.id}
          style={{
            "--bubble-left": `${bubble.left}%`,
            "--bubble-size": `${bubble.size}px`,
            "--bubble-duration": `${bubble.duration}s`,
            "--bubble-delay": `${bubble.delay}s`,
            "--bubble-drift": `${bubble.drift}px`,
            "--bubble-opacity": bubble.opacity,
          }}
        />
      ))}
    </div>
  );
}
