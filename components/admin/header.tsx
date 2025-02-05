import { Search } from "./search"
import { Profile } from "./profile"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export function Header() {
  return (
    <header className="bg-green-50 border-b shadow-2xl shadow-green-100 py-2">
      <div className="  mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex flex-1 items-center px-4">
            <div className="flex-grow flex items-center transition-all duration-300 py-2">
              <Link href="/admin">
                <img className="h-16 cursor-pointer" src="/npcb_logo.png" alt="NPCB Logo" />
              </Link>
            </div>
            <div className="flex flex-1 items-center">
              <Search />
            </div>
            <nav className="hidden md:block ml-10">
              <div className="flex items-baseline space-x-4">
                <Button variant="ghost" asChild>
                  <Link href="/admin">Dashboard</Link>
                </Button>
                <Button variant="ghost" asChild>
                  <Link href="/admin/users">RFQ</Link>
                </Button>
                <Button variant="ghost" asChild>
                  <Link href="/admin/analytics">Messages</Link>
                </Button>
                <Button variant="ghost" asChild>
                  <Link href="/admin/settings">Settings</Link>
                </Button>
              </div>
            </nav>
          </div>
          <div className="flex items-center py-8">

            <Profile />
          </div>
        </div>
      </div>
    </header>
  )
}

