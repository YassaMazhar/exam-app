"use client";
import { FolderCode } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function SideComponent() {
  const pathname = usePathname();

  return (
    <div className="space-y-12 fixed top-0 left-0 w-64 p-6 ">
      <h1 className="text-2xl font-bold uppercase">elevate</h1>

      <div className="flex gap-2.5 -mt-10 text-blue-600 font-semibold ">
        <FolderCode />
        <h1>Exam App</h1>
      </div>

      <ul className="">
        <li
          className={`mb-5 flex items-center gap-3 p-4 cursor-pointer ${
            pathname === "/diplomas" || pathname === "/exams"
              ? "bg-blue-100 border-3 border-blue-400 p-3  text-blue-600"
              : "hover:bg-gray-200/50"
          }`}
        >
          <Link href={"/diplomas"} className="flex items-center gap-3">
            <FolderCode />
            Diplomas
          </Link>
        </li>

        <li
          className={`mb-5 flex items-center gap-3 p-4 cursor-pointer ${
            pathname == "/profile" || pathname == "/change-password"
              ? "bg-blue-100 border-3 border-blue-400 text-blue-600 px-2 py-3 "
              : "hover:bg-gray-200/50"
          }`}
        >
          <Link href={"/profile"} className="flex items-center gap-3">
            <FolderCode />
            Account Setiong
          </Link>
        </li>
      </ul>

    </div>
  );
}
