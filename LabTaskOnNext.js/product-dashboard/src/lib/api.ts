import axios from "axios";
import { Product } from "@/types/product";

export const api = axios.create({
  baseURL: "http://localhost:4000",
});

export function extractErrorMessages(error: unknown): string[] {
  if (axios.isAxiosError(error)) {
    const data = error.response?.data as
      | { message?: string | string[]; error?: string }
      | undefined;

    if (Array.isArray(data?.message)) {
      return data.message;
    }
    if (typeof data?.message === "string") {
      return [data.message];
    }
    if (typeof data?.error === "string") {
      return [data.error];
    }
    if (error.message) {
      return [error.message];
    }
  }
  return ["Something went wrong while communicating with the server."];
}

export function sortNewestFirst(list: Product[]): Product[] {
  return [...list].sort((a, b) => {
    const timeDiff =
      new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
    if (!Number.isNaN(timeDiff) && timeDiff !== 0) {
      return timeDiff;
    }
    return Number(b.id) - Number(a.id);
  });
}

export function normalizeProductList(payload: unknown): Product[] {
  if (Array.isArray(payload)) return payload as Product[];
  if (payload && typeof payload === "object") {
    const obj = payload as Record<string, unknown>;
    if (Array.isArray(obj.data)) return obj.data as Product[];
    if (Array.isArray(obj.products)) return obj.products as Product[];
  }
  return [];
}

export function normalizeProduct(payload: unknown): Product {
  if (payload && typeof payload === "object") {
    const obj = payload as Record<string, unknown>;
    if (obj.data && typeof obj.data === "object") {
      return obj.data as Product;
    }
    if (obj.product && typeof obj.product === "object") {
      return obj.product as Product;
    }
  }
  return payload as Product;
}