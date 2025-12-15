export default function CardTopicsSkeleton() {
  return (
    <div
      role="status"
      aria-label="Loading topic card"
      className="shadow-md rounded-lg overflow-hidden relative animate-pulse"
    >
      {/* Image Placeholder */}
      <div className="bg-neutral-200 dark:bg-neutral-700 h-48 w-full" />

      {/* Title Placeholder - positioned at bottom like the real card */}
      <div className="absolute bottom-0 w-full px-6 py-4">
        <div className="h-7 w-3/4 bg-neutral-300 dark:bg-neutral-600 rounded-md" />
      </div>

      {/* Visually hidden text for screen readers */}
      <span className="sr-only">Loading...</span>
    </div>
  );
}
