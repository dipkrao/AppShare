export default function ProgressBar({ percent = 0 }) {
  const safe = Math.max(0, Math.min(100, percent));
  return (
    <div
      style={{
        border: "1px solid var(--border)",
        borderRadius: 8,
        overflow: "hidden",
        height: 12,
      }}
    >
      <div
        style={{
          width: `${safe}%`,
          height: "100%",
          background:
            "linear-gradient(90deg, var(--primary), var(--primary-600))",
          transition: "width 120ms ease-out",
        }}
      />
    </div>
  );
}
