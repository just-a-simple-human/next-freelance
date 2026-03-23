import { OrderStatusChart } from "./order-status-chart";

export function OrderStatus() {
  return (
    <section className="lg:flex-1 h-96 lg:h-full min-h-fit max-h-full p-6 rounded-xl flex flex-col gap-4 bg-white border border-gray-100">
      <h2 className="text-2xl font-semibold text-gray-800 text-center leading-tight">
        Заказы
      </h2>
      <OrderStatusChart />
    </section>
  );
}
