"use client";
import { Controller } from "react-hook-form";
import { Checkbox } from "@/src/components/checkbox";
import { Input } from "@/src/components/input";
import { useLoginForm } from "./use-auth-form";
import { useLoginMutation } from "./use-auth-mutation";
import { Button } from "@/src/components/button";
import Link from "next/link";

function LoginForm() {
  const {
    control,
    formState: { errors },
    handleSubmit,
  } = useLoginForm();

  const { mutate } = useLoginMutation();

  return (
    <form
      className="w-full h-fit flex flex-col gap-3 md:gap-4"
      onSubmit={(e) => {
        e.preventDefault();
        handleSubmit((data) => {
          mutate(data);
        })(e);
      }}
    >
      <Controller
        name="email"
        control={control}
        render={({ field: { value, onChange, name } }) => (
          <Input
            name={name}
            value={value}
            onChange={onChange}
            label="Email"
            placeholder="Введите свой email..."
            errors={errors}
          />
        )}
      />

      <Controller
        name="password"
        control={control}
        render={({ field: { value, onChange, name } }) => (
          <Input
            name={name}
            value={value}
            onChange={onChange}
            label="Пароль"
            placeholder="Введите свой пароль..."
            type="password"
            errors={errors}
          />
        )}
      />

      <p className="text-base text-gray-700">
        Забыли пароль?{" "}
        <Link
          href="forgot-password"
          className="underline underline-offset-4 font-medium text-teal-400 hover:text-teal-500"
        >
          Восстановить
        </Link>
      </p>

      <Controller
        name="rememberPassword"
        control={control}
        render={({ field: { value, onChange, name } }) => (
          <label className="flex items-center gap-3 text-base font-semibold text-gray-600 select-none">
            <Checkbox
              name={name}
              isActive={!!value}
              toggleActive={() => onChange(!value)}
            />
            Запомнить на этом устройстве?
          </label>
        )}
      />

      <Button type="submit" text="Войти" layout="fill" />
    </form>
  );
}

export { LoginForm };
