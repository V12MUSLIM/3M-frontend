"use client"
import { Button } from "./button"
import { ShoppingCart, Heart, Search, User } from "lucide-react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Input } from "./input"
export default function NavigationBar() {
  const navItems = [
    {
      title: "Home",
      path: "/",
    },
    {
      title: "Categories",
      path: "/categories",
    },
    {
      title: "About",
      path: "/about",
    },
  ]
  const pathname = usePathname()
  return (
    <div className="flex w-full items-center justify-between gap-4 border-b-2 p-4">
      <div className="flex flex-row items-center gap-3">
       
        {navItems.map((item) => {
          return (
            <Link key={item.title} href={item.path}>
              <Button variant={pathname === item.path ? "default" : "neutral"}>
                {item.title}
              </Button>
            </Link>
          )
        })}
      </div>
      <div className="flex flex-row gap-6">
        <div className="relative flex items-center overflow-hidden rounded-base border-2 border-border">
          <Input className="border-0 pl-10" />
          <Search
            strokeWidth={4}
            className="absolute left-2 h-4 w-4 text-violet-500"
          />
        </div>
        <div className="flex flex-row gap-3">
          <Button size="icon" variant="neutral">
            <Heart className="h-4 w-4" />
          </Button>
          <Button size="icon" variant="neutral">
            <User className="h-4 w-4" />
          </Button>
          <Button size="icon">
            <ShoppingCart className="h-4 w-4" />
          </Button>
          <Link href={"/login"}>
            {" "}
            <Button>Login</Button>
          </Link>
        </div>
      </div>
    </div>
  )
}
