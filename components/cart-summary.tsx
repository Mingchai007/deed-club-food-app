import { Button } from "@/components/ui/button"

export function CartSummary() {
  return (
    <div className="fixed bottom-16 left-0 right-0 bg-card border-t border-border px-4 py-3 z-40">
      <div className="flex items-center justify-between mb-3">
        <span className="text-sm text-muted-foreground">จำนวนรวม 3 เมนู</span>
        <span className="text-sm font-medium">7 รายการ</span>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <Button variant="outline" className="rounded-md bg-transparent">
          สั่งเพิ่ม
        </Button>
        <Button className="bg-foreground hover:bg-foreground/90 text-background rounded-md">ยืนยัน</Button>
      </div>
    </div>
  )
}
