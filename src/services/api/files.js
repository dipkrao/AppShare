import { getEnv } from "../../config/env";

const { VITE_API_BASE_URL } = getEnv();

// Mock API for testing - remove this when you have a real backend
function mockUploadResponse(file) {
  return new Promise((resolve) => {
    setTimeout(() => {
      const mockId = Math.random().toString(36).substr(2, 9);
      resolve({
        id: mockId,
        filename: file.name,
        size: file.size,
        uploadedAt: new Date().toISOString(),
        url: `${window.location.origin}/f/${mockId}`,
      });
    }, 2000); // Simulate 2 second upload
  });
}

// Supports progress via XHR
export function uploadFileViaApi(file, { onProgress } = {}) {
  // For testing, use mock API if no real API URL is set
  if (!VITE_API_BASE_URL || VITE_API_BASE_URL === "https://api.example.com") {
    // Simulate progress for mock upload
    let progress = 0;
    const interval = setInterval(() => {
      progress += Math.random() * 20;
      if (progress >= 100) {
        progress = 100;
        clearInterval(interval);
      }
      onProgress && onProgress(Math.round(progress));
    }, 200);

    return mockUploadResponse(file);
  }

  return new Promise((resolve, reject) => {
    const form = new FormData();
    form.append("file", file);

    const xhr = new XMLHttpRequest();
    xhr.open("POST", `${VITE_API_BASE_URL}/uploads`);

    xhr.upload.onprogress = (event) => {
      if (!event.lengthComputable) return;
      const percent = Math.round((event.loaded / event.total) * 100);
      onProgress && onProgress(percent);
    };

    xhr.onload = () => {
      if (xhr.status >= 200 && xhr.status < 300) {
        try {
          const json = JSON.parse(xhr.responseText || "{}");
          resolve(json);
        } catch (e) {
          reject(new Error("Invalid server response"));
        }
      } else {
        reject(new Error("Upload failed through api"));
      }
    };

    xhr.onerror = () => reject(new Error("Network error"));
    xhr.send(form);
  });
}

export async function getFileMetadata(id) {
  // For testing, return mock data if no real API URL is set
  if (!VITE_API_BASE_URL || VITE_API_BASE_URL === "https://api.example.com") {
    return {
      id,
      filename: "mock-app.apk",
      size: 1024 * 1024 * 50, // 50MB
      uploadedAt: new Date().toISOString(),
      url: `${window.location.origin}/f/${id}`,
    };
  }

  const res = await fetch(`${VITE_API_BASE_URL}/files/${id}`);
  if (!res.ok) throw new Error("Not found");
  return res.json();
}
