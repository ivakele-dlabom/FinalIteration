import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"
import {BASE_URL} from "@/lib/constants.ts";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}
export const isValidEmail = (email: string): boolean => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

type HttpMethod = "GET" | "POST" | "PUT" | "PATCH" | "DELETE";

export async function fetchData(
    method: HttpMethod,
    url: string,
    body?: unknown,
): Promise<Response> {
  const token = localStorage.getItem("token");
  const res = await fetch((!url.includes("http")? BASE_URL+url: url),  {
    method,
    headers: {
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      "Content-Type": "application/json",
    },
    body: body ? JSON.stringify(body) : undefined,
  });

  return res;
}
