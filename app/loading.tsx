export default function Loading() {
  return (
    <div className="frame-container">
      <div className="animate-pulse space-y-6">
        <div className="h-8 bg-surface rounded w-3/4 mx-auto"></div>
        <div className="prompt-card">
          <div className="space-y-4">
            <div className="h-6 bg-background rounded w-full"></div>
            <div className="h-6 bg-background rounded w-5/6"></div>
            <div className="h-6 bg-background rounded w-4/6"></div>
          </div>
          <div className="tip-display mt-4">
            <div className="h-4 bg-surface rounded w-full"></div>
            <div className="h-4 bg-surface rounded w-3/4 mt-2"></div>
          </div>
        </div>
        <div className="h-12 bg-surface rounded w-full"></div>
      </div>
    </div>
  );
}
