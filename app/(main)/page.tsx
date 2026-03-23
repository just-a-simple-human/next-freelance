import { IncomeTrend } from "@/src/features/income-trend";
import { OrderStatus } from "@/src/features/order-status";
import { Stats } from "@/src/features/stats/stats";

export default function Home() {
  return (
    <div className="w-full max-w-5xl min-h-screen py-6 mx-auto flex flex-col justify-center items-center gap-6 font-sans">
      <section className="w-full flex flex-col gap-2">
        <h1 className="text-3xl md:text-5xl font-black text-gray-800 leading-tight">
          Добро пожаловать!
        </h1>
        <p className="text-xl text-gray-600 leading-relaxed">
          Управляйте заказами, отслеживайте доходы и анализируйте статистику
          вашего бизнеса.
        </p>
      </section>
      <Stats />
      <div className="w-full lg:h-96 flex flex-col lg:flex-row gap-4">
        <IncomeTrend />
        <OrderStatus />
      </div>
    </div>
  );
}
