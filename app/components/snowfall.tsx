const flakeCount = 28;

export function Snowfall() {
  return (
    <div className="snowfall" aria-hidden="true">
      {Array.from({ length: flakeCount }, (_, index) => (
        <span
          className={`snowflake snowflake--${index % 2 === 0 ? "right" : "left"}`}
          key={index}
          style={{
            left: `${(index * 41 + 8) % 100}%`,
            animationDelay: `-${(index * 1.7) % 18}s`,
            animationDuration: `${11 + (index % 8)}s`,
            opacity: 0.35 + (index % 5) * 0.1,
          }}
        />
      ))}
    </div>
  );
}
