"use client"

import { useState } from "react"
import Image from "next/image"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Checkbox } from "@/components/ui/checkbox"
import { Plus, Minus } from "lucide-react"

interface FoodOption {
  id: string
  label: string
  value: string
  checked?: boolean
  type?: "radio" | "checkbox"
  price?: number
}

interface MenuItem {
  id: number
  name: string
  description: string
  price: number
  image: string
  options: FoodOption[]
  addons?: FoodOption[]
  quantity?: number
}

interface MenuItemCardProps {
  item: MenuItem
}

export function MenuItemCard({ item }: MenuItemCardProps) {
  const [selectedOption, setSelectedOption] = useState(
    item.options.find((opt) => opt.checked)?.value || item.options[0]?.value || "",
  )
  const [quantity, setQuantity] = useState(item.quantity || 0)
  const [notes, setNotes] = useState("")

  const hasQuantity = item.quantity !== undefined && item.quantity > 0

  return (
    <Card className="p-4 bg-card border border-border rounded-xl shadow-xl">
      <div className="flex gap-3">
        <div className="relative w-24 h-24 flex-shrink-0 rounded-lg overflow-hidden">
          <Image
            src={item.image || "/placeholder.svg?height=96&width=96&query=Thai food dish"}
            alt={item.name}
            fill
            className="object-cover"
          />
        </div>

        <div className="flex-1 min-w-0">
          <h3 className="font-bold text-foreground text-base leading-tight mb-1">{item.name}</h3>

          <p className="text-xs text-muted-foreground leading-relaxed mb-3 line-clamp-2">{item.description || "\u00A0"}</p>

          {item.addons && item.addons.length > 0 && (
            <div className="mb-3 space-y-2">
              {item.addons.map((addon) => (
                <div key={addon.id} className="flex items-center space-x-2">
                  <Checkbox id={`addon-${item.id}-${addon.id}`} className="border-muted-foreground" />
                  <Label
                    htmlFor={`addon-${item.id}-${addon.id}`}
                    className="text-xs font-normal cursor-pointer text-foreground"
                  >
                    {addon.label} {addon.price && `(+${addon.price} บาท)`}
                  </Label>
                </div>
              ))}
            </div>
          )}

          {item.options.length > 0 && (
            <RadioGroup value={selectedOption} onValueChange={setSelectedOption} className="mb-3">
              <div className="grid grid-cols-2 gap-2">
                {item.options.map((option) => (
                  <div key={option.id} className="flex items-center space-x-2">
                    <RadioGroupItem
                      value={option.value}
                      id={`menu-${item.id}-${option.id}`}
                      className="border-primary text-primary"
                    />
                    <Label htmlFor={`menu-${item.id}-${option.id}`} className="text-xs font-normal cursor-pointer">
                      {option.label}
                    </Label>
                  </div>
                ))}
              </div>
            </RadioGroup>
          )}

          {item.options.length > 0 && (
            <Input
              placeholder="รายละเอียดเพิ่มเติม(ถ้ามี)"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className="text-xs h-8 mb-3 bg-background border-border"
            />
          )}

          <div className="flex items-center justify-between">
            <span className="font-bold text-foreground">ราคา {item.price} บาท</span>

            {hasQuantity ? (
              <div className="flex items-center gap-2">
                <Button
                  size="icon"
                  variant="outline"
                  className="h-7 w-7 rounded-full border-primary text-primary bg-transparent"
                  onClick={() => setQuantity(Math.max(0, quantity - 1))}
                >
                  <Minus className="w-3 h-3" />
                </Button>
                <span className="text-sm font-medium w-6 text-center">{quantity}</span>
                <Button
                  size="icon"
                  className="h-7 w-7 rounded-full bg-primary-button hover:bg-primary/90"
                  onClick={() => setQuantity(quantity + 1)}
                >
                  <Plus className="w-3 h-3 text-primary" />
                </Button>
              </div>
            ) : (
              <Button size="icon" className="h-8 w-8 rounded-full bg-primary-button hover:bg-primary/90">
                <Plus className="w-4 h-4 text-primary" />
              </Button>
            )}
          </div>
        </div>
      </div>
    </Card>
  )
}
