import { useState } from "react";
import { isAllowedFile, isUnderMaxSize } from "../utils/validators";
import { uploadFileViaApi } from "../services/api/files";
import { getEnv } from "../config/env";

export function useFileUpload() {
  const [status, setStatus] = useState("idle"); // idle | uploading | done | error
  const [error, setError] = useState(null);
  const [result, setResult] = useState(null);
  const [progress, setProgress] = useState(0);
  const { VITE_UPLOAD_MAX_SIZE_MB } = getEnv();

  async function upload(file) {
    setError(null);
    setResult(null);
    setProgress(0);
    if (!file) return;
    if (!isAllowedFile(file)) {
      setError("Only .apk, .aab, .ipa are allowed");
      return;
    }
    if (!isUnderMaxSize(file, VITE_UPLOAD_MAX_SIZE_MB)) {
      setError(`File exceeds ${VITE_UPLOAD_MAX_SIZE_MB} MB`);
      return;
    }
    try {
      setStatus("uploading");
      const json = await uploadFileViaApi(file, {
        onProgress: (p) => setProgress(p),
      });
      setResult(json);
      setStatus("done");
    } catch (e) {
      setError(e.message || "Upload failed");
      setStatus("error");
    }
  }

  return { status, error, result, progress, upload };
}
