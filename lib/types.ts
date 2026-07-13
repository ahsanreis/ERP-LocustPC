import type { StaticImageData } from "next/image";

export type Product = {
  id: string;
  name: string;
  slug: string;
  category: string;
  description: string;
  price: string;
  badge: string;
  image: StaticImageData;
  specs: string[];
};

export type StoreLocation = {
  id: string;
  name: string;
  address: string;
  city: string;
  phone: string;
  hours: string;
  mapUrl: string;
};

export type ApiResponse<T> = {
  data: T;
  message?: string;
  meta?: Record<string, unknown>;
};

export type LoginRequest = {
  email: string;
  password: string;
};

export type LoginResponse = {
  token: string;
  user: {
    id: number | string;
    name: string;
    email: string;
  };
};
