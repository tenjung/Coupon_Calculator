import { DrinkSelector } from "@/components/DrinkSelector";
import { DiscountPanel } from "@/components/DiscountPanel";
import { ResultSummary } from "@/components/ResultSummary";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#F4F4F4]">

      {/* ===== 다크 차콜 헤더 (메가커피 브랜드) ===== */}
      <header className="bg-[#3D3D3D]">
        <div className="max-w-4xl mx-auto px-5 py-4 flex items-center gap-3">
          {/* M 로고 */}
          <div className="bg-[#FFD600] rounded-lg w-10 h-10 flex items-center justify-center shrink-0 shadow">
            <span className="text-black font-black text-lg leading-none">M</span>
          </div>
          {/* 텍스트 */}
          <div className="leading-tight">
            <p className="text-[10px] font-bold tracking-[0.2em] text-[#FFD600] uppercase">Mega MGC Coffee</p>
            <h1 className="text-xl font-black text-white tracking-tight">쿠폰 계산기</h1>
          </div>
          {/* 우측 태그 */}
          <div className="ml-auto hidden sm:flex items-center gap-1.5">
            <span className="text-[10px] text-[#999] border border-[#555] rounded px-2 py-0.5">BIG SIZE</span>
            <span className="text-[10px] text-[#999] border border-[#555] rounded px-2 py-0.5">2 SHOT</span>
          </div>
        </div>
      </header>

      {/* ===== 옐로우 서브배너 ===== */}
      <div className="bg-[#FFD600]">
        <div className="max-w-4xl mx-auto px-5 py-2 flex items-center justify-between">
          <p className="text-[11px] font-bold text-black">☕ 음료를 선택하고 쿠폰 · 멤버십 할인을 적용해보세요</p>
        </div>
      </div>

      {/* ===== 메인 컨텐츠 ===== */}
      <main className="max-w-4xl mx-auto px-4 py-5">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">

          {/* 좌측: 입력 패널 */}
          <section className="flex flex-col gap-4">
            <DrinkSelector />
            <DiscountPanel />
          </section>

          {/* 우측: 계산 결과 */}
          <section className="lg:sticky lg:top-5 h-fit">
            <ResultSummary />
          </section>

        </div>
      </main>

    </div>
  );
}
