"use client"

import Image from "next/image"
import { Button } from "./ui/button"

interface PersonOrderCardProps {
    order: {
        id: number
        time: string
        dishName: string
        orderedBy: string
        options: string[]
        price: number
        quantity: number
        status: "pending" | "waiting" | "completed" | "completed-green"
        statusText: string
        image: string
    }
}

export function OrderList({ order }: PersonOrderCardProps) {
    const statusColors = {
        pending: "bg-[#FFE9D1]",
        waiting: "bg-[#FFEFC7]",
        completed: "bg-[#C4DEFF]",
        "completed-green": "bg-[#D6FFCE]",
    }

    const statusButtonColors = {
        pending: "bg-orange-500 hover:bg-orange-600 text-white",
        waiting: "bg-yellow-500 hover:bg-yellow-600 text-white",
        completed: "bg-blue-500 hover:bg-blue-600 text-white",
        "completed-green": "bg-green-500 hover:bg-green-600 text-white",
    }

    return (
        <div className={`rounded-lg p-4 ${statusColors[order.status]} flex gap-3 w-full max-w-[371px] h-[122px] `}>
            <div className="flex-1 flex flex-col justify-between min-w-0">
                <div>
                    <div className="flex justify-between items-center">
                        <div className="text-[10px] text-foreground">สั่งเมื่อ {order.time} น</div>
                        <div className="text-[11px] text-foreground">ผู้สั่ง: {order.orderedBy}</div>
                    </div>
                    <h3 className="text-[14px] font-bold text-foreground mb-1 line-clamp-1">{order.dishName}</h3>

                    <ul className="text-[11px] font-normal text-gray-600 space-y-0">
                        {order.options.slice(0, 2).map((option, index) => (
                            <li key={index} className="flex items-center gap-1">
                                <span className="w-1 h-1 rounded-full bg-gray-400 flex-shrink-0" />
                                <span className="truncate">{option}</span>
                            </li>
                        ))}
                    </ul>
                </div>

                <div className="flex items-center justify-between gap-3">
                    <div className="text-[12px] font-bold text-foreground">ราคา {order.price} บาท</div>
                    <div className="text-[12px] text-foreground">จำนวน {order.quantity}</div>
                </div>
            </div>

            <div className="flex-shrink-0 flex flex-col gap-1 items-end">
                <Image
                    src={order.image || "/placeholder.svg"}
                    alt={order.dishName}
                    width={80}
                    height={80}
                    className="rounded-lg object-cover w-[80px] h-[80px]"
                />
                <Button size="sm" className={`${statusButtonColors[order.status]} rounded-md px-2 text-[10px] font-medium w-[80px] h-[30px] flex items-center justify-center leading-tight mt-2`}>
                    {order.statusText}
                </Button>
            </div>
        </div>
    )
}