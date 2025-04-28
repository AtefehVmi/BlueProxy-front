import { createAppErrorMessage } from "@/utils/createAppErrorMessage";
import { isServer } from "@/utils/isServer";
import axios from "axios";

if (typeof process.env.NEXT_PUBLIC_API_BASEURL === "undefined") {
  throw new Error("Base URL is NOT configured, please configure it.");
} else {
  console.log(
    `[SERVICES] Using ${process.env.NEXT_PUBLIC_API_BASEURL} as base URL`
  );
}

export const instance = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_BASEURL,
});

instance.interceptors.request.use(
  async function (config) {
    if (isServer()) {
      const cookies = await import("next/headers");
      const headers = await cookies.headers();
      config.headers.Cookie = headers.get("Cookie");
    } else {
      const token = localStorage.getItem("accessToken");
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
    }

    return config;
  },
  function (error) {
    return Promise.reject(error);
  }
);

instance.interceptors.response.use(
  function (response) {
    if (!isServer()) {
      if (response.status === 401) {
        // Token expired or unauthorized, log out the user
        localStorage.removeItem("accessToken");
      }
      if (response.status === 500) {
      }
    }
    return response.data;
  },
  function (error) {
    if (!isServer) {
      if (error.response?.status === 401) {
        localStorage.removeItem("accessToken");
      }
    }
    error.appError = createAppErrorMessage(error);
    return Promise.reject(error);
  }
);

export async function validateTrial(code: string): Promise<{ valid: boolean }> {
  return await instance.get(`trial/validate/${code}`);
}
