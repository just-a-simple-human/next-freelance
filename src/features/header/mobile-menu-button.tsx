"use client";

import Image from "next/image";
import * as motion from "motion/react-client";
import { useMobileMenuStore } from "@/src/lib/store/mobile-menu-store";

export function MobileMenuButton() {
  const { open } = useMobileMenuStore();

  return (
    <motion.button
      className="md:hidden min-w-8 min-h-8"
      whileTap={{ scale: 0.9 }}
      onClick={() => open()}
    >
      <Image src="/icons/menu-burger.svg" width={32} height={32} alt="menu" />
    </motion.button>
  );
}
