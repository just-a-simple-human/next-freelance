import { HTMLProps } from "react";
import { CheckIcon } from "./icons/check";

interface IProps extends HTMLProps<HTMLInputElement> {
  isActive: boolean;
  toggleActive: () => void;
}

function Checkbox({ isActive, toggleActive, name, form }: IProps) {
  return (
    <div
      className="w-6 h-6 rounded-md flex shrink-0 justify-center items-center border border-gray-400 cursor-pointer focus:border-teal-400 focus:outline-0 **:fill-gray-600"
      tabIndex={0}
      onKeyDown={(event) => event.key === "Enter" && toggleActive()}
    >
      <input
        className="appearance-none sr-only"
        type="checkbox"
        name={name}
        checked={isActive}
        onChange={toggleActive}
        form={form}
        tabIndex={-1}
      />
      {isActive ? <CheckIcon /> : null}
    </div>
  );
}

export { Checkbox };
