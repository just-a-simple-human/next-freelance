import { Arrow } from "@/src/components/icons/arrows";
import { IStat } from "./stats.type";
import Image from "next/image";

function ChangeBadge({
  change,
  trend,
}: {
  change: string;
  trend: "up" | "down" | "neutral";
}) {
  switch (trend) {
    case "down":
      return (
        <span className="bg-red-100 text-red-800 px-2 lg:px-4 py-2 md:mx-4 rounded-full text-base font-bold inline-flex justify-center items-center gap-1">
          {change}
          <Arrow.Down />
        </span>
      );
    case "up":
      return (
        <span className="bg-emerald-100 text-emerald-800 px-4 py-2 md:mx-4 rounded-full text-base font-bold inline-flex justify-center items-center gap-1">
          {change}
          <Arrow.Up />
        </span>
      );
    case "neutral":
      return;
  }
}

export function StatCard({ title, value, change, trend, iconUrl }: IStat) {
  return (
    <article className="w-full min-h-56 p-4 lg:p-6 rounded-2xl flex flex-col lg:flex-1 justify-between gap-4 bg-white border border-gray-100">
      <header className="flex gap-2 justify-center items-center">
        {iconUrl && (
          <Image
            src={iconUrl}
            alt={iconUrl}
            width={40}
            height={40}
            className="size-8 lg:size-10"
          />
        )}
        <h3 className="text-gray-600 text-base lg:text-lg font-medium align-middle uppercase tracking-wide">
          {title}
        </h3>
      </header>
      <p className="text-4xl md:text-5xl text-center font-bold text-gray-800 leading-tight">
        {value}
      </p>
      <ChangeBadge change={change} trend={trend} />
    </article>
  );
}
