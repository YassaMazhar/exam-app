import CardExamSkeleton from "./CardExamSkeleton";

type Props = {
  count?: number;
};

export default function ExamPageSkeleton({ count = 6 }: Props) {
  return (
    <div
      role="status"
      aria-busy="true"
      aria-label="Loading exams list"
      className="container flex flex-col gap-5 mt-6"
    >
      {Array.from({ length: count }).map((_, idx) => (
        <CardExamSkeleton key={idx} />
      ))}
    </div>
  );
}
