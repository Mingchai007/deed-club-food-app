"use client"

import { useState } from "react"

export function CategoryTabs() {
  const [activeTab, setActiveTab] = useState("all")

  const categories = [
    { id: "all", label: "เมนูทั้งหมด" },
    { id: "appetizer", label: "อาหารทานเล่น" },
    { id: "combo", label: "เมนูคู่" },
    { id: "fried", label: "เมนูทอด" },
    { id: "beverage", label: "เมนูเครื่องดื่ม" },
  ]

  return (
    <div className="overflow-x-auto bg-background border-b border-border">
      <div className="flex gap-6 px-4 py-3 min-w-max">
        {categories.map((category) => (
          <button
            key={category.id}
            onClick={() => setActiveTab(category.id)}
            className={`text-sm whitespace-nowrap pb-2 transition-colors relative ${
              activeTab === category.id ? "text-primary font-medium" : "text-muted-foreground hover:text-foreground"
            }`}
          >
            {category.label}
            {activeTab === category.id && <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary" />}
          </button>
        ))}
      </div>
    </div>
  )
}
