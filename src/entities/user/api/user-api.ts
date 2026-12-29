import { apiFetch } from "@/shared/api/server-client";
import type { User } from "../model/types";

export function getMe(): Promise<{ user: User }> {
  return apiFetch<{ user: User }>("/me");
}
