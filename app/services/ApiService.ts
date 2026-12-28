import axios from "axios";

/**
 * The only HTTP client. It calls our own route handlers in app/api, and rejects on a 4xx or 5xx status.
 * Browser only: "/api" has no host on the server.
 */
export const ApiService = axios.create({ baseURL: "/api" });
