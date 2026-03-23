import { Button } from "@/src/components/button";
import { DigitInputCell } from "@/src/components/digit-input-cell";
import { OTPInput } from "input-otp";

interface IVerificationFormProps {
  code: string;
  resendTimer: number;
  isLoading: boolean;
  disabled: boolean;
  isSending: boolean;
  onSubmit: () => void;
  onChange: (text: string) => void;
  resendCode: () => void;
  error?: string;
}

export function VerificationForm({
  code,
  // error,
  resendTimer,
  isLoading,
  disabled,
  isSending,
  onChange,
  onSubmit,
  resendCode,
}: IVerificationFormProps) {
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit();
      }}
      className="w-full h-fit flex flex-col gap-3 md:gap-4"
    >
      <OTPInput
        value={code}
        onChange={(otp) => onChange(otp)}
        onComplete={onSubmit}
        maxLength={6}
        inputMode="numeric"
        render={({ slots }) => (
          <div className="w-fit mx-auto flex gap-2 md:gap-3 lg:gap-4">
            {slots.map((props, index) => (
              <DigitInputCell {...props} key={index} />
            ))}
          </div>
        )}
      />
      <p className="text-base text-center text-gray-600">
        Не получили код?{" "}
        {resendTimer <= 0 ? (
          <button
            type="button"
            onClick={resendCode}
            disabled={isSending}
            className="inline font-medium underline underline-offset-2 md:underline-offset-4 decoration-1 decoration-teal-400 text-teal-400 hover:text-teal-500 transition-all duration-300 cursor-pointer disabled:opacity-25 disabled:cursor-not-allowed"
          >
            Отправить ещё раз
          </button>
        ) : (
          <span>
            Отправить ещё раз через <strong>{resendTimer}</strong>
          </span>
        )}
      </p>
      <Button
        text="Подтвердить"
        layout="fill"
        isLoading={isLoading}
        disabled={disabled}
        type="submit"
      />
    </form>
  );
}
