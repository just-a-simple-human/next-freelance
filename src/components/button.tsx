import classNames from "classnames";
import { HTMLProps } from "react";

interface IProps extends HTMLProps<HTMLButtonElement> {
  text: string;
  layout: "fill" | "outline";
  type?: "submit" | "reset" | "button";
  isLoading?: boolean;
}

export function Button({ text, layout, isLoading, ...props }: IProps) {
  return (
    <button
      {...props}
      className={classNames(
        "py-2.5 px-4 md:py-3 md:px-6 w-full md:w-auto rounded-lg flex justify-center font-semibold text-lg cursor-pointer focus:ring-2 md:focus:ring-4 focus:ring-teal-400/33 transition-all duration-300",
        {
          "border border-gray-300 md:border-gray-400 text-gray-800 hover:border-gray-400 md:hover:border-gray-500 hover:bg-gray-50":
            layout === "outline",
          "bg-teal-400 text-white hover:bg-teal-500": layout === "fill",
          "cursor-progress": isLoading,
        },
      )}
    >
      {text}
    </button>
  );
}
