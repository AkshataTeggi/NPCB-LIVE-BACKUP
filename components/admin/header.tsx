import { Search } from "./search"
import { Profile } from "./profile"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export function Header() {
  return (
    <header className="bg-background border-b">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
            <Link href="/admin" className="flex-shrink-0">
              <span className="text-2xl font-bold text-primary">AdminDash</span>
            </Link>
            <nav className="hidden md:block ml-10">
              <div className="flex items-baseline space-x-4">
                <Button variant="ghost" asChild>
                  <Link href="/admin">Dashboard</Link>
                </Button>
                <Button variant="ghost" asChild>
                  <Link href="/admin/users">Users</Link>
                </Button>
                <Button variant="ghost" asChild>
                  <Link href="/admin/analytics">Analytics</Link>
                </Button>
                <Button variant="ghost" asChild>
                  <Link href="/admin/settings">Settings</Link>
                </Button>
              </div>
            </nav>
          </div>
          <div className="flex items-center">
            <Search />
            <Profile />
          </div>
        </div>
      </div>
    </header>
  )
}

