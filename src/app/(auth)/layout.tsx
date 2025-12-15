import { ReactNode } from "react";
import SidBar from "./_components/SidBar";

export default function layout({ children }: { children: ReactNode }) {
  return (
    <div className="grid grid-cols-2 ">
      <div className=" ">
        <SidBar />
      </div>
      <div className="">{children}</div>
    </div>
  );
}
