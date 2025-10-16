import { MenuItemCard } from "@/components/menu-item-card"

export function MenuSection() {
  const menuItems = [
    {
      id: 1,
      name: "ผัดกระเพราหมูสับ",
      description: "ผัดกระเพราหมูสับ ใส่พริกขี้หนูสด กระเทียม ใบกระเพรา ปรุงรสด้วยน้ำปลา น้ำตาล ซีอิ๊วขาว เสิร์ฟพร้อมไข่ดาว",
      price: 100,
      image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-4Ym7h09kJqZo4lTFmCSol4JNBH2s7b.png",
      addons: [
        { id: "egg-fried", label: "เพิ่มไข่ดาว", value: "egg-fried", price: 10 },
        { id: "egg-omelette", label: "เพิ่มไข่เจียว", value: "egg-omelette", price: 10 },
      ],
      options: [
        { id: "no-spicy", label: "ไม่เผ็ด", value: "no-spicy" },
        { id: "less-spicy", label: "เผ็ดน้อย", value: "less-spicy" },
        { id: "normal-spicy", label: "เผ็ดปกติ", value: "normal-spicy", checked: true },
        { id: "extra-spicy", label: "เผ็ดมาก", value: "extra-spicy" },
      ],
    },
    {
      id: 2,
      name: "กุ้งแช่น้ำปลา",
      description: "กุ้งสดแช่น้ำปลา รสจัดจ้าน เปรี้ยว เค็ม หวาน กลมกล่อม เสิร์ฟพร้อมผักสด",
      price: 200,
      image: "/thai-shrimp-in-fish-sauce.jpg",
      options: [],
      quantity: 5,
    },
    {
      id: 3,
      name: "ต้มยำทะเล",
      description: "ต้มยำทะเลรวม รสจัดจ้าน เปรี้ยว เค็ม เผ็ด กลมกล่อม ใส่กุ้ง ปลาหมึก หอย เห็ด มะเขือเทศ",
      price: 180,
      image: "/thai-seafood-tom-yum-soup.jpg",
      options: [
        { id: "soup", label: "น้ำซุป", value: "soup", checked: true },
        { id: "clear", label: "น้ำใส", value: "clear" },
        { id: "no-spicy", label: "ไม่เผ็ด", value: "no-spicy" },
        { id: "less-spicy", label: "เผ็ดน้อย", value: "less-spicy" },
        { id: "normal-spicy", label: "เผ็ดปกติ", value: "normal-spicy", checked: true },
        { id: "extra-spicy", label: "เผ็ดมาก", value: "extra-spicy" },
      ],
    },
    {
      id: 4,
      name: "น้ำเปล่า",
      description: "",
      price: 20,
      image: "/clear-water-bottle.png",
      options: [],
      quantity: 1,
    },
  ]

  return (
    <div>
      <h2 className="text-lg font-bold text-foreground mb-4 border-l-4 border-primary pl-3">เมนูทั้งหมด</h2>

      <div className="space-y-4">
        {menuItems.map((item) => (
          <MenuItemCard key={item.id} item={item} />
        ))}
      </div>
    </div>
  )
}
