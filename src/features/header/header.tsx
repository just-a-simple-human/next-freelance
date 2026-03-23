import Image from "next/image";
import Link from "next/link";
import { AccountDropDown } from "./account-drop-down";
import { MobileMenuButton } from "./mobile-menu-button";

export function Header() {
  return (
    <header className="w-screen px-6 py-2 md:py-3 bg-white shadow-md border-b border-b-gray-100 sticky top-0 left-0 z-20">
      <div className="max-w-5xl w-full mx-auto flex justify-between items-center">
        <Image
          src="/logo.png"
          alt="NextFL"
          width={138}
          height={48}
          className="w-24 lg:w-auto max-h-8 lg:max-h-full object-contain"
          loading="eager"
        />
        <nav className="hidden lg:block">
          <ul className="flex gap-6">
            <li>
              <Link href="/" className="text-base text-gray-800">
                Главная
              </Link>
            </li>
            <li>
              <Link href="/order" className="text-base text-gray-800">
                Заказы
              </Link>
            </li>
            <li>
              <Link href="/chat" className="text-base text-gray-800">
                Чаты
              </Link>
            </li>
            <li>
              <Link href="/about-us" className="text-base text-gray-800">
                О нас
              </Link>
            </li>
          </ul>
        </nav>
        <div className="hidden lg:flex h-12 gap-2">
          <div className="h-fit">
            <p className="text-end text-lg font-medium">Иванов И.И.</p>
            <p className="text-end text-sm">Frontend-разработчик</p>
          </div>
          <AccountDropDown />
        </div>
        <MobileMenuButton />
      </div>
    </header>
  );
}
