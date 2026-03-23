import { Header } from "@/src/features/header";
import { MobileAside } from "@/src/features/mobile-aside";

export default function MainLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      <MobileAside />
      <Header />
      <main className="w-dvw min-h-dvh h-fit px-6 bg-gray-100 dark:bg-black">
        {children}
      </main>
    </>
  );
}
