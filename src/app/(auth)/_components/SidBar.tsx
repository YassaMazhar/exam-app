import {
  BookOpenCheck,
  Brain,
  FolderCode,
  RectangleEllipsis,
} from "lucide-react";

export default function SidBar() {
  return (
    <div className="w-[45rem] bg-linear-to-t from-sky-200 to-indigo-200">
      <div className="  py-28 w-[29rem] mx-auto space-y-12">
        <div className="flex gap-2.5 text-blue-600 font-semibold ">
          <FolderCode />
          <h1>Exam App</h1>
        </div>
        <div className="space-y-6">
          <div className="font-bold text-3xl text-gray-800">
            <p>Empower your learning journey with our smart exam platform.</p>
          </div>

          <div className="space-y-6">
            <div className=" flex gap-4 items-center ">
              <div className="border-2 border-blue-600 size-9 p-1 -mt-8 flex items-center justify-center">
                <Brain className="size-6" />
              </div>
              <div>
                <h2 className="text-blue-800 font-semibold text-2xl">
                  Tailored Diplomas
                </h2>
                <p className="text-gray-800/70 text-sm">
                  Choose from specialized tracks like Frontend, Backend, and
                  Mobile DevelopmentChoose from specialized tracks like
                  Frontend, Backend, and Mobile Development.
                </p>
              </div>
            </div>
            <div className=" flex gap-4 items-center ">
              <div className="border-2 border-blue-600 size-9 p-1  flex items-center justify-center">
                <BookOpenCheck className="size-6" />
              </div>
              <div>
                <h2 className="text-blue-800 font-semibold text-2xl">
                  Tailored Diplomas
                </h2>
                <p className="text-gray-800/70 text-sm">
                  Access topic-specific tests including HTML, CSS, JavaScript,
                  and more.
                </p>
              </div>
            </div>

            <div className=" flex gap-4 items-center ">
              <div className="border-2 border-blue-600 size-9 p-1 -mt-8  flex items-center justify-center">
                <RectangleEllipsis className="size-6" />
              </div>
              <div>
                <h2 className="text-blue-800 font-semibold text-2xl">
                  Smart Multi-Step Forms
                </h2>
                <p className="text-gray-800/70 text-sm">
                  Choose from specialized tracks like Frontend, Backend, and
                  Mobile DevelopmentChoose from specialized tracks like
                  Frontend, Backend, and Mobile Development.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
