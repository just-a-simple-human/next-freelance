"use client";
import { Controller } from "react-hook-form";
import { Checkbox } from "@/src/components/checkbox";
import { Input } from "@/src/components/input";
import { useRegisterForm } from "./use-auth-form";
import { useRegisterMutation } from "./use-auth-mutation";
import { Button } from "@/src/components/button";

function RegisterForm() {
  const {
    control,
    formState: { errors },
    handleSubmit,
  } = useRegisterForm();

  const { mutate } = useRegisterMutation();

  return (
    <form
      id="register-form"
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
        name="username"
        control={control}
        render={({ field: { value, onChange, name } }) => (
          <Input
            name={name}
            value={value}
            onChange={onChange}
            label="Имя пользователя"
            placeholder="Введите своё имя..."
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
      <Controller
        name="termsAndConditions"
        control={control}
        rules={{
          value: true,
        }}
        render={({ field: { value, onChange, name } }) => (
          <label className="flex items-center gap-2 md:gap-3 text-base font-semibold text-gray-600 select-none">
            <Checkbox
              name={name}
              isActive={!!value}
              toggleActive={() => onChange(!value)}
              form="register-form"
            />
            Я согласен с условиями пользовательского соглашения
          </label>
        )}
      />

      <Button type="submit" text="Создать" layout="fill" />
    </form>
  );
}

export { RegisterForm };
