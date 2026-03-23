import { LoginForm } from "@/src/features/auth";
import { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Login",
  description: "Login to your account",
};

export default function LoginPage() {
  return (
    <>
      <h1 className="text-3xl md:text-4xl font-semibold text-center text-gray-800 leading-tight">
        Войти в аккаунт
      </h1>

      <p className="text-base text-gray-600 text-center leading-relaxed">
        Вы просматриваете демо-версию. Введённые Вами данные не будут сохранены
        или использованы. Для авторизации укажите любой валидный email,
        универсальный пароль:{" "}
        <strong className="font-semibold text-gray-800">demo1234</strong>
      </p>

      <LoginForm />

      <p className="mt-auto text-base text-center text-gray-600">
        У Вас ещё нет аккаунта?{" "}
        <Link
          className="text-teal-600 underline decoration-1 underline-offset-2 hover:no-underline focus:underline decoration-solid decoration-teal-600 font-medium"
          href="/register"
        >
          Зарегистрироваться
        </Link>
      </p>
    </>
  );
}
