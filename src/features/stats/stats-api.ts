import { IStat } from "./stats.type";

export async function fetchStats() {
  const stats: IStat[] = [
    {
      change: "+10%",
      title: "Доход",
      trend: "up",
      value: "$1000",
      iconUrl: "/icons/stats/income.png",
    },
    {
      change: "3",
      title: "Завершённые",
      trend: "up",
      value: "9",
      iconUrl: "/icons/stats/completed.png",
    },
    {
      change: "5",
      title: "Текущие",
      trend: "down",
      value: "4",
      iconUrl: "/icons/stats/active.png",
    },
    {
      change: "+0.1",
      title: "Рейтинг",
      trend: "up",
      value: "4.8",
      iconUrl: "/icons/stats/rating.png",
    },
  ];

  await new Promise((resolve) => {
    setTimeout(resolve, 1000);
  });

  return stats;
}
