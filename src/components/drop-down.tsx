"use client";

import { ReactNode, useState } from "react";
import * as motion from "motion/react-client";
import { AnimatePresence, LayoutGroup, stagger, Variants } from "motion/react";
import { useClickOutside } from "../lib/hooks/use-click-outside";

interface IProps {
  trigger: ReactNode;
  children: ReactNode;
}

export function DropDown({ trigger, children }: IProps) {
  const [isOpened, setIsOpened] = useState(false);

  const variants: Variants = {
    opened: {
      height: "fit-content",
      transition: {
        duration: 0.3,
        delayChildren: stagger(0.1),
        when: "beforeChildren",
      },
    },
    closed: {
      height: 0,
      transition: {
        duration: 0.3,
        delayChildren: stagger(0.1, { from: "last" }),
        when: "afterChildren",
      },
    },
  };

  const ref = useClickOutside(() => setIsOpened(false));

  return (
    <div className="relative max-h-fit flex flex-col items-center">
      <button
        onClick={() => setIsOpened((prev) => !prev)}
        className="cursor-pointer"
      >
        {trigger}
      </button>
      <AnimatePresence>
        {isOpened && (
          <LayoutGroup>
            <motion.div
              layout
              variants={variants}
              initial="closed"
              animate="opened"
              exit="closed"
              className="w-fit h-fit p-2 rounded-xl flex flex-col absolute inset-y-full translate-y-2 right-0 bg-white border border-gray-100"
              ref={ref}
            >
              {children}
            </motion.div>
          </LayoutGroup>
        )}
      </AnimatePresence>
    </div>
  );
}
