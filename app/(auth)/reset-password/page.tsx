import { ResetPasswordForm } from "@/src/features/auth";

export default function ResetPasswordPage() {
  return (
    <>
      <h1 className="text-3xl lg:text-4xl font-semibold text-center text-gray-800 leading-tight">
        Смена пароля
      </h1>
      <p className="text-base text-center text-balance text-gray-600">
        Вы просматриваете демо-версию. Введённый вами пароль не будет сохранён
        или использован
      </p>
      <ResetPasswordForm />
    </>
  );
}
