import Image from "next/image";
import notFoundImage from "../../public/undraw_page-not-found_6wni.png";
import Link from "next/link";

export default function NotFound() {
  return (
    <div className=" flex items-center justify-center min-h-screen flex-col">
      <div>
        <Image
          src={notFoundImage}
          alt="notFoundImage"
          width={600}
          height={600}
        />
        <p className="text-center text-2xl font-bold mt-2">
          Page not found{" "}
          <Link className="text-blue-400 underline" href="/">
            Go back home
          </Link>
        </p>
      </div>
    </div>
  );
}
