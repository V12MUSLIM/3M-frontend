import Footer from "@/components/sections/footer"
import NavigationBar from "@/components/ui/navigationBar"
import MobileNavBar from "@/components/ui/mobileNavBar"

export default function StoreLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <div className="flex min-h-screen flex-col gap-2">
      <header>
        <div className="hidden md:block">
          <NavigationBar />
        </div>

        <div className="md:hidden">
          <MobileNavBar />
        </div>
      </header>

      <main className="flex-1">
        {children}
      </main>

      <Footer />
    </div>
  )
}