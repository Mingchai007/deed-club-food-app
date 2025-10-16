"use client"

interface OrderTabsProps {
  activeTab: string
  onTabChange: (tab: string) => void
}

export function OrderTabs({ activeTab, onTabChange }: OrderTabsProps) {
  const tabs = [
    { id: "all", label: "รายการที่สั่งทั้งหมด" },
    { id: "by-person", label: "รายการตามผู้สั่ง" },
    { id: "by-status", label: "สถานะการสั่ง" },
  ]

  return (
    <div className="flex gap-6 mb-6 overflow-x-auto">
      {tabs.map((tab) => (
        <button
          key={tab.id}
          onClick={() => onTabChange(tab.id)}
          className={`pb-3 text-sm whitespace-nowrap transition-colors relative ${
            activeTab === tab.id ? "text-primary font-medium" : "text-muted-foreground"
          }`}
        >
          {tab.label}
          {activeTab === tab.id && <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary" />}
        </button>
      ))}
    </div>
  )
}
