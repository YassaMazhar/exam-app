"use client";
import { CircleUser, Lock, LogOut } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useContext } from "react";
import { authContext } from "@/context/auth-context";

export default function SideBarAccount() {
  const { handleLogOut } = useContext(authContext);
  const pathName = usePathname();

  return (
    <>
      <div className="px-6 pt-12 flex flex-col justify-center space-y-3">
        <Link
          href={"/profile"}
          className={`flex items-center gap-3 p-4  ${
            pathName === "/profile"
              ? "text-blue-600 bg-blue-100/70 "
              : "hover:bg-gray-200/50"
          }`}
        >
          <CircleUser />
          Profile
        </Link>
        <Link
          href={"/change-password"}
          className={`flex items-center gap-3 p-4  ${
            pathName === "/change-password"
              ? "text-blue-600 bg-blue-100/70 "
              : "hover:bg-gray-200/50"
          }`}
        >
          <Lock />
          Change Password
        </Link>
      
      <button onClick={handleLogOut}>
        <Link
          href={"/"}
          className="flex gap-2.5 absolute bottom-12 cursor-pointer text-red-600 font-semibold bg-red-100 hover:bg-red-200/70 py-3 px-6 w-56"
        >
          <LogOut />
          LogOut
        </Link>
      </button>
      </div>
    </>
  );
}
