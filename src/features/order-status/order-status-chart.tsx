"use client";
import { DefaultLegendContent, Legend, Pie, PieChart, Sector } from "recharts";

export function OrderStatusChart() {
  const data = [
    { name: "Завершённые", value: 16, color: "#10B981" },
    { name: "В работе", value: 7, color: "#3B82F6" },
    { name: "В очереди", value: 4, color: "#F59E0B" },
  ];

  return (
    <PieChart data={data} className="flex-1" responsive>
      <Pie
        cx="50%"
        cy="50%"
        innerRadius="60%"
        outerRadius="100%"
        dataKey="value"
        shape={({ payload, ...props }) => (
          <Sector {...props} fill={payload?.color} />
        )}
      />
      <Legend
        wrapperStyle={{ paddingTop: 16 }}
        content={(props) => (
          <DefaultLegendContent
            {...props}
            payload={data.map((item) => ({
              id: item.name,
              type: "square",
              value: item.name,
              color: item.color,
            }))}
          />
        )}
      />
    </PieChart>
  );
}
