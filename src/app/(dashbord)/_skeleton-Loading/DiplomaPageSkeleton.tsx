import CardTopicsSkeleton from "./CardTopicsSkeleton";

type Props = {
  count?: number;
};

export default function DiplomaPageSkeleton({ count = 6 }: Props) {
  return (
    <div
      role="status"
      aria-busy="true"
      aria-label="Loading diplomas page"
      className="container mx-auto grid grid-cols-3 gap-4 py-10"
    >
      {Array.from({ length: count }).map((_, i) => (
        <CardTopicsSkeleton key={i} />
      ))}
    </div>
  );
}
