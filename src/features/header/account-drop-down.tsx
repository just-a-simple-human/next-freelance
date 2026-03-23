"use client";

import { DropDown } from "@/src/components/drop-down";
import Image from "next/image";
import Link from "next/link";
import * as motion from "motion/react-client";
import { Variants } from "motion";

export function AccountDropDown() {
  const variants: Variants = {
    opened: { opacity: 1, translateX: 0, transition: { duration: 0.3 } },
    closed: { opacity: 0, translateX: -8, transition: { duration: 0.3 } },
  };

  return (
    <DropDown
      trigger={
        <Image src={"/avatar.png"} width={48} height={48} alt="avatar" />
      }
    >
      <nav className="min-w-max flex flex-col">
        <ul className="min-w-max flex flex-col">
          <motion.li
            layout
            variants={variants}
            className="w-full rounded-lg text-center text-base font-medium text-gray-800 bg-white hover:bg-gray-100"
          >
            <Link href="/profile" className="block w-full px-4 py-2">
              Профиль
            </Link>
          </motion.li>
          <motion.li
            layout
            variants={variants}
            className="w-full rounded-lg text-center text-base font-medium text-gray-800 bg-white hover:bg-gray-100"
          >
            <Link href="/settings" className="block w-full px-4 py-2">
              Настройки
            </Link>
          </motion.li>
          <motion.li
            layout
            variants={variants}
            className="w-full rounded-lg text-center text-base font-medium text-gray-800 bg-white hover:bg-gray-100"
          >
            <Link href="/support" className="block w-full px-4 py-2">
              Служба поддержки
            </Link>
          </motion.li>
        </ul>
      </nav>
      <motion.button
        layout
        variants={variants}
        className="w-full px-4 py-2 rounded-lg text-center text-base font-medium text-red-600 hover:bg-red-100 transition-all duration-300 cursor-pointer"
      >
        Выйти из аккаунта
      </motion.button>
    </DropDown>
  );
}
