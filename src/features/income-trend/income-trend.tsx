import { IncomeTrendChart } from "./income-trend-chart";

export function IncomeTrend() {
  return (
    <section className="lg:flex-2 h-80 lg:h-full max-h-full p-6 rounded-xl flex flex-col gap-4 bg-white border border-gray-100">
      <h2 className="text-2xl font-semibold text-gray-800 text-center leading-tight">
        Доходы
      </h2>
      <IncomeTrendChart />
    </section>
  );
}
