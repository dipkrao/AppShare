const allowedExtensions = ["apk", "aab", "ipa"];

export function isAllowedFile(file) {
  const name = file?.name || "";
  const ext = name.split(".").pop()?.toLowerCase();
  return allowedExtensions.includes(ext);
}

export function isUnderMaxSize(file, maxSizeMb = 500) {
  const maxBytes = maxSizeMb * 1024 * 1024;
  return file.size <= maxBytes;
}
