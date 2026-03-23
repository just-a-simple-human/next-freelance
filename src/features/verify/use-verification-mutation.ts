import { useMutation } from "@tanstack/react-query";
import { IVerificationDto } from "./verification.type";
import { useRouter } from "next/navigation";
import { setCookies } from "@/src/lib/actions/set-cookies-action";

export function useVerifyRegistrationMutation(
  setError: (error: string) => void,
) {
  const router = useRouter();
  return useMutation<void, Error, IVerificationDto>({
    async mutationFn(data) {
      await new Promise((resolve) => setTimeout(resolve, 1200));
      if (data.code !== "123456") {
        throw new Error("Wrong code! Please, try again");
      }
    },
    onError(error) {
      setError(error.message);
    },
    onSuccess() {
      router.replace("/");
    },
  });
}

export function useVerifyResetPasswordMutation(
  setError: (error: string) => void,
) {
  const router = useRouter();
  return useMutation<{ reset_token: string }, Error, IVerificationDto>({
    async mutationFn(data) {
      await new Promise((resolve) => setTimeout(resolve, 1200));
      if (data.code !== "123456") {
        throw new Error("Wrong code! Please, try again");
      }
      return { reset_token: "demo_reset_token" };
    },
    onError(error) {
      setError(error.message);
    },
    onSuccess(data) {
      setCookies("reset_token", data.reset_token);
      router.replace("/reset-password");
    },
  });
}

export function useSendCodeMutation(
  setError: (error: string) => void,
  updateResendTimer: () => void,
) {
  return useMutation<unknown, Error, string>({
    mutationFn: async () => {
      await new Promise((resolve) => setTimeout(resolve, 1200));
    },
    onError: (error) => setError(error.message),
    onSuccess: updateResendTimer,
  });
}
