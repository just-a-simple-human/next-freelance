import type { Metadata } from "next";
import { RegisterForm } from "@/src/features/auth";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Registration",
  description: "Create new account",
};

export default function RegisterPage() {
  return (
    <>
      <h1 className="text-3xl lg:text-4xl font-semibold text-center text-gray-800 leading-tight">
        Создать аккаунт
      </h1>

      <RegisterForm />

      <p className="mt-auto text-base text-center text-gray-600">
        У Вас уже есть аккаунт?{" "}
        <Link
          className="text-teal-600 underline decoration-1 underline-offset-2 hover:no-underline focus:underline decoration-solid decoration-teal-600 font-medium"
          href="/login"
        >
          Войти
        </Link>
      </p>
    </>
  );
}
