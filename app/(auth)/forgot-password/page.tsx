import { ForgotPasswordForm } from "@/src/features/auth/forgot-password-form";

export default function ForgotPasswordPage() {
  return (
    <>
      <h1 className="text-3xl lg:text-4xl font-semibold text-center text-gray-800 leading-tight">
        Забыли пароль?
      </h1>
      <p className="text-base text-center text-balance text-gray-600">
        В целях безопасности, введите свой email, на который будет отправлено
        электронное письмо с кодом верификации для восстановления пароля
      </p>
      <p className="text-base text-center text-balance text-gray-600">
        Вы просматриваете демо-версию. Для продолжения введите любой валидный
        email. Данная информация не будет использована или сохранена
      </p>
      <ForgotPasswordForm />
    </>
  );
}
