"use client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Eye, EyeOff, LoaderCircle } from "lucide-react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import axios from "axios";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import toast from "react-hot-toast";

export default function Login() {
  const [error, setError] = useState<string | null>(null);
  const [isHidden, setIsHidden] = useState<boolean>(true);
  const router = useRouter();

  function handleType() {
    setIsHidden(!isHidden);
  }

  //^ Form validation schema
  const schema = z.object({
    email: z.string().email("Invalid email address"),
    password: z
      .string()
      .min(6, "Password must be at least 6 characters")
      .regex(
        /^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$ %^&*-]).{8,}$/,
        "Password must contain at least one capital letter, a number, and a symbol."
      ),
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
      password: "",
    },
  });

  // ^ Form submission handler
  async function handleLogin(values: z.infer<typeof schema>) {
    const toastId = toast.loading("Registering...");

    try {
      const options = {
        url: "https://exam.elevateegy.com/api/v1/auth/signin",
        method: "POST",
        data: values,
      };
      const { data } = await axios.request(options);

      toast.success("Registered Successfully");
      toast.dismiss(toastId);
      if ((data?.message as string) === "success") {
        router.push("/diplomas");
      }
    } catch (error: { key: string }) {
      setError(error.response?.data?.message);
      toast.error(error.response?.data?.message);
      toast.dismiss(toastId);
    }
  }

  // ^ JSX
  return (
    <div className=" flex flex-col items-center justify-center min-h-screen space-y-3">
      <h1 className="text-3xl font-bold ">Login</h1>
      <form onSubmit={handleSubmit(handleLogin)} className="space-y-5 w-3/4 ">
        <div>
          <label htmlFor="email">Email</label>
          <Input
            {...register("email")}
            id="email"
            type="email"
            placeholder="yassamazhar554@gmail.com"
          />
          {errors.email ? (
            <p className="text-red-400 font-sm">
              *{errors?.email?.message as string}
            </p>
          ) : (
            ""
          )}
        </div>

        <div className=" relative">
          <label htmlFor="Password">Password</label>
          <Input
            {...register("password")}
            id="Password"
            type={isHidden ? "password" : "text"}
            placeholder="..........."
          />
          {errors.password ? (
            <p className="text-red-400 font-sm  aria-invalid:border-destructive">
              *{errors?.password?.message as string}
            </p>
          ) : (
            ""
          )}

          <button
            type="button"
            onClick={handleType}
            className=" text-gray-400/50 absolute top-11 -translate-y-1/2 right-2 cursor-pointer"
          >
            {isHidden ? <Eye /> : <EyeOff />}
          </button>
        </div>

        <Link
          href="/forgot-password"
          className="text-blue-600 underline mb-2 ml-109 block"
        >
          Forgot Password?
        </Link>
        {error && (
          <div className=" border border-red-400 text-center p-2">
            <p className="text-red-400 font-xl">*{error}</p>
          </div>
        )}
        <Button>{isSubmitting ? <LoaderCircle /> : "Login"}</Button>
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
