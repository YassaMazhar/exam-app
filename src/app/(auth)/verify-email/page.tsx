"use client";
import { Button } from "@/components/ui/button";
import { LoaderCircle } from "lucide-react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import axios from "axios";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import toast from "react-hot-toast";
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSeparator,
  InputOTPSlot,
} from "@/components/ui/input-otp";

export default function ForgotPasswordPage() {
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  //^ Form validation schema
  const schema = z.object({
    resetCode: z
      .string()
      .min(6, "Code must be 6 digits")
      .max(6, "Code must be 6 digits"),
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
      resetCode: "",
    },
  });

  async function handleForgetPassword(values: z.infer<typeof schema>) {
    try {
      const options = {
        url: "https://exam.elevateegy.com/api/v1/auth/verifyResetCode",
        method: "POST",
        data: values,
      };
      const { data } = await axios.request(options);
      if ((data?.message as string) === "success") {
        toast.success(data.info);
        router.push("/create-new-password");
      }
      console.log(data);
    } catch (error: any) {
      console.error(error);
      setError(error.response?.data?.message);
    }
  }

  return (
    <div className=" flex flex-col items-center justify-center min-h-screen space-y-8">
      <div className="space-y-4">
        <h1 className="text-3xl font-bold ">Verify OTP</h1>
        <p className="text-gray-500 mr-66 my-2">
          Please enter the 6-digits code we have sent to:
        </p>
      </div>
      <form
        onSubmit={handleSubmit(handleForgetPassword)}
        className="space-y-6 w-3/4 "
      >
        <div className=" justify-center flex flex-col items-center gap-2">
          <InputOTP
            maxLength={6}
            {...register("resetCode")}
            id="resetCode"
            type="text"
            placeholder="123456"
          >
            <InputOTPGroup>
              <InputOTPSlot index={0} />
              <InputOTPSlot index={1} />
              <InputOTPSlot index={2} />
            </InputOTPGroup>
            <InputOTPSeparator />
            <InputOTPGroup>
              <InputOTPSlot index={3} />
              <InputOTPSlot index={4} />
              <InputOTPSlot index={5} />
            </InputOTPGroup>
          </InputOTP>

          {errors.resetCode ? (
            <p className="text-red-400 font-sm">
              *{errors?.resetCode?.message as string}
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

        <Button className="">
          {isSubmitting ? <LoaderCircle /> : "Verify Code"}
        </Button>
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
