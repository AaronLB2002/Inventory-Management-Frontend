"use client";

import Image from "next/image";
import { Input } from "../../components/ui/input";
import { Button } from "../../components/ui/button";
import { Separator } from "../../components/ui/separator";
import { useRouter } from "next/navigation";
import Link from "next/link";

import { useForm } from "react-hook-form";
import { SignInForm } from "./types";
import { signIn } from "@/api/auth";

const SignInPage = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<SignInForm>();
  const router = useRouter();

  async function handleSignIn(data: SignInForm) {
    try {
      const response = await signIn(data);

      //do some navigation to dash
      //and toast

      if (response.ok) {
        router.push("/dashboard");
      }

      console.log(await response.json());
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

      <div className="w-[35%] bg-gray-100 flex flex-col items-center justify-center gap-y-2 p-17 text-sm">
        <h1 className="text-2xl font-bold">Sign in to Inventory</h1>
        <p className="text-center ">
          Keep your inventory organized and your business running smoothly.
        </p>

        <form
          onSubmit={handleSubmit(handleSignIn)}
          className="mt-5 w-full flex flex-col gap-y-2 "
        >
          <Input
            type="text"
            className="p-5"
            placeholder="Email Address"
            {...register("email")}
          />
          <Input
            type="password"
            className="p-5"
            placeholder="Password"
            {...register("password")}
          />

          <div className="flex w-full items-center justify-between">
            <div className="flex items-center gap-2">
              {/* TODO: useshadcn comp */}
              <input type="checkbox" id="remember" />
              <label htmlFor="remember">Remember Me</label>
            </div>

            <Link href="/forget-password">Forgot Password?</Link>
          </div>

          <Button className="w-full p-5 mt-5 cursor-pointer" type="submit">
            Sign In
          </Button>
        </form>

        <div className="flex items-center w-full px-10 gap-5">
          <div className="flex-1">
            <Separator />
          </div>

          <p className="text-xs whitespace-nowrap">OR</p>

          <div className="flex-1">
            <Separator />
          </div>
        </div>

        <Button className="w-full p-5 cursor-pointer">
          Sign in with Google
        </Button>
        <Button className="w-full p-5 cursor-pointer">
          Sign in with Apple
        </Button>
        <div className="flex items-center justify-center mt-5 gap-1">
          <p>Don't have an account? </p>

          <Link href="/signup" className="cursor-pointer underline">
            Sign Up
          </Link>
        </div>
      </div>
    </div>
  );
};

export default SignInPage;
