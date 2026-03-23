import { useMutation } from "@tanstack/react-query";
import { InferType } from "yup";
import { IAuthResponse, loginSchema, registerSchema } from "./auth.type";
import { useRouter } from "next/navigation";
import { setCookies } from "@/src/lib/actions/set-cookies-action";
import { getCookies } from "@/src/lib/actions/get-cookies-action";

export function useLoginMutation() {
  const router = useRouter();

  return useMutation<IAuthResponse, Error, InferType<typeof loginSchema>>({
    mutationKey: ["auth", "login"],
    async mutationFn(data) {
      await new Promise((resolve) => setTimeout(resolve, 1200));

      if (data.password !== "demo1234") {
        throw new Error("Неверный пароль для демо");
      }

      return {
        auth_token: "nextfreelance-jwt-token-123",
        email: data.email,
      };
    },

    onSuccess(response) {
      setCookies("auth_token", response.auth_token);
      router.replace("/");
    },
  });
}

export function useRegisterMutation() {
  const router = useRouter();

  return useMutation<IAuthResponse, Error, InferType<typeof registerSchema>>({
    mutationKey: ["auth", "registration"],
    async mutationFn(data) {
      const response = {
        auth_token: "nextfreelance-jwt-token-123",
        email: data.email,
      };

      await new Promise((resolve) => setTimeout(resolve, 1200));

      return response;
    },

    onSuccess(response) {
      setCookies("auth_token", response.auth_token);
      router.replace("/verify/registration");
    },
  });
}

export function useResetPasswordMutation() {
  const router = useRouter();

  return useMutation<void, Error, string>({
    mutationKey: ["auth", "reset-password"],
    async mutationFn() {
      const reset_token = await getCookies("reset_token");

      await new Promise((resolve) => setTimeout(resolve, 1200));

      if (!reset_token || reset_token.value !== "demo_reset_token")
        throw new Error("");
    },
    onSuccess() {
      router.replace("/");
    },
  });
}
