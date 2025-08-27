export function getEnv() {
  return {
    VITE_API_BASE_URL: import.meta?.env?.VITE_API_BASE_URL || "",
    VITE_UPLOAD_MAX_SIZE_MB: Number(
      import.meta?.env?.VITE_UPLOAD_MAX_SIZE_MB || 500
    ),
  };
}
