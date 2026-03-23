"use client";

import { Controller } from "react-hook-form";
import { useResetPasswordForm } from "./use-auth-form";
import { useResetPasswordMutation } from "./use-auth-mutation";
import { Input } from "@/src/components/input";
import { Button } from "@/src/components/button";

export function ResetPasswordForm() {
  const {
    control,
    formState: { errors },
    handleSubmit,
  } = useResetPasswordForm();

  const { mutate } = useResetPasswordMutation();

  return (
    <form
      id="reset-password-form"
      className="w-full h-fit flex flex-col gap-4"
      onSubmit={(e) => {
        e.preventDefault();
        handleSubmit((data) => {
          mutate(data.password);
        })(e);
      }}
    >
      <Controller
        name="password"
        control={control}
        render={({ field: { value, onChange, name } }) => (
          <Input
            name={name}
            value={value}
            onChange={onChange}
            label="Пароль"
            placeholder="Придумайте пароль..."
            type="password"
            errors={errors}
          />
        )}
      />
      <Controller
        name="confirmPassword"
        control={control}
        render={({ field: { value, onChange, name } }) => (
          <Input
            name={name}
            value={value}
            onChange={onChange}
            label="Подтверждение пароля"
            placeholder="Введите пароль ещё раз..."
            type="password"
            errors={errors}
          />
        )}
      />

      <Button type="submit" text="Сменить пароль" layout="fill" />
    </form>
  );
}
