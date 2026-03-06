"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { useCalculatorStore } from "@/store/useCalculatorStore"
import { Ticket, X, Plus } from "lucide-react"
import { useState } from "react"

export function DiscountPanel() {
  const {
    isSkMembership,
    toggleSkMembership,
    coupons,
    addCoupon,
    removeCoupon
  } = useCalculatorStore()

  const [customAmount, setCustomAmount] = useState("")

  const handleAddCustomCoupon = () => {
    const amount = parseInt(customAmount.replace(/[^0-9]/g, ''))
    if (!isNaN(amount) && amount > 0) {
      addCoupon(amount, `직접입력 (${amount.toLocaleString()}원)`)
      setCustomAmount("")
    }
  }

  return (
    <Card className="border border-border shadow-none rounded-xl">

      <CardHeader className="pb-3">
        <CardTitle className="text-sm font-black text-foreground">🎟️ 할인 적용</CardTitle>
      </CardHeader>

      <CardContent className="flex flex-col gap-4">

        {/* SKT 멤버십 토글 */}
        <div className={`flex items-center justify-between gap-3 rounded-lg px-3 py-2.5 border transition-all duration-200 ${
          isSkMembership ? 'bg-[#FFF9D6] border-[#FFD600]' : 'bg-muted border-transparent'
        }`}>
          <div>
            <Label htmlFor="sk-toggle" className="text-xs font-bold text-foreground cursor-pointer block">
              📱 SKT 멤버십 10% 할인
            </Label>
            <p className="text-[10px] text-muted-foreground mt-0.5">음료 총액 10% 고정 할인 → 이후 쿠폰 적용</p>
          </div>
          <Switch
            id="sk-toggle"
            checked={isSkMembership}
            onCheckedChange={toggleSkMembership}
            className="data-[state=checked]:bg-[#3D3D3D] shrink-0"
          />
        </div>

        {/* 쿠폰 섹션 */}
        <div className="flex flex-col gap-2.5">
          <p className="text-xs font-black text-foreground flex items-center gap-1.5">
            <Ticket className="w-3.5 h-3.5 text-[#FFD600]" />
            모바일 쿠폰
          </p>

          {/* 퀵 버튼 */}
          <div className="grid grid-cols-2 gap-2">
            {[
              { icon: "📡", label: "KT 멤버십", amount: 500 },
              { icon: "🎟️", label: "기본 쿠폰", amount: 2000 },
            ].map(({ icon, label, amount }) => (
              <button
                key={label}
                onClick={() => addCoupon(amount, `${label}`)}
                className="flex items-center justify-between px-3 py-2.5 rounded-lg border border-border bg-card hover:border-[#FFD600] hover:bg-accent transition-all text-left group"
              >
                <div className="flex items-center gap-1.5">
                  <span className="text-sm">{icon}</span>
                  <span className="text-[11px] font-semibold text-foreground">{label}</span>
                </div>
                <span className="text-[10px] font-black text-black bg-[#FFD600] px-1.5 py-0.5 rounded">
                  -{amount.toLocaleString()}
                </span>
              </button>
            ))}
          </div>

          {/* 직접 입력 */}
          <div className="flex gap-2">
            <Input
              type="number"
              placeholder="금액 직접 입력 (원)"
              className="h-9 text-xs bg-muted border-0 focus-visible:ring-1 focus-visible:ring-[#FFD600] rounded-lg"
              value={customAmount}
              onChange={(e) => setCustomAmount(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleAddCustomCoupon()}
            />
            <Button
              onClick={handleAddCustomCoupon}
              size="sm"
              className="h-9 bg-[#FFD600] hover:bg-[#F0C800] text-black font-black rounded-lg px-3 shrink-0 gap-1 shadow-none border-0"
            >
              <Plus className="w-3.5 h-3.5" />
              추가
            </Button>
          </div>

          {/* 적용된 쿠폰 목록 */}
          {coupons.length > 0 && (
            <div className="bg-muted rounded-lg p-2.5 flex flex-col gap-1.5">
              <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-wide">적용된 쿠폰 ({coupons.length})</p>
              {coupons.map((coupon) => (
                <div key={coupon.id} className="flex items-center justify-between bg-card rounded-md px-2.5 py-2 border border-border">
                  <div className="flex items-center gap-1.5">
                    <div className="w-1.5 h-1.5 rounded-full bg-[#FFD600] shrink-0" />
                    <span className="text-xs text-foreground font-medium">{coupon.name}</span>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <span className="text-xs font-black text-foreground">-{coupon.amount.toLocaleString()}원</span>
                    <button onClick={() => removeCoupon(coupon.id)} className="text-muted-foreground hover:text-destructive transition-colors">
                      <X className="w-3 h-3" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

      </CardContent>
    </Card>
  )
}
