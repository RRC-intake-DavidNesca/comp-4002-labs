export interface ApiResponse {
  status: string;
  data?: unknown;
  message?: string;
  code?: string;
}

export function successResponse(data?: unknown, message?: string): ApiResponse {
  return { status: "success", data, message };
}

export function errorResponse(message: string, code?: string): ApiResponse {
  return { status: "error", message, code };
}
