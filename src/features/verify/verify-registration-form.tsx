"use client";

import { useVerifyRegistrationForm } from "./use-verification-form";
import { VerificationForm } from "./verification-form";

export function VerifyRegistrationForm() {
  const {
    code,
    disabled,
    error,
    resendTimer,
    isPending,
    onChange,
    onSubmit,
    sendCode,
    isSending,
  } = useVerifyRegistrationForm();

  return (
    <VerificationForm
      code={code}
      disabled={disabled}
      error={error}
      resendTimer={resendTimer}
      isLoading={isPending}
      onChange={onChange}
      onSubmit={onSubmit}
      resendCode={sendCode}
      isSending={isSending}
    />
  );
}
