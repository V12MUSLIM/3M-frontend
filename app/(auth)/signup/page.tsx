"use client"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import Link from "next/link"
import Image from "next/image"
import { SubmitHandler, useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { signUpSchema } from "@/schema/signUpSchema"

interface FromFileds {
  name: string
  email: string
  password: string
  //country: string
  //city: string
  //stretAddress: string
}
export default function SignupPage() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FromFileds>({
    resolver: zodResolver(signUpSchema),
  })
  const onSubmit: SubmitHandler<FromFileds> = (data) => {
    console.log(data)
  }
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-6 p-4 lg:flex-row">
      <div className="flex w-full flex-col items-center lg:flex-2 xl:flex-3">
        <h1 className="text-4xl font-heading md:text-5xl">Create an account</h1>

        <Card className="mt-4 w-full max-w-lg md:max-w-2xl">
          <CardHeader>
            <CardTitle>create your account</CardTitle>
            <CardDescription>
              Enter your email below to create your account
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit(onSubmit)} id="signup-form">
              <div className="flex flex-col gap-6">
                <div className="grid gap-2">
                  <Label htmlFor="email">Name</Label>
                  <Input
                    {...register("name")}
                    id="name"
                    type="text"
                    placeholder="John Doe"

                    className={errors.name ? "border-red-500" : ""}
                  />
                  <p className="text-sm text-red-500">{errors.name?.message}</p>
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="email">Email</Label>
                  <Input
                    {...register("email")}
                    id="email"
                    type="email"
                    placeholder="m@example.com"

                    className={errors.email ? "border-red-500" : ""}
                  />
                  {errors.email && (
                    <p className="text-sm text-red-500">
                      {errors.email?.message}
                    </p>
                  )}
                </div>
                <div className="grid gap-2">
                  <div className="flex items-center">
                    <Label htmlFor="password">Password</Label>
                  </div>
                  <Input
                    {...register("password")}
                    id="password"
                    type="password"
                  />
                  {errors.password && (
                    <p className="text-sm text-red-500">
                      {errors.password?.message}
                    </p>
                  )}
                </div>
              </div>
            </form>
          </CardContent>
          <CardFooter className="flex-col gap-2">
            <Button type="submit" className="w-full" form="c">
              Signup
            </Button>
            <Button variant="neutral" className="w-full">
              Signup with Google
            </Button>
            <div className="mt-4 text-center text-sm">
              already have an account?
              <Link href="/login" className="ml-1 underline underline-offset-4">
                Log in
              </Link>
            </div>
          </CardFooter>
        </Card>
      </div>
      <div className="hidden flex-2 justify-start lg:flex">
        <Image
          src="/signupPage(3).png"
          width={600}
          height={600}
          alt="a groub of people welcoming a new friend"
        />
      </div>
    </main>
  )
}
