import HeaderComponent from "../_components/HeaderComponent";
import SideBarAccount from "./_component/SideBarAccount";

export default function layout({ children }: { children: React.ReactNode }) {
  return (
    <div className=" bg-gray-50">
      <HeaderComponent title={"Account Settings"} />
      <div className="container grid grid-cols-4 gap-4 ">
        <div className="col-span-1 bg-white">
          <SideBarAccount />
        </div>
        <div className="col-span-3 bg-white">{children}</div>
      </div>
    </div>
  );
}
