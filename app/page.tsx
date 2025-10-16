import { Header } from "@/components/header"
import { SearchBar } from "@/components/search-bar"
import { CategoryTabs } from "@/components/category-tabs"
import { MenuSection } from "@/components/menu-section"
import { BottomNav } from "@/components/bottom-nav"
import { ShoppingCart } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background pb-20">
      <Header />
      <SearchBar />
      <CategoryTabs />

      <main className="px-4 py-6">
        <MenuSection />
      </main>

      <Button
        size="icon"
        className="fixed bottom-24 right-4 h-10 w-10 rounded-full bg-primary-shopCart text-black hover:bg-primary/90 shadow-lg z-40"
      >
        <ShoppingCart className="w-6 h-6" />
        <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs font-bold rounded-full h-4 w-4 flex items-center justify-center">
          3
        </span>
      </Button>

      <BottomNav />
    </div>
  )
}
