import "server-only";

import { locations, products } from "@/lib/seed-data";
import type { ApiResponse, LoginRequest, LoginResponse, Product, StoreLocation } from "@/lib/types";

const API_BASE_URL = process.env.LARAVEL_API_BASE_URL;

type ApiFetchOptions = RequestInit & {
  fallback?: unknown;
};

function unwrapCollection<T>(response: ApiResponse<T[]> | T[]): T[] | null {
  if (Array.isArray(response)) {
    return response;
  }

  return Array.isArray(response.data) ? response.data : null;
}

async function getCollection<T>(path: string, fallback: T[]): Promise<T[]> {
  try {
    const response = await apiFetch<ApiResponse<T[]> | T[]>(path, {
      fallback: { data: fallback },
    });
    const collection = unwrapCollection(response);

    return collection ?? fallback;
  } catch {
    return fallback;
  }
}

export async function apiFetch<T>(path: string, options: ApiFetchOptions = {}): Promise<T> {
  const { fallback, headers, ...init } = options;

  if (!API_BASE_URL) {
    if (fallback !== undefined) {
      return fallback as T;
    }

    throw new Error("LARAVEL_API_BASE_URL is not configured.");
  }

  const requestHeaders = new Headers(headers);
  requestHeaders.set("Accept", "application/json");
  requestHeaders.set("Content-Type", "application/json");

  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...init,
    headers: requestHeaders,
  });

  if (!response.ok) {
    throw new Error(`Laravel API request failed: ${response.status}`);
  }

  return (await response.json()) as T;
}

export async function getProducts(): Promise<Product[]> {
  return getCollection("/products", products);
}

export async function getLocations(): Promise<StoreLocation[]> {
  const collection = await getCollection("/locations", locations);

  return collection.length > 0 ? collection : locations;
}

export async function login(payload: LoginRequest): Promise<LoginResponse> {
  const response = await apiFetch<ApiResponse<LoginResponse>>("/auth/login", {
    method: "POST",
    body: JSON.stringify(payload),
  });

  return response.data;
}
