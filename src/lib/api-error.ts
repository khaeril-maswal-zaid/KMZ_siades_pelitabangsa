import axios from "axios";

type ApiErrorPayload = {
  message?: unknown;
  errors?: unknown;
};

export class ApiError extends Error {
  constructor(
    message: string,
    public readonly status: number | null,
    public readonly fieldErrors: Record<string, string[]>,
  ) {
    super(message);
    this.name = "ApiError";
  }
}

function normalizeFieldErrors(value: unknown): Record<string, string[]> {
  if (!value || typeof value !== "object" || Array.isArray(value)) {
    return {};
  }

  return Object.fromEntries(
    Object.entries(value).flatMap(([field, messages]) => {
      if (Array.isArray(messages)) {
        return [
          [
            field,
            messages.filter(
              (item): item is string => typeof item === "string",
            ),
          ],
        ];
      }
      return typeof messages === "string" ? [[field, [messages]]] : [];
    }),
  );
}

export function toApiError(error: unknown): ApiError {
  if (error instanceof ApiError) {
    return error;
  }

  if (axios.isAxiosError<ApiErrorPayload>(error)) {
    const payload = error.response?.data;
    const fieldErrors = normalizeFieldErrors(payload?.errors);
    const firstFieldError = Object.values(fieldErrors).flat()[0];
    const message =
      (typeof payload?.message === "string" && payload.message) ||
      firstFieldError ||
      (error.code === "ERR_NETWORK"
        ? "Backend tidak dapat dijangkau. Periksa koneksi dan konfigurasi API."
        : "Permintaan ke server belum berhasil.");

    return new ApiError(message, error.response?.status ?? null, fieldErrors);
  }

  return new ApiError(
    error instanceof Error
      ? error.message
      : "Terjadi kesalahan yang tidak terduga.",
    null,
    {},
  );
}

export function getApiErrorMessage(error: unknown, fallback: string) {
  const apiError = toApiError(error);
  const firstFieldError = Object.values(apiError.fieldErrors).flat()[0];
  return firstFieldError ?? apiError.message ?? fallback;
}
