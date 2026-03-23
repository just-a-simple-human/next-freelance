"use client";

import { useMobileMenuStore } from "@/src/lib/store/mobile-menu-store";
import { Variants } from "motion";
import { AnimatePresence } from "motion/react";
import * as motion from "motion/react-client";
import Image from "next/image";
import Link from "next/link";

export function MobileAside() {
  const { isOpened, close } = useMobileMenuStore();

  const variants: Variants = {
    opened: {
      opacity: 1,
      backdropFilter: "blur(2px)",
      transition: {
        duration: 0.3,
        // when: "beforeChildren",
      },
    },
    closed: {
      opacity: 0,
      backdropFilter: "blur(0px)",
      transition: {
        duration: 0.3,
        // when: "afterChildren",
      },
    },
  };

  const containerVariants: Variants = {
    opened: {
      x: "0",
      transition: {
        duration: 0.3,
      },
    },
    closed: {
      x: "-100%",
      transition: {
        duration: 0.3,
      },
    },
  };

  return (
    <AnimatePresence>
      {isOpened && (
        <aside className="min-w-screen min-h-screen fixed left-0 top-0 z-40">
          <motion.div
            layout
            variants={variants}
            initial="closed"
            animate="opened"
            exit="closed"
            className="min-w-full min-h-screen bg-gray-300/40 absolute z-30"
            onClick={close}
          />
          <motion.div
            layout
            variants={containerVariants}
            initial="closed"
            animate="opened"
            exit="closed"
            className="w-3/4 min-h-screen p-4 relative z-40 flex flex-col gap-2 items-center bg-white"
          >
            <motion.button
              className="w-6 h-6 absolute right-4 top-4"
              whileTap={{ scale: 0.9 }}
              onClick={() => close()}
            >
              <Image
                src="/icons/close.svg"
                width={24}
                height={24}
                alt="close"
              />
            </motion.button>

            <div className="flex flex-col gap-1 items-center">
              <Image src="/avatar.png" width={96} height={96} alt="avatar" />
              <div className="flex flex-col items-center">
                <p className="text-xl text-gray-800 font-medium">Иванов И.И.</p>
                <p className="text-base text-gray-600">Frontend-разработчик</p>
              </div>
              <Link
                href="/profile"
                className="text-lg font-medium underline underline-offset-2 text-teal-500"
              >
                Редактировать профиль
              </Link>
            </div>

            <nav className="w-full">
              <ul className="flex flex-col gap-0.5">
                <li className="w-full rounded-lg text-lg font-medium text-gray-800">
                  <Link href="/" className="block w-full px-3 py-1.5">
                    Главная
                  </Link>
                </li>
                <li className="w-full rounded-lg text-lg font-medium text-gray-800">
                  <Link href="/" className="block w-full px-3 py-1.5">
                    Заказы
                  </Link>
                </li>
                <li className="w-full rounded-lg text-lg font-medium text-gray-800">
                  <Link href="/" className="block w-full px-3 py-1.5">
                    Чаты
                  </Link>
                </li>
                <li className="w-full rounded-lg text-lg font-medium text-gray-800">
                  <Link href="/" className="block w-full px-3 py-1.5">
                    О нас
                  </Link>
                </li>
                <li className="w-full rounded-lg text-lg font-medium text-gray-800">
                  <Link href="/" className="block w-full px-3 py-1.5">
                    Настройки
                  </Link>
                </li>
                <li className="w-full rounded-lg text-lg font-medium text-gray-800">
                  <Link href="/" className="block w-full px-3 py-1.5">
                    Служба поддержки
                  </Link>
                </li>
              </ul>
            </nav>
            <button className="w-full px-3 py-2 rounded-lg text-start text-base font-medium text-red-600 bg-red-100 cursor-pointer">
              Выйти
            </button>
          </motion.div>
        </aside>
      )}
    </AnimatePresence>
  );
}
