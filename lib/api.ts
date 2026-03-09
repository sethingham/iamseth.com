import { ApiClient } from "@sethingham/api-sdk";

export const apiClient = new ApiClient({
  baseUrl: process.env.NEXT_PUBLIC_API_BASE_URL ?? "https://api.iamseth.com",
});
