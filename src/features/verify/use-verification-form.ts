"use client";
import { useParams } from "next/navigation";
import { useCallback, useEffect, useMemo, useState } from "react";
import {
  useSendCodeMutation,
  useVerifyRegistrationMutation,
  useVerifyResetPasswordMutation,
} from "./use-verification-mutation";

function useVerificationForm() {
  const params = useParams();
  const email = params.email as string;
  const [code, setCode] = useState<string>("");
  const [resendTimer, setResendTimer] = useState<number>(60);
  const [error, setError] = useState<string>();

  useEffect(() => {
    const id = setInterval(() => {
      setResendTimer((prev) => prev - 1);
    }, 1000);
    return () => clearInterval(id);
  });

  return {
    email,
    code,
    setCode,
    error,
    setError,
    resendTimer,
    setResendTimer,
  };
}

export function useVerifyRegistrationForm() {
  const { email, code, setCode, error, setError, resendTimer, setResendTimer } =
    useVerificationForm();
  const { mutate: verify, isPending } = useVerifyRegistrationMutation(setError);
  const { mutate: send, isPending: isSending } = useSendCodeMutation(
    setError,
    () => setResendTimer(60),
  );

  const sendCode = useCallback(() => {
    send(email);
  }, [send, email]);

  useEffect(() => {
    sendCode();
  }, [sendCode]);

  const onChange = useCallback(
    (value: string) => {
      setCode(value);
    },
    [setCode],
  );

  const onSubmit = useCallback(() => {
    verify({ code, email });
  }, [code, email, verify]);

  const disabled = useMemo(() => code.length < 6, [code]);

  return {
    code,
    error,
    resendTimer,
    isPending,
    disabled,
    sendCode,
    onChange,
    onSubmit,
    isSending,
  };
}

export function useVerifyResetPasswordForm() {
  const { email, code, setCode, error, setError, resendTimer, setResendTimer } =
    useVerificationForm();
  const { mutate: verify, isPending } =
    useVerifyResetPasswordMutation(setError);
  const { mutate: send, isPending: isSending } = useSendCodeMutation(
    setError,
    () => setResendTimer(60),
  );

  const sendCode = useCallback(() => {
    send(email);
  }, [send, email]);

  useEffect(() => {
    sendCode();
  }, [sendCode]);

  const onChange = useCallback(
    (value: string) => {
      setCode(value);
    },
    [setCode],
  );

  const onSubmit = useCallback(() => {
    verify({ code, email });
  }, [code, email, verify]);

  const disabled = useMemo(() => code.length < 6, [code]);

  return {
    code,
    error,
    resendTimer,
    isPending,
    disabled,
    sendCode,
    onChange,
    onSubmit,
    isSending,
  };
}
