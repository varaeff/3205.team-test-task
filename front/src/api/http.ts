import axios from "axios";
import { useUiStore } from "@/stores/UI";

export const http = axios.create({
  baseURL: "/api/jobs",
  timeout: 10000,
});

http.interceptors.request.use((config) => {
  const uiStore = useUiStore();

  if (config.showLoader !== false) {
    uiStore.startLoading();
  }

  return config;
});

http.interceptors.response.use(
  (response) => {
    const uiStore = useUiStore();

    if (response.config.showLoader !== false) {
      uiStore.stopLoading();
    }

    return response;
  },

  (error) => {
    const uiStore = useUiStore();

    if (error.config?.showLoader !== false) {
      uiStore.stopLoading();
    }

    if (axios.isAxiosError(error)) {
      const message =
        error.response?.data?.message?.join?.(", ") ??
        error.response?.data?.message ??
        error.message ??
        "Request failed";

      return Promise.reject(new Error(message));
    }

    return Promise.reject(error);
  },
);
