export default function CardExamSkeleton() {
  return (
    <div
      role="status"
      aria-label="Loading exam card"
      className="animate-pulse p-3 bg-neutral-100 dark:bg-neutral-800 rounded-md"
    >
      <div className="flex items-center justify-between">
        <div className="flex-1">
          <div className="h-6 w-48 bg-neutral-300 dark:bg-neutral-600 rounded-md mb-2" />
          <div className="h-4 w-28 bg-neutral-300 dark:bg-neutral-600 rounded-md" />
        </div>

        <div className="ml-4 flex items-center gap-2">
          <div className="h-4 w-4 bg-neutral-300 dark:bg-neutral-600 rounded-full" />
          <div className="h-4 w-20 bg-neutral-300 dark:bg-neutral-600 rounded-md" />
        </div>
      </div>

      <span className="sr-only">Loading exam...</span>
    </div>
  );
}
