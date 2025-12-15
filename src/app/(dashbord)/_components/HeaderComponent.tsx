export default function HeaderComponent({ title }: { title: string }) {
  return (
    <>
      <div className=" container my-3 ">
        <div className="bg-blue-600 p-5 ">
          <h1 className="text-2xl font-semi-bold text-white ml-4">{title}</h1>
        </div>
      </div>
    </>
  );
}
