"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { Button } from "@/components/ui/button"
import { useCalculatorStore } from "@/store/useCalculatorStore"
import { RotateCcw } from "lucide-react"

export function ResultSummary() {
  const {
    getTotalDrinkPrice,
    getTotalCouponDiscount,
    getMembershipDiscount,
    getFinalPrice,
    resetCalculator
  } = useCalculatorStore()

  const totalDrink = getTotalDrinkPrice()
  const totalCoupon = getTotalCouponDiscount()
  const membershipDiscount = getMembershipDiscount()
  const finalPrice = getFinalPrice()
  const hasSelectedDrinks = totalDrink > 0
  const totalSaved = totalDrink - finalPrice
  const discountRate = totalDrink > 0 ? Math.round((totalSaved / totalDrink) * 100) : 0

  return (
    <Card className="border border-border shadow-none rounded-xl overflow-hidden">

      {/* 다크 차콜 헤더 */}
      <div className="bg-[#3D3D3D] px-4 py-3 flex items-center justify-center gap-2">
        <div className="bg-[#FFD600] rounded-md w-6 h-6 flex items-center justify-center shrink-0">
          <span className="text-black font-black text-xs">M</span>
        </div>
        <h2 className="text-sm font-black text-white tracking-wider uppercase">계산 결과</h2>
      </div>

      {/* 옐로우 포인트 라인 */}
      <div className="h-1 bg-[#FFD600]" />

      <CardContent className="pt-4 flex flex-col gap-3">

        {/* 내역 rows */}
        <div className="flex flex-col gap-2.5">
          <div className="flex items-center justify-between">
            <span className="text-xs text-muted-foreground">선택된 음료 총액</span>
            <span className="text-sm font-bold text-foreground">{totalDrink.toLocaleString()}원</span>
          </div>

          <div className="flex items-center justify-between">
            <span className="text-xs text-muted-foreground">SKT 멤버십 (음료총액 × 10%)</span>
            <span className="text-sm font-bold text-foreground">-{membershipDiscount.toLocaleString()}원</span>
          </div>

          <div className="flex items-center justify-between">
            <span className="text-xs text-muted-foreground">모바일 쿠폰 할인</span>
            <span className="text-sm font-bold text-foreground">-{totalCoupon.toLocaleString()}원</span>
          </div>

        </div>

        <Separator />

        {/* 최종 결제 금액 - 옐로우 박스 */}
        <div className="bg-[#FFD600] rounded-xl px-4 py-5 flex flex-col items-center gap-1.5">
          <p className="text-[10px] font-black text-black tracking-widest uppercase">최종 결제 금액</p>
          <div className="flex items-end gap-1">
            <span className="text-4xl font-black text-black tabular-nums leading-none">
              {finalPrice.toLocaleString()}
            </span>
            <span className="text-xl font-black text-black pb-0.5">원</span>
          </div>
          {hasSelectedDrinks && totalSaved > 0 && (
            <div className="mt-1 bg-[#3D3D3D] text-[#FFD600] text-[10px] font-black px-3 py-1 rounded-full">
              💰 {totalSaved.toLocaleString()}원 절약!
            </div>
          )}
        </div>

        {/* 통계 3칸 */}
        {hasSelectedDrinks && (
          <div className="grid grid-cols-3 gap-1.5">
            {[
              { label: "원가", value: `${totalDrink.toLocaleString()}원` },
              { label: "총 할인", value: `${(totalCoupon + membershipDiscount).toLocaleString()}원` },
              { label: "할인율", value: `${discountRate}%` },
            ].map(({ label, value }) => (
              <div key={label} className="bg-muted rounded-lg py-2 px-1 text-center">
                <p className="text-[9px] font-bold text-muted-foreground uppercase">{label}</p>
                <p className="text-[11px] font-black text-foreground mt-0.5">{value}</p>
              </div>
            ))}
          </div>
        )}

        {/* 초기화 버튼 */}
        <Button
          variant="outline"
          size="sm"
          className="w-full h-9 text-xs font-bold border-border text-muted-foreground hover:bg-[#3D3D3D] hover:text-white hover:border-[#3D3D3D] rounded-lg transition-all gap-1.5"
          onClick={resetCalculator}
          disabled={!hasSelectedDrinks}
        >
          <RotateCcw className="w-3.5 h-3.5" />
          초기화 하기
        </Button>

      </CardContent>
    </Card>
  )
}
