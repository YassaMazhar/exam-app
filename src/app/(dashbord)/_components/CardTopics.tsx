import Image from "next/image";
import Link from "next/link";

export default function CardTopics({ subject }: { subject: any }) {
  return (
    <Link
      href={`/exams`}
      className="shadow-md rounded-lg flex flex-col items-center relative cursor-pointer hover:scale-105 transition-transform duration-300"
    >
      <Image
        width={300}
        height={400}
        className=" object-cover w-full"
        src={subject.icon}
        alt={subject.name}
      />
      <h3 className=" absolute bottom-0 bg-blue-400 text-white px-6 py-4 w-full text-2xl font-semibold ">
        {subject.name}
      </h3>
    </Link>
  );
}
