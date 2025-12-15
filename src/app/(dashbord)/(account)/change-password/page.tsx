"use client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Eye, EyeOff, LoaderCircle } from "lucide-react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import axios from "axios";
import { useRouter } from "next/navigation";
import { useContext, useState } from "react";
import { authContext } from "@/context/auth-context";
import { toast } from "react-hot-toast";

export default function Register() {
  const [error, setError] = useState<string | null>(null);
  const { token, setToken } = useContext(authContext);
  const [isHidden, setIsHidden] = useState<boolean>(true);
  const [isHidden2, setIsHidden2] = useState<boolean>(true);
  const [isHidden3, setIsHidden3] = useState<boolean>(true);
  const router = useRouter();

  function handleType() {
    setIsHidden(!isHidden);
  }
  function handleType2() {
    setIsHidden2(!isHidden2);
  }
  function handleType3() {
    setIsHidden3(!isHidden3);
  }

  const schema = z.object({
    oldPassword: z
      .string()
      .min(6, "Password must be at least 6 characters")
      .regex(
        /^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$ %^&*-]).{8,}$/,
        "Password must contain at least one capital letter, a number, and a symbol."
      ),
    password: z
      .string()
      .min(6, "Password must be at least 6 characters")
      .regex(
        /^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$ %^&*-]).{8,}$/,
        "Password must contain at least one capital letter, a number, and a symbol."
      ),
    rePassword: z
      .string()
      .min(6, "Confirm Password must be at least 6 characters")
      .regex(
        /^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$ %^&*-]).{8,}$/,
        "Password must contain at least one capital letter, a number, and a symbol."
      ),
  });

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    mode: "onSubmit",
    resolver: zodResolver(schema),
    defaultValues: {
      oldPassword: "",
      password: "",
      rePassword: "",
    },
  });

  async function handleChangePassword(values) {
    const toastId = toast.loading("Registering...");
    try {
      const options = {
        url: "https://exam.elevateegy.com/api/v1/auth/changePassword",
        method: "PATCH",
        data: values,
        headers: { token: token },
      };
      const { data } = await axios.request(options);
      console.log(data);

      localStorage.setItem("token", data.token);
      setToken(data.token) as string;
      toast.success(data.message);
      toast.dismiss(toastId);
      if ((data?.message as string) === "success") {
        router.push("/");
      }
    } catch (error: { key: string }) {
      console.error(error);
      setError(error.response?.data?.message);
      toast.error(error.response?.data?.message);
      toast.dismiss(toastId);
    }
  }

  return (
    <div className=" flex flex-col items-center pt-12 h-full space-y-3">
      <h1 className="text-3xl font-bold ">Create Acount</h1>
      <form
        onSubmit={handleSubmit(handleChangePassword)}
        className="space-y-5 w-3/4"
      >
        <div className="relative">
          <label htmlFor="Password">Current Password</label>
          <Input
            {...register("oldPassword")}
            id="Password"
            type={isHidden ? "password" : "text"}
            placeholder=".........."
          />
          {errors.oldPassword ? (
            <p className="text-red-400 font-sm">
              *{errors?.oldPassword?.message as string}
            </p>
          ) : (
            ""
          )}
          <button
            type="button"
            onClick={handleType}
            className=" absolute top-11 -translate-y-1/2 right-2 cursor-pointer text-gray-400/50"
          >
            {isHidden ? <Eye /> : <EyeOff />}
          </button>
        </div>
        <div className="relative">
          <label htmlFor="Password">New Password</label>
          <Input
            {...register("password")}
            id="Password"
            type={isHidden2 ? "password" : "text"}
            placeholder=".........."
          />
          {errors.password ? (
            <p className="text-red-400 font-sm">
              *{errors?.password?.message as string}
            </p>
          ) : (
            ""
          )}
          <button
            type="button"
            onClick={handleType2}
            className=" absolute top-11 -translate-y-1/2 right-2 cursor-pointer text-gray-400/50"
          >
            {isHidden2 ? <Eye /> : <EyeOff />}
          </button>
        </div>

        <div className=" relative">
          <label htmlFor="rePassword">Confirm Password</label>
          <Input
            {...register("rePassword")}
            id="rePassword"
            type={isHidden3 ? "password" : "text"}
            placeholder=".........."
          />
          {errors.rePassword ? (
            <p className="text-red-400 font-sm">
              *{errors?.rePassword?.message as string}
            </p>
          ) : (
            ""
          )}

          <button
            type="button"
            onClick={handleType3}
            className=" absolute top-11 -translate-y-1/2 right-2 cursor-pointer text-gray-400/50"
          >
            {isHidden3 ? <Eye /> : <EyeOff />}
          </button>
        </div>
        {error && (
          <div className=" border border-red-400 text-center p-2">
            <p className="text-red-400 font-xl">*{error}</p>
          </div>
        )}

        <Button>{isSubmitting ? <LoaderCircle /> : "Update Password"}</Button>
      </form>
    </div>
  );
}
