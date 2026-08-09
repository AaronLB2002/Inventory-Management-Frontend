"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Input } from "../../components/ui/input";
import { Button } from "../../components/ui/button";
import { useForm } from "react-hook-form";
import { useRouter } from "next/navigation";
//TODO: CHANGE IMAGE

import { SignUpForm } from "./types";
import { signUp } from "../../api/auth";

const SignUpPage = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<SignUpForm>();
  const router = useRouter();

  async function handleSignUp(data: SignUpForm) {
    try {
      const response = await signUp(data);

      if (response.ok) {
        router.push("/dashboard");
      }
    } catch (error) {}
  }

  return (
    <div className="flex h-screen md:overflow-hidden animate-in fade-in duration-500">
      <div className="w-[65%] p-3 bg-gray-100">
        <div className="relative w-full h-full">
          <Image
            src="/warehouse.jpg"
            alt="Warehouse"
            fill
            className="object-cover rounded-2xl"
            priority
          />
        </div>
      </div>

      <div className=" w-[35%] bg-gray-100 flex flex-col items-center justify-center gap-y-2 p-17 text-sm">
        <h1 className="text-2xl font-bold">Sign up to Inventory</h1>
        <p className="text-center ">
          Create your account to start managing your inventory efficiently.
        </p>
        <form onSubmit={handleSubmit(handleSignUp)}>
          <div className="flex flex-col mt-5  gap-y-2 w-full ">
            <Input
              type="text"
              className="p-5"
              placeholder="First Name"
              {...register("firstname")}
              required
            />
            <Input
              type="text"
              className="p-5"
              placeholder="Last Name"
              {...register("lastname")}
              required
            />
            <Input
              type="text"
              className="p-5"
              placeholder="Email Address"
              {...register("email")}
              required
            />
            <Input
              type="password"
              className="p-5"
              placeholder="Password"
              {...register("password")}
              required
            />
            <Input
              type="password"
              className="p-5"
              placeholder="Confirm Password"
              {...register("conf-password")}
              required
            />
            <ul className="list-disc pl-5">
              <li>Must be at least 8 characters long.</li>
              <li>Must contain an uppercase and lowercase letter.</li>
              <li>Must contain a special character.</li>
            </ul>
          </div>

          <Button className="w-full p-5 mt-5 cursor-pointer" type="submit">
            Create Account
          </Button>
        </form>

        <div className="flex items-center justify-center mt-5 gap-1">
          <p>Already have an account? </p>

          <Link href="/signin" className="cursor-pointer underline">
            Sign In
          </Link>
        </div>
      </div>
    </div>
  );
};

export default SignUpPage;
