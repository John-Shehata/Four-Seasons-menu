import type { BaseQueryFn } from "@reduxjs/toolkit/query";
import { isAxiosError, type AxiosRequestConfig } from "axios";
import type { ApiError, ApiReply } from "@/lib/types";
import { ApiService } from "./ApiService";
import { log } from "./logger";

export type AxiosQueryArgs = Pick<AxiosRequestConfig, "method" | "data" | "params"> & { url: string };

export const NETWORK_ERROR = "NETWORK_ERROR";
/** The reply had an error status but not our `ApiReply` body, e.g. the host's own error page. */
export const UNKNOWN_ERROR_CODE = "unknown";

/** A refused request has its HTTP status and `code`. A network error means no reply arrived. */
export type ApiQueryError = ({ status: number } & ApiError) | { status: typeof NETWORK_ERROR };

/** RTK Query base query on top of ApiService: unwraps `data`, or returns an `ApiQueryError`. */
export const axiosBaseQuery =
  (): BaseQueryFn<AxiosQueryArgs, unknown, ApiQueryError> =>
  async ({ url, method = "GET", data, params }) => {
    try {
      const response = await ApiService.request<{ data: unknown }>({ url, method, data, params });
      return { data: response.data.data };
    } catch (error) {
      if (isAxiosError<ApiReply<never>>(error) && error.response) {
        const { status, data: reply } = error.response;
        const details = typeof reply === "object" && reply !== null && "error" in reply ? reply.error : { code: UNKNOWN_ERROR_CODE };
        return { error: { status, ...details } };
      }

      log.error("[api] no reply", method, url, error);
      return { error: { status: NETWORK_ERROR } };
    }
  };
