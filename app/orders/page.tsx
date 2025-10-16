"use client"

import { useState } from "react"
import { Header } from "@/components/header"
import { BottomNav } from "@/components/bottom-nav"
import { OrderCard } from "@/components/order-card"
import { OrderTabs } from "@/components/order-tabs"
import { OrderList } from "@/components/order-list"

const orders = [
  {
    id: 1,
    time: "15:11",
    dishName: "ผัดกระเพราหมูสับ",
    orderedBy: "คิน",
    options: ["เผ็ดปกติ", "เผ็ดน้อย"],
    price: 100,
    quantity: 1,
    status: "pending" as const,
    statusText: "ออเดอร์ใหม่",
    image: "/thai-basil-pork.png",
  },
  {
    id: 2,
    time: "15:11",
    dishName: "ผัดกระเพราหมูสับ",
    orderedBy: "คิน",
    options: ["เผ็ดปกติ", "เผ็ดน้อย"],
    price: 100,
    quantity: 1,
    status: "waiting" as const,
    statusText: "ระหว่างเตรียม",
    image: "/thai-basil-pork.png",
  },
  {
    id: 3,
    time: "15:11",
    dishName: "ผัดกระเพราหมูสับ",
    orderedBy: "คิน",
    options: ["เผ็ดปกติ", "เผ็ดน้อย"],
    price: 100,
    quantity: 1,
    status: "completed" as const,
    statusText: "เสร็จแล้ว",
    image: "/thai-basil-pork.png",
  },
  {
    id: 4,
    time: "15:11",
    dishName: "ผัดกระเพราหมูสับ",
    orderedBy: "คิน",
    options: ["เผ็ดปกติ", "เผ็ดน้อย"],
    price: 100,
    quantity: 1,
    status: "completed-green" as const,
    statusText: "เสิร์ฟแล้ว",
    image: "/thai-basil-pork.png",
  },
]

export default function OrdersPage() {
  const [activeTab, setActiveTab] = useState("all")

  const totalItems = orders.length
  const totalPrice = orders.reduce((sum, order) => sum + order.price * order.quantity, 0)

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="container mx-auto px-4 py-4 max-w-2xl pb-24">
        <h1 className="text-xl font-bold text-foreground mb-4 border-l-4 border-primary pl-3">รายการที่สั่ง</h1>

        <OrderTabs activeTab={activeTab} onTabChange={setActiveTab} />

        {activeTab === "all" && (
          <div className="space-y-3 mt-4 mb-4">
            {orders.map((order) => (
              <OrderCard key={order.id} order={order} />
            ))}
          </div>
        )}

        {/* แท็บรายการตามผู้สั่ง */}
        {activeTab === "by-person" && (
          <div className="space-y-6 mt-4 mb-4 -mx-4">
            {Object.entries(
              orders.reduce((acc, order) => {
                if (!acc[order.orderedBy]) acc[order.orderedBy] = []
                acc[order.orderedBy].push(order)
                return acc
              }, {} as Record<string, typeof orders>)
            ).map(([person, personOrders]) => {
              const personTotal = personOrders.reduce((sum, o) => sum + o.price * o.quantity, 0)
              return (
                <div key={person} className="space-y-3 -mt-3">
                  <div className="bg-[#747474] px-4 py-1 font-medium text-sm text-white text-center">
                    ผู้สั่ง : {person}
                  </div>
                  <div className="px-4 space-y-3">
                    {personOrders.map((order) => (
                      <OrderList key={order.id} order={order} />
                    ))}
                  </div>
                  <div className="px-4 py-2 text-right font-bold mx-4 rounded">
                    ยอดรวมทั้งหมด {personTotal.toLocaleString("th-TH", { minimumFractionDigits: 2 })} บาท
                  </div>
                </div>
              )
            })}
          </div>
        )}

        {/* แท็บสถานะการสั่ง */}
        {activeTab === "by-status" && (
          <div className="space-y-3 mt-4 mb-4">
            <p className="text-muted-foreground">แท็บนี้กำลังพัฒนา</p>
          </div>
        )}
      </main>

      {activeTab !== "by-person" && activeTab !== "by-status" && (
        <div className="fixed bottom-14 left-0 right-0 bg-card-footer p-4 flex justify-between items-center shadow-lg h-16">
          <span className="text-[12px] text-white font-bold">รายการทั้งหมด {totalItems} รายการ</span>
          <span className="text-[16px] font-extrabold text-white">
            รวมราคา {totalPrice.toLocaleString("th-TH", { minimumFractionDigits: 2 })} บาท
          </span>
        </div>
      )}

      <BottomNav />
    </div>
  )
}
