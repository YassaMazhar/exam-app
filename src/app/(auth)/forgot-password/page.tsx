"use client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { LoaderCircle } from "lucide-react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import axios from "axios";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import toast from "react-hot-toast";

export default function ForgotPasswordPage() {
  const [error, setError] = useState<string | null>(null);

  const router = useRouter();

  //^ Form validation schema
  const schema = z.object({
    email: z.string().email("Invalid email address"),
  });

  // ^ React Hook Form setup
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    mode: "onSubmit",
    resolver: zodResolver(schema),
    defaultValues: {
      email: "",
    },
  });

  async function handleForgetPassword(values: z.infer<typeof schema>) {
    try {
      const options = {
        url: "https://exam.elevateegy.com/api/v1/auth/forgotPassword",
        method: "POST",
        data: values,
      };
      const { data } = await axios.request(options);

      if ((data?.message as string) === "success") {
        toast.success(data.info);
        router.push("/verify-email");
      }
    } catch (error) {
      setError(error?.response?.data?.message);
    }
  }

  return (
    <div className=" flex flex-col items-center justify-center min-h-screen space-y-4">
      <div className="space-y-1">
        <h1 className="text-3xl font-bold ">Forget Pssword</h1>
        <p className="text-gray-500 mr-66 my-2">
          Don’t worry, we will help you recover your <br /> account.
        </p>
      </div>
      <form
        onSubmit={handleSubmit(handleForgetPassword)}
        className="space-y-5 w-3/4"
      >
        <div>
          <label htmlFor="email">Email</label>
          <Input
            {...register("email")}
            id="email"
            type="email"
            placeholder="yassamazhar33@gmail.com"
          />
          {errors.email ? (
            <p className="text-red-400 font-sm">
              *{errors?.email?.message as string}
            </p>
          ) : (
            ""
          )}
        </div>
        {error && (
          <div className=" border border-red-400 text-center p-2">
            <p className="text-red-400 font-xl">*{error}</p>
          </div>
        )}
        <Button>{isSubmitting ? <LoaderCircle /> : "Continue"}</Button>
      </form>

      <button className="flex justify-center">
        <p className="text-gray-500 mr-2">Dont have an account?</p>
        <Link
          href="/register"
          className="text-blue-600 underline cursor-pointer"
        >
          Register
        </Link>
      </button>
    </div>
  );
}
