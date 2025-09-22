'use client';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="frame-container">
      <div className="text-center py-12">
        <div className="text-6xl mb-4">⚡</div>
        <h2 className="text-2xl font-bold text-foreground mb-4">
          Oops! Something went wrong
        </h2>
        <p className="text-muted-foreground mb-6">
          We couldn't generate your creative spark right now.
        </p>
        <button
          onClick={reset}
          className="btn-primary"
        >
          Try Again
        </button>
      </div>
    </div>
  );
}
