"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ScrollArea } from "@/components/ui/scroll-area"
import { useCalculatorStore } from "@/store/useCalculatorStore"
import { X, Search } from "lucide-react"
import { useState } from "react"
import { MEGA_COFFEE_MENU } from "@/lib/constants/menu"
import { Input } from "@/components/ui/input"

export function DrinkSelector() {
  const { drinks, addDrink, removeDrink } = useCalculatorStore()
  const [searchTerm, setSearchTerm] = useState("")

  const filteredMenu = MEGA_COFFEE_MENU.filter(item =>
    item.name.toLowerCase().includes(searchTerm.toLowerCase())
  )

  return (
    <Card className="border border-border shadow-none rounded-xl">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="text-sm font-black text-foreground flex items-center gap-2">
            🧋 음료 선택
            {drinks.length > 0 && (
              <span className="inline-flex items-center justify-center w-4 h-4 rounded-full bg-[#FFD600] text-black text-[10px] font-black">
                {drinks.length}
              </span>
            )}
          </CardTitle>
          {drinks.length > 0 && (
            <span className="text-[10px] text-muted-foreground">클릭하면 제거</span>
          )}
        </div>
      </CardHeader>

      <CardContent className="flex flex-col gap-3">
        {/* 선택된 음료 뱃지 */}
        <div className="flex flex-wrap gap-1.5 min-h-[28px]">
          {drinks.length === 0 ? (
            <p className="text-xs text-muted-foreground italic">선택된 음료가 없습니다.</p>
          ) : (
            drinks.map((drink, idx) => (
              <Badge
                key={`${drink.id}-${idx}`}
                className="px-2.5 py-1 gap-1 bg-[#FFD600] hover:bg-[#F0C800] text-black font-bold border-0 rounded-full text-[11px] cursor-pointer"
                onClick={() => removeDrink(idx)}
              >
                {drink.name}
                <X className="h-2.5 w-2.5" />
              </Badge>
            ))
          )}
        </div>

        {/* 검색창 */}
        <div className="relative">
          <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground pointer-events-none" />
          <Input
            type="text"
            placeholder="메뉴 검색..."
            className="pl-8 h-9 text-xs bg-muted border-0 rounded-lg focus-visible:ring-1 focus-visible:ring-[#FFD600]"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        {/* 메뉴 리스트 */}
        <ScrollArea className="h-[190px] rounded-lg border border-border">
          <div className="p-1.5 flex flex-col gap-0.5">
            {filteredMenu.map(item => (
              <button
                key={item.id}
                onClick={() => addDrink(item)}
                className="flex items-center justify-between px-3 py-2 rounded-md hover:bg-accent transition-colors text-left group"
              >
                <span className="text-xs text-foreground font-medium group-hover:font-semibold">
                  {item.name}
                </span>
                <span className="text-[11px] font-black text-black bg-[#FFD600] px-1.5 py-0.5 rounded shrink-0">
                  {item.price.toLocaleString()}원
                </span>
              </button>
            ))}
            {filteredMenu.length === 0 && (
              <p className="text-center text-xs text-muted-foreground py-5">
                검색 결과가 없습니다.
              </p>
            )}
          </div>
        </ScrollArea>
      </CardContent>
    </Card>
  )
}
