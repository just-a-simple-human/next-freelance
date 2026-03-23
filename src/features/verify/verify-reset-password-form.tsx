"use client";

import { useVerifyResetPasswordForm } from "./use-verification-form";
import { VerificationForm } from "./verification-form";

export function VerifyResetPasswordForm() {
  const {
    code,
    disabled,
    error,
    resendTimer,
    isPending,
    isSending,
    onChange,
    onSubmit,
    sendCode,
  } = useVerifyResetPasswordForm();

  return (
    <VerificationForm
      code={code}
      disabled={disabled}
      error={error}
      resendTimer={resendTimer}
      isLoading={isPending}
      isSending={isSending}
      onChange={onChange}
      onSubmit={onSubmit}
      resendCode={sendCode}
    />
  );
}
