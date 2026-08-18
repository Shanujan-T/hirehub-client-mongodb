import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function getErrorMessage(err: unknown, fallback = "Something went wrong") {
  const typedError = err as {
    code?: string;
    message?: string;
    response?: { data?: { error?: string; errors?: string[]; detail?: string } };
  };
  const data = typedError
    ?.response?.data;
  if (data?.errors?.length) return data.errors.join(" ");
  if (data?.error) {
    if (data.detail && process.env.NODE_ENV === "development") {
      return `${data.error} (${data.detail})`;
    }
    return data.error;
  }
  if (typedError?.code === "ERR_NETWORK") {
    return "Cannot reach the API. Check NEXT_PUBLIC_API_URL and the API deployment.";
  }
  return fallback;
}
