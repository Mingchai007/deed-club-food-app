"use client"

import { useState } from "react"
import Image from "next/image"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Label } from "@/components/ui/label"
import { Minus, Plus, Trash2 } from "lucide-react"

interface FoodOption {
  id: string
  label: string
  value: string
  checked?: boolean
}

interface FoodItem {
  id: number
  name: string
  description: string
  price: number
  image: string
  options: FoodOption[]
}

interface FoodCardProps {
  item: FoodItem
}

export function FoodCard({ item }: FoodCardProps) {
  const [quantity, setQuantity] = useState(1)
  const [selectedOption, setSelectedOption] = useState(
    item.options.find((opt) => opt.checked)?.value || item.options[0]?.value || "",
  )

  const handleIncrement = () => setQuantity((prev) => prev + 1)
  const handleDecrement = () => setQuantity((prev) => Math.max(1, prev - 1))

  return (
    <Card className="p-4 bg-card border border-border rounded-xl">
      <div className="flex gap-3">
        <div className="relative w-24 h-24 flex-shrink-0 rounded-lg overflow-hidden">
          <Image src={item.image || "/placeholder.svg"} alt={item.name} fill className="object-cover" />
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2 mb-2">
            <h3 className="font-bold text-foreground text-base leading-tight">{item.name}</h3>
            {item.id === 3 && (
              <Button variant="ghost" size="icon" className="h-6 w-6 text-destructive flex-shrink-0">
                <Trash2 className="w-4 h-4" />
              </Button>
            )}
          </div>

          {item.description && (
            <p className="text-xs text-muted-foreground leading-relaxed mb-3 line-clamp-2">{item.description}</p>
          )}

          {item.options.length > 0 && (
            <RadioGroup value={selectedOption} onValueChange={setSelectedOption} className="mb-3">
              <div className="grid grid-cols-2 gap-2">
                {item.options.map((option) => (
                  <div key={option.id} className="flex items-center space-x-2">
                    <RadioGroupItem
                      value={option.value}
                      id={`${item.id}-${option.id}`}
                      className="border-primary text-primary"
                    />
                    <Label htmlFor={`${item.id}-${option.id}`} className="text-xs font-normal cursor-pointer">
                      {option.label}
                    </Label>
                  </div>
                ))}
              </div>
            </RadioGroup>
          )}

          {item.options.length > 0 && <p className="text-xs text-muted-foreground mb-3">*รายละเอียดเพิ่มเติม(ถ้ามี)</p>}

          <div className="flex items-center justify-between">
            <span className="font-bold text-foreground">ราคา {item.price} บาท</span>

            <div className="flex items-center gap-2  rounded-full px-2 py-1">
              <Button
                size="icon"
                // variant="outline"
                className="h-7 w-7 rounded-full bg-primary-button hover:bg-primary-button/70 text-primary"
                onClick={handleDecrement}
              >
                <Minus className="w-3 h-3" />
              </Button>
              <span className="text-sm font-medium w-6 text-center">{quantity}</span>
              <Button
                size="icon"
                className="h-7 w-7 rounded-full bg-primary-button hover:bg-primary-button/70 text-primary"
                onClick={handleIncrement}
              >
                <Plus className="w-3 h-3 text-primary" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </Card>
  )
}
