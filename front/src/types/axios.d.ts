// src/types/axios.d.ts

import "axios";

declare module "axios" {
  export interface AxiosRequestConfig {
    showLoader?: boolean;
  }

  export interface InternalAxiosRequestConfig {
    showLoader?: boolean;
  }
}
