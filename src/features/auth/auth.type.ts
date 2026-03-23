import { boolean, object, ref, string } from "yup";

const authSchema = object({
  email: string()
    .email("Неверный формат email")
    .required("Это поле обязательное"),
  password: string()
    .min(8, "Пароль должен содержать не менее 8 символов")
    .required("Это поле обязательное"),
});

export const loginSchema = authSchema.concat(
  object({
    rememberPassword: boolean(),
  }),
);

export const registerSchema = authSchema.concat(
  object({
    username: string().required("Это поле обязательное"),
    confirmPassword: string()
      .required("Пожалуйста, подтвердите пароль")
      .oneOf([ref("password")], "Пароли не совпадают"),
    termsAndConditions: boolean().test(
      "termsAndConditions",
      "Подтвердите, что вы ознакомлены и соглашаетесь с пользовательским соглашением",
      (value) => value,
    ),
  }),
);

export const forgotPasswordSchema = object({
  email: string()
    .email("Неверный формат email")
    .required("Это поле обязательное"),
});

export const resetPasswordSchema = object({
  password: string()
    .min(8, "Password must contain at least 8 characters")
    .required("This field is required"),
  confirmPassword: string().oneOf(
    [ref("password")],
    "Please, confirm password",
  ),
});

export interface IAuthResponse {
  auth_token: string;
  email: string;
}
