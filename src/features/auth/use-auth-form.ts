import { yupResolver } from "@hookform/resolvers/yup";
import { useForm } from "react-hook-form";
import {
  forgotPasswordSchema,
  loginSchema,
  registerSchema,
  resetPasswordSchema,
} from "./auth.type";

export function useLoginForm() {
  return useForm({
    resolver: yupResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
      rememberPassword: false,
    },
    mode: "all",
    shouldFocusError: true,
  });
}

export function useRegisterForm() {
  return useForm({
    resolver: yupResolver(registerSchema),
    defaultValues: {
      email: "",
      username: "",
      password: "",
      confirmPassword: "",
      termsAndConditions: false,
    },
    mode: "all",
    shouldFocusError: true,
  });
}

export function useResetPasswordForm() {
  return useForm({
    resolver: yupResolver(resetPasswordSchema),
    defaultValues: {
      password: "",
      confirmPassword: "",
    },
    mode: "all",
    shouldFocusError: true,
  });
}

export function useForgotPasswordForm() {
  return useForm({
    resolver: yupResolver(forgotPasswordSchema),
    defaultValues: {
      email: "",
    },
    mode: "all",
    shouldFocusError: true,
  });
}
