import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Pencil } from "lucide-react"

export function Header() {
  return (
    <header className="bg-black border-b border-border sticky top-0 z-50">
      <div className="flex items-center justify-between px-4 py-3">
        <div className="flex items-center gap-2">
          <div className="relative w-24 h-9">
            <Image src="/deed-club-logo.png" alt="DEED CLUB" fill className="object-contain" />
          </div>
        </div>

        <div className="flex items-center gap-2">
          <Button variant="ghost" size="sm" className="text-white rounded-full px-4">
            ชื่อลูกค้า: คิน
            <Pencil className="w-4 h-4 mr-1" />
          </Button>
          <Button size="sm" className="w-14 h-9 bg-[#FF6B7A] hover:bg-[#FF5565] text-white text-[12px] font-bold rounded-sm px-4">
            โต๊ะ A5
          </Button>
        </div>
      </div>
    </header>
  )
}
