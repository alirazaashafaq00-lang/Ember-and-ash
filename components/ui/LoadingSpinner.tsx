export default function LoadingSpinner({
  label = "Loading",
}: {
  label?: string;
}) {
  return (
    <div
      role="status"
      aria-live="polite"
      className="flex flex-col items-center justify-center gap-3 py-16"
    >
      <span className="relative flex h-4 w-4">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-ember/60" />
        <span className="relative inline-flex h-4 w-4 rounded-full bg-ember" />
      </span>
      <span className="font-mono text-xs uppercase tracking-widest2 text-smoke">
        {label}
      </span>
    </div>
  );
}
