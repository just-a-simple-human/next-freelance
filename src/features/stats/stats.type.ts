export interface IStat {
  title: string;
  value: string;
  change: string;
  trend: "up" | "down" | "neutral";
  iconUrl?: string;
}
