"use client"

import { Icon } from "@iconify/react"
import { Button } from "@/components/ui/button"

export function BottomNav() {
  const navItems = [
    { icon: "mdi:food-ramen", label: "เมนู", active: true },
    { icon: "mdi:clipboard-text-outline", label: "รายการสั่งซื้อ", active: false },
    { icon: "mdi:receipt-text-outline", label: "เช็คบิล", active: false },
    { icon: "mdi:bell-ring-outline", label: "เรียกพนักงาน", active: false },
  ]

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-card border-t border-border z-50">
      <div className="grid grid-cols-4">
        {navItems.map((item, index) => (
          <Button
            key={index}
            variant="ghost"
            className={`flex flex-col items-center gap-1 h-auto py-3 rounded-none ${
              item.active ? "text-primary" : "text-muted-foreground"
            }`}
          >
            <Icon icon={item.icon} className="w-5 h-5" />
            <span className="text-xs">{item.label}</span>
          </Button>
        ))}
      </div>
    </nav>
  )
}