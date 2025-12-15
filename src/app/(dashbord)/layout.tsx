import SideComponent from "./_components/SideComponent";

export default function layout({ children }: { children: React.ReactNode }) {
  return (
    <div className=" grid grid-cols-12 max-h-vh">
      <div className=" col-span-2 bg-blue-50 p-10">
        <SideComponent />
      </div>
      <div className=" col-span-10 bg-gray-50">{children}</div>
    </div>
  );
}
