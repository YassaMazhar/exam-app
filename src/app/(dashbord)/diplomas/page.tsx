"use client";
import CardTopics from "../_components/CardTopics";
import DiplomaPageSkeleton from "../_skeleton-Loading/DiplomaPageSkeleton";
import HeaderComponent from "../_components/HeaderComponent";
import { useQuery } from "@tanstack/react-query";
import { getAllSubject } from "@/services/subjects.services";

export default function Topic() {
  const token = localStorage.getItem("token");

  const { data, isLoading } = useQuery({
    queryKey: ["subjects"],
    queryFn: () => getAllSubject({ token }),
  });

  if (isLoading) {
    return <DiplomaPageSkeleton />;
  }

  //  ^ JSX
  return (
    <>
      <HeaderComponent title={"Diplomas"} />
      <div className="container mx-auto grid grid-cols-3 gap-4  py-5">
        {data.subjects?.map((subject) => (
          <CardTopics key={subject._id} subject={subject} />
        ))}
      </div>
    </>
  );
}
