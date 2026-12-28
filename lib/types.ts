/** Why a request failed. The interface translates `code`, so the server never sends sentences. */
export interface ApiError {
  code: string;
  /** Field name → `validation` message key, for a form the server refused. */
  fields?: Record<string, string>;
}

/** Body of every reply from our own /api routes. */
export type ApiReply<T> = { data: T } | { error: ApiError };
