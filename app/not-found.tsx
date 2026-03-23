import Link from "next/link";

export default function NotFound() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-gray-100 p-6">
      <div className="max-w-md w-full text-center space-y-6">
        <div className="text-8xl">⁴⁰⁴</div>
        <div>
          <h1 className="text-3xl font-bold text-gray-800 mb-2">
            Страница не найдена
          </h1>
          <p className="text-gray-600">
            Эта страница недоступна в демо-версии.
            <br />
            Основной функционал работает на главной.
          </p>
        </div>
        <Link
          href="/"
          className="block w-full bg-teal-500 text-white py-4 px-6 rounded-xl font-semibold hover:bg-teal-600 transition-colors"
        >
          На главную
        </Link>
      </div>
    </main>
  );
}
