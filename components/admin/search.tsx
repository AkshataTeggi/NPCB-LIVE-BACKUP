import { SearchIcon } from "lucide-react"
import { Input } from "@/components/ui/input"

export function Search() {
  return (
    <div className="relative w-full">
      <SearchIcon className="absolute left-2 top-1/2 h-4  -translate-y-1/2 text-muted-foreground" />
      <Input type="search" placeholder="Search..." className="w-full pl-8" />
    </div>
  )
}

