"use server";

import { fetchStats } from "./stats-api";
import { StatsCarousel } from "./stats-slider";

export async function Stats() {
  const stats = await fetchStats();
  const date = new Date();

  return (
    <section className="w-full mx-auto flex gap-4 flex-col">
      <h2 className="text-2xl font-semibold text-gray-800 leading-tight">
        Статистика за{" "}
        <strong className="capitalize font-semibold">
          {date.toLocaleDateString("ru-RU", { month: "long" })}
        </strong>
      </h2>
      <StatsCarousel stats={stats} />
    </section>
  );
}
