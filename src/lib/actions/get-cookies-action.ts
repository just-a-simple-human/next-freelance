"use server";

import { cookies } from "next/headers";

export async function getCookies(key: string) {
  const { get } = await cookies();
  return get(key);
}
