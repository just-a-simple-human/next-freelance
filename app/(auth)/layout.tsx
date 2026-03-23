export default function AuthLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="min-w-screen min-h-dvh lg:py-5 flex justify-center items-center bg-gray-100">
      <main className="w-full lg:max-w-2xl min-h-dvh lg:min-h-fit px-6 py-4 lg:py-4 lg:px-8 flex-1 lg:rounded-3xl bg-white lg:border lg:border-gray-100 flex flex-col items-center gap-2 lg:gap-4">
        {children}
      </main>
    </div>
  );
}
