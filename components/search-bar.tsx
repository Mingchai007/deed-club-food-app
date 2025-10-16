import { Search } from "lucide-react"
import { Input } from "@/components/ui/input"

export function SearchBar() {
  return (
    <div className="px-4 py-3 bg-card">
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
        <Input type="search" placeholder="ค้นหาเมนู" className="pl-10 bg-secondary border-1 border-search rounded-sm placeholder:text-[rgb(143, 144, 152)] font-medium" />
      </div>
    </div>
  )
}
