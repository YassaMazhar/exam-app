import { Timer } from "lucide-react";

export default function CardExam({ examInfo }) {
  return (
    <div className="p-3 bg-blue-100/60 hover:bg-blue-100 cursor-pointer flex items-center justify-between">
      <div>
        <h3 className="text-2xl font-semibold text-blue-600 mb-2">
          {examInfo.title}
        </h3>
        <p className="text-gray-500">{examInfo.numberOfQuestions} Questions</p>
      </div>

      <div className="flex items-center gap-2 text-gray-800">
        <Timer />
        Duration : {examInfo.duration} Minutes
      </div>
    </div>
  );
}
