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
import Link from "next/link";
import { toast } from "react-hot-toast";

export default function Register() {
  const [error, setError] = useState<string | null>(null);
  const { setToken } = useContext(authContext);
  const [isHidden, setIsHidden] = useState<boolean>(true);
  const [isHidden2, setIsHidden2] = useState<boolean>(true);
  const router = useRouter();

  function handleType() {
    setIsHidden(!isHidden);
  }
  function handleType2() {
    setIsHidden2(!isHidden2);
  }

  const schema = z.object({
    username: z
      .string()
      .min(3, "Username must be at least 3 characters")
      .regex(
        /^[a-zA-Z0-9_]+$/,
        "Username can only contain letters, numbers, and underscores"
      ),
    firstName: z.string().min(2, "First Name must be at least 2 characters"),
    lastName: z.string().min(2, "Last Name must be at least 2 characters"),
    email: z.string().email("Invalid email address"),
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

    phone: z
      .string()
      .min(10, "Phone number must be at least 10 characters")
      .regex(/^01[0125][0-9]{8}$/, "Invalid phone number"),
  });

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    mode: "onSubmit",
    resolver: zodResolver(schema),
    defaultValues: {
      username: "",
      firstName: "",
      lastName: "",
      email: "",
      password: "",
      rePassword: "",
      phone: "",
    },
  });

  async function registerUser(values: z.infer<typeof schema>) {
    const toastId = toast.loading("Registering...");
    try {
      const options = {
        url: "https://exam.elevateegy.com/api/v1/auth/signup",
        method: "POST",
        data: values,
      };
      const { data } = await axios.request(options);
      localStorage.setItem("token", data.token);
      setToken(data.token) as string;
      toast.success("Registered Successfully");
      toast.dismiss(toastId);
      if ((data?.message as string) === "success") {
        setTimeout(() => {
          router.push("/");
        }, 2000);
      }
    } catch (error: { key: string }) {
      console.error(error.response?.data?.message);
      setError(error.response?.data?.message);
      toast.error(error.response?.data?.message);
      toast.dismiss(toastId);
    }
  }

  return (
    <div className=" flex flex-col items-center justify-center h-full space-y-3">
      <h1 className="text-3xl font-bold ">Create Acount</h1>
      <form onSubmit={handleSubmit(registerUser)} className="space-y-5 w-3/4 ">
        <div className="flex items-center gap-2 *:grow">
          <div className="">
            <label htmlFor="fName">First Name</label>
            <Input
              {...register("firstName")}
              id="fName"
              type="text"
              placeholder="Yassa"
            />
            {errors.firstName ? (
              <p className="text-red-400 font-sm">
                *{errors?.firstName?.message as string}
              </p>
            ) : (
              ""
            )}
          </div>
          <div>
            <label htmlFor="lName">Last Name</label>
            <Input
              {...register("lastName")}
              id="lName"
              type="text"
              placeholder="Mazhar"
            />
            {errors.lastName ? (
              <p className="text-red-400 font-sm">
                *{errors?.lastName?.message as string}
              </p>
            ) : (
              ""
            )}
          </div>
        </div>

        <div>
          <label htmlFor="Usarname">Usarname</label>
          <Input
            {...register("username")}
            id="Usarname"
            type="text"
            placeholder="Yassa123"
          />
          {errors.username ? (
            <p className="text-red-400 font-sm">
              *{errors?.username?.message as string}
            </p>
          ) : (
            ""
          )}
        </div>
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

        <div>
          <label htmlFor="phone">Phone</label>
          <Input
            {...register("phone")}
            id="phone"
            type="tel"
            placeholder="+01(.........)"
          />
          {errors.phone ? (
            <p className="text-red-400 font-sm">
              *{errors?.phone?.message as string}
            </p>
          ) : (
            ""
          )}
        </div>

        <div className="relative">
          <label htmlFor="Password">Password</label>
          <Input
            {...register("password")}
            id="Password"
            type={isHidden ? "password" : "text"}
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
            onClick={handleType}
            className=" absolute top-11 -translate-y-1/2 right-2 cursor-pointer text-gray-400/50"
          >
            {isHidden ? <Eye /> : <EyeOff />}
          </button>
        </div>

        <div className="relative">
          <label htmlFor="rePassword">Confirm Password</label>
          <Input
            {...register("rePassword")}
            id="rePassword"
            type={isHidden2 ? "password" : "text"}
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
            onClick={handleType2}
            className=" absolute top-11 -translate-y-1/2 right-2 cursor-pointer text-gray-400/50"
          >
            {isHidden2 ? <Eye /> : <EyeOff />}
          </button>
        </div>
        {error && (
          <div className=" border border-red-400 text-center p-2">
            <p className="text-red-400 font-xl">*{error}</p>
          </div>
        )}

        <Button>{isSubmitting ? <LoaderCircle /> : "Register"}</Button>
      </form>

      <button className="flex justify-center">
        <p className="text-gray-500 mr-2">Already have an account?</p>
        <Link href="/login" className="text-blue-600 underline cursor-pointer">
          Login
        </Link>
      </button>
    </div>
  );
}
