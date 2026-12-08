"use client";

import Link from "next/link";
import { useForm } from "react-hook-form";

interface LoginRequestType {
  email: string,
  password: string,
}

export default function LoginForm() {
    const { register, handleSubmit } = useForm({
        defaultValues: {
            email: "tharath@gmail.com",
            password: "12345678",
        },
    });

  const onHandleLoginForm = async (e : LoginRequestType) => {
    console.log(`=========> OutPut here :`, e);
    try {
      const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(e)
      })

      if (response.ok) {
        const responseData = await response.json()

        console.log("=== UserLoginData: ", responseData);
        
        return responseData;
      }

    } catch (error) {
      console.log(error)
    }
  }

    return (
        <div className="w-full max-w-md mx-auto rounded-2xl border border-border/70 bg-card p-6 shadow-xs sm:p-8">
            <div className="mb-6 text-center">
                <h1 className="text-2xl font-bold tracking-tight text-foreground">
                    Login to your account
                </h1>
                <p className="mt-1 text-sm text-muted-foreground">
                    Enter your details below to login
                </p>
            </div>

            <form action="" className="flex flex-col gap-4" onClick={handleSubmit(onHandleLoginForm)}>

                <div className="flex flex-col gap-1.5">
                    <label
                        htmlFor="email"
                        className="text-sm font-medium text-foreground"
                    >
                        Email
                    </label>
                    <input
                        id="email"
                        type="email"
                        placeholder="name@example.com"
                        className="h-10 w-full rounded-lg border border-input bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                        // get input from username
                        {...register("email")}
                    />
                </div>

                <div className="flex flex-col gap-1.5">
                    <label
                        htmlFor="password"
                        className="text-sm font-medium text-foreground"
                    >
                        Password
                    </label>
                    <input
                        id="password"
                        type="password"
                        placeholder="••••••••"
                        className="h-10 w-full rounded-lg border border-input bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                        // get input from username
                        {...register("password")}
                    />
                </div>
                <button
                    type="submit"
                    className="mt-2 h-10 w-full rounded-lg bg-primary px-4 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90 cursor-pointer"
                    onClick={handleSubmit(onHandleLoginForm)}
                >
                    Login 
                </button>
            </form>

            <p className="mt-4 text-center text-sm text-muted-foreground">
                Don't have an account?{" "}
                <Link
                    href="/register"
                    className="font-medium text-primary hover:underline"
                >
                    Register sin ah poy
                </Link>
            </p>
        </div>
    );
}
