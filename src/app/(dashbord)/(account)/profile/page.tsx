"use client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import axios from "axios";
import { useContext, useEffect } from "react";
import { authContext } from "@/context/auth-context";
import toast from "react-hot-toast";
import { useRouter } from "next/navigation";
import { DeleteAccountAlert } from "../_component/Alert";

export default function Register() {
  const { token } = useContext(authContext);
  const router = useRouter();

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
    phone: z
      .string()
      .min(10, "Phone number must be at least 10 characters")
      .regex(/^01[0125][0-9]{8}$/, "Invalid phone number"),
  });

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    mode: "onSubmit",
    resolver: zodResolver(schema),
    defaultValues: {
      username: "",
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
    },
  });

  async function handleGetIserInfo() {
    try {
      const options = {
        url: "https://exam.elevateegy.com/api/v1/auth/profileData",
        method: "GET",
        headers: { token: token },
      };
      const { data } = await axios.request(options);
      console.log(data);
      reset({
        username: data?.user.username,
        firstName: data?.user.firstName,
        lastName: data?.user.lastName,
        email: data?.user.email,
        phone: data?.user.phone,
      });
    } catch (error: { key: string }) {
      console.error(error);
    }
  }
  async function handleUpdateUserInfo(value: { key: string }) {
    const toastId = toast.loading("Registering...");
    try {
      const options = {
        url: "https://exam.elevateegy.com/api/v1/auth/editProfile",
        method: "PUT",
        data: {
          lastName: value.lastName,
        },
        headers: { token: token },
      };
      const { data } = await axios.request(options);
      toast.success(data.message);
      toast.dismiss(toastId);
    } catch (error: { key: string }) {
      console.error(error);
      toast.dismiss(toastId);
    }
  }
  async function handleDeleteMyAccount() {
   
    const toastId = toast.loading("Registering...");
    try {
      const options = {
        url: "https://exam.elevateegy.com/api/v1/auth/deleteMe",
        method: "DELETE",
        headers: { token: token },
      };
      const { data } = await axios.request(options);
      console.log(data);
      toast.success(data.message);
      toast.dismiss(toastId);
      if (data.message === "success") {
        localStorage.removeItem("token");
        router.push("/register");
      }
    } catch (error: { key: string }) {
      console.error(error);
      toast.dismiss(toastId);
    }
  }

  useEffect(() => {
    handleGetIserInfo();
  }, []);

  return (
    <div className=" flex flex-col items-center pt-12 space-y-3">
      <h1 className="text-3xl font-bold ">Create Acount</h1>
      <form
        onSubmit={handleSubmit(handleUpdateUserInfo)}
        className="space-y-5 w-3/4  "
      >
        <div className="flex items-center gap-2 *:grow">
          <div>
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
            placeholder="yassa123"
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
            placeholder="yassa123"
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

        <div className="flex gap-3 items-center justify-center *:w-1/2">
        <DeleteAccountAlert onConfirm={handleDeleteMyAccount} />
        <Button>Save Change</Button>
        </div>
      </form>

       
    </div>
  );
}
