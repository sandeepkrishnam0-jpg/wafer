export function WaferMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" className={className} aria-hidden="true">
      <rect width="16" height="16" rx="3" className="fill-bg" />
      <path
        className="fill-fg"
        d="M8 1.5A6.2 6.2 0 0 1 14 8a6.2 6.2 0 0 1-2.2 4.8H4.2A6.2 6.2 0 0 1 2 8 6.2 6.2 0 0 1 8 1.5z"
      />
      <path className="fill-bg" d="M5.5 4.5h5v4L9 10H7L5.5 8.5z" />
      <rect x="6.25" y="6.2" width="3.5" height="0.9" rx="0.2" className="fill-phosphor" />
    </svg>
  );
}
