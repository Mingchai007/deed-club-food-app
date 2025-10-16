import { Header } from "@/components/header"
import { FoodCard } from "@/components/food-card"
import { BottomNav } from "@/components/bottom-nav"
import { CartSummary } from "@/components/cart-summary"

export default function CartPage() {
  const menuItems = [
    {
      id: 1,
      name: "ผัดกระเพราหมูสับ",
      description: "ผัดกระเพราหมูสับ ใส่พริกขี้หนูสด กระเทียม ใบกระเพรา ปรุงรสด้วยน้ำปลา น้ำตาล ซีอิ๊วขาว เสิร์ฟพร้อมไข่ดาว",
      price: 100,
      image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-7M9WHpz0QWzn8euUq9GV4p530TBI8h.png",
      options: [
        { id: "spicy", label: "เผ็ดน้อย", value: "less-spicy" },
        { id: "normal", label: "ไม่เผ็ด", value: "not-spicy" },
        { id: "very-spicy", label: "เผ็ดปกติ", value: "normal-spicy", checked: true },
        { id: "extra-spicy", label: "เผ็ดมาก", value: "extra-spicy" },
      ],
    },
    {
      id: 2,
      name: "ผัดผักรวม",
      description: "ผัดผักรวมสด ๆ หลากหลายชนิด ปรุงรสกำลังดี เหมาะสำหรับผู้ที่รักสุขภาพ",
      price: 200,
      image: "/stir-fried-mixed-vegetables.jpg",
      options: [
        { id: "no-garlic", label: "ไม่ใส่", value: "no-garlic" },
        { id: "less-spicy", label: "เผ็ดน้อย", value: "less-spicy" },
        { id: "normal-spicy", label: "เผ็ดปกติ", value: "normal-spicy", checked: true },
        { id: "extra-spicy", label: "เผ็ดมาก", value: "extra-spicy" },
      ],
    },
    {
      id: 3,
      name: "น้ำเปล่าขวดเล็ก",
      description: "",
      price: 20,
      image: "/clear-water-bottle.png",
      options: [],
    },
  ]

  return (
    <div className="min-h-screen bg-background pb-32">
      <Header />

      <main className="px-4 py-6">
        <h2 className="text-lg font-bold text-foreground mb-4 border-l-4 border-primary pl-3">รายการที่สั่งหมด</h2>

        <div className="space-y-4">
          {menuItems.map((item) => (
            <FoodCard key={item.id} item={item} />
          ))}
        </div>
      </main>

      <CartSummary />
      <BottomNav />
    </div>
  )
}
