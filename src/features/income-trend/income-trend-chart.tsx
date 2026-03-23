"use client";
import { Line, LineChart, Tooltip, XAxis, YAxis } from "recharts";

export function IncomeTrendChart() {
  return (
    <LineChart
      className="flex-1"
      responsive
      data={[
        { month: "Июль", value: 1000 },
        { month: "Август", value: 3000 },
        { month: "Сентябрь", value: 2000 },
        { month: "Октябрь", value: 5000 },
        { month: "Ноябрь", value: 1000 },
        { month: "Декабрь", value: 1000 },
      ]}
    >
      <XAxis
        name="Дата"
        dataKey="month"
        padding={{ left: 20, right: 20 }}
        interval={0}
        height={24}
        tickFormatter={() => ""}
      />
      <YAxis name="Доход" fontSize={14} width={40} />
      <Tooltip
        content={({ payload, label }) => (
          <div className="p-2 rounded-lg bg-white border border-gray-100">
            Доход за {label}:<br />
            <strong>{payload[0]?.value}</strong>
          </div>
        )}
      />
      <Line
        type="monotone"
        dataKey="value"
        stroke="#00bc7d"
        isAnimationActive
        overflow={"scroll"}
      />
    </LineChart>
  );
}
