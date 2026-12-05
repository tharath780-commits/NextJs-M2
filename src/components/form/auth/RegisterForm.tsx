"use client";

import { redirect } from "next/navigation";
import Link from "next/link";
import { useForm } from "react-hook-form";

interface RegisterRequestType {
  username: string,
  phoneNumber: string,
  address: {
    addressLine1: string
    addressLine2: string
    road: string,
    linkAddress: string
  },
  email: string,
  password: string,
  confirmPassword: string,
  profile: string
}

export default function RegisterForm() {
    const { register, handleSubmit } = useForm({
        defaultValues: {
            username: "Roth",
            phoneNumber: "09123456789",
            address: {
                addressLine1: "123 Main St",
                addressLine2: " Apt 4B",
                road: " Main St",
                linkAddress: " https://www.google.com/maps/place/123+Main+St,+City,+Country",
            },
            email: "tharath@gmail.com",
            password: "12345678",
            confirmPassword: "12345678",
            profile: "https://i.pinimg.com/1200x/36/9d/8c/369d8c1a01f21c357fd77dd6538eaea5.jpg",
        },
    });

  const onHandleRegisterForm = async (e : RegisterRequestType) => {
    console.log(`=========> OutPut here :`, e);
    try {
      const response = await fetch('/api/auth/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(e)
      })

      if (response.ok) {
        const responseData = await response.json()

        console.log("=== UserRegisterData: ", responseData)
        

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
                    Create an Account
                </h1>
                <p className="mt-1 text-sm text-muted-foreground">
                    Enter your details below to register
                </p>
            </div>

            <form action="" className="flex flex-col gap-4" onClick={handleSubmit(onHandleRegisterForm)}>
                <div className="flex flex-col gap-1.5">
                    <label
                        htmlFor="username"
                        className="text-sm font-medium text-foreground"
                    >
                        Username
                    </label>
                    <input
                        id="username"
                        type="text"
                        placeholder="Enter your username"
                        className="h-10 w-full rounded-lg border border-input bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                        // get input from username
                        {...register("username")}
                    />
                </div>

                <div className="flex flex-col gap-1.5">
                    <label
                        htmlFor="phoneNumber"
                        className="text-sm font-medium text-foreground"
                    >
                        Phone Number
                    </label>
                    <input
                        id="phoneNumber"
                        type="text"
                        placeholder="Enter your phone number"
                        className="h-10 w-full rounded-lg border border-input bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                        // get input from username
                        {...register("phoneNumber")}
                    />
                </div>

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


                <div className="flex flex-col gap-1.5">
                    <label
                        htmlFor="confirmPassword"
                        className="text-sm font-medium text-foreground"
                    >
                        Confirm Password
                    </label>
                    <input
                        id="confirmPassword"
                        type="password"
                        placeholder="••••••••"
                        className="h-10 w-full rounded-lg border border-input bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                        // get input from username
                        {...register("confirmPassword")}
                    />
                </div>

                <button
                    type="submit"
                    className="mt-2 h-10 w-full rounded-lg bg-primary px-4 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90 cursor-pointer"
                    onClick={handleSubmit(onHandleRegisterForm)}
                >
                    Register
                </button>
            </form>

            <p className="mt-4 text-center text-sm text-muted-foreground">
                Already have an account?{" "}
                <Link
                    href="/login"
                    className="font-medium text-primary hover:underline"
                >
                    Login 
                </Link>
            </p>
        </div>
    );
}
