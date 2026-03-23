export default function VerificationLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      <h1 className="text-3xl lg:text-4xl font-semibold text-center text-gray-800 leading-tight">
        Проверьте свою почту
      </h1>
      <p className="text-base text-center text-balance text-gray-600">
        Вы просматриваете демо-версию. Для продолжения введите универсальный код
        верификации:{" "}
        <strong className="font-medium text-gray-800">123456</strong>
      </p>
      {children}
    </>
  );
}
