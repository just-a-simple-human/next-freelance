"use client";
import { HTMLProps } from "react";
import { FieldErrors } from "react-hook-form";
import * as motion from "motion/react-client";
import { AnimatePresence } from "motion/react";

interface InputProps extends HTMLProps<HTMLInputElement> {
  label?: string;
  errors: FieldErrors;
}

function Input({ label, name, errors, ...props }: InputProps) {
  return (
    <motion.div
      layout
      initial={{ paddingBottom: 0 }}
      animate={name && errors[name] && { paddingBottom: 28 }}
      className="relative flex flex-col gap-1 md:gap-2"
    >
      <label
        htmlFor={name}
        className="w-full flex justify-between text-lg font-medium text-gray-800"
      >
        {label}
      </label>
      <input
        {...props}
        name={name}
        id={name}
        autoComplete="on"
        className="w-full px-3 py-2.5 md:px-4 md:py-3 rounded-lg border border-gray-400 outline-0 text-base text-gray-800 placeholder:text-gray-400 placeholder:font-normal focus:border-teal-400 caret-teal-400 transition-colors"
      />
      <AnimatePresence>
        {name && errors[name] && (
          <motion.span
            initial={{ y: "-10%", opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: "-10%", opacity: 0 }}
            className="absolute left-0 bottom-0 text-sm text-red-400"
          >
            {errors[name].message?.toString()}
          </motion.span>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export { Input };
