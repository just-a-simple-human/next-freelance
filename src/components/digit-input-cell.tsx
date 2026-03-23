import classNames from "classnames";
import { SlotProps } from "input-otp";

function Caret() {
  return (
    <div className="w-full h-3/4 pointer-events-none flex items-center justify-center">
      <div className="w-px h-full bg-gray-600 animate-blink" />
    </div>
  );
}

export function DigitInputCell({
  char,
  hasFakeCaret,
  isActive,
  placeholderChar,
}: SlotProps) {
  return (
    <div
      className={classNames(
        "w-10 h-12 md:w-12 md:h-14 p-1.5 md:p-2 rounded-xl flex justify-center items-center relative bg-gray-100 border",
        {
          "border-gray-600": !isActive,
          "border-teal-400": isActive,
        },
      )}
    >
      <span className="text-base md:text-lg font-medium text-gray-800">
        {char || placeholderChar}
      </span>
      {hasFakeCaret && <Caret />}
    </div>
  );
}
