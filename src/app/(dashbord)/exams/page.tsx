"use client";
import { useContext } from "react";
import { authContext } from "@/context/auth-context";
import CardExam from "../_components/CardExam";
import ExamPageSkeleton from "../_skeleton-Loading/ExamPageSkeleton";
import HeaderComponent from "../_components/HeaderComponent";
import { useQuery } from "@tanstack/react-query";
import { getAllExams } from "@/services/exams.services";

export default function Page() {
  const { token } = useContext(authContext);

  const {data , isLoading} = useQuery({
    queryKey : ["exams"],
    queryFn : ()=> getAllExams({token})
  })


  if (isLoading) return <ExamPageSkeleton />;

  return (
    <>
      <HeaderComponent title={"Exams"} />

      <div className="container flex flex-col gap-5 mt-6">
        {data?.exams.map((exam) => (
          <CardExam key={exam._id} examInfo={exam} />
        ))}
      </div>
    </>
  );
}
