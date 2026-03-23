"use client";

import { Controller } from "react-hook-form";
import { useForgotPasswordForm } from "./use-auth-form";
import { Input } from "@/src/components/input";
import { Button } from "@/src/components/button";
import { useRouter } from "next/navigation";

export function ForgotPasswordForm() {
  const {
    control,
    formState: { errors },
    handleSubmit,
  } = useForgotPasswordForm();

  const router = useRouter();

  return (
    <form
      className="w-full h-fit flex flex-col gap-4"
      onSubmit={(e) => {
        e.preventDefault();
        handleSubmit((data) => {
          router.replace(`verification/reset-password?email=${data.email}`);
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
            type="email"
            errors={errors}
          />
        )}
      />

      <Button type="submit" text="Отправить код" layout="fill" />
    </form>
  );
}
