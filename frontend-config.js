// Frontend Configuration for AppShare Backend
// Copy these settings to your frontend .env file

const frontendConfig = {
  // Update your frontend .env file with these values:
  env: {
    VITE_API_BASE_URL: "http://localhost:5000/api",
    VITE_UPLOAD_MAX_SIZE_MB: "100",
  },

  // Update your frontend src/config/env.js file:
  envJs: `
// src/config/env.js
export function getEnv() {
  return {
    VITE_API_BASE_URL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api',
    VITE_UPLOAD_MAX_SIZE_MB: import.meta.env.VITE_UPLOAD_MAX_SIZE_MB || '100'
  };
}
  `,

  // Update your frontend src/services/api/files.js:
  apiFilesJs: `
// Replace the mock API calls with real API calls
export function uploadFileViaApi(file, { onProgress } = {}) {
  return new Promise((resolve, reject) => {
    const form = new FormData();
    form.append("file", file);

    const xhr = new XMLHttpRequest();
    xhr.open("POST", \`\${getEnv().VITE_API_BASE_URL}/files/upload\`);

    xhr.upload.onprogress = (event) => {
      if (!event.lengthComputable) return;
      const percent = Math.round((event.loaded / event.total) * 100);
      onProgress && onProgress(percent);
    };

    xhr.onload = () => {
      if (xhr.status >= 200 && xhr.status < 300) {
        try {
          const json = JSON.parse(xhr.responseText || "{}");
          resolve(json.data); // Note: backend returns { success: true, data: {...} }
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

export async function getFileMetadata(shareId) {
  const res = await fetch(\`\${getEnv().VITE_API_BASE_URL}/files/\${shareId}\`);
  if (!res.ok) throw new Error("Not found");
  const response = await res.json();
  return response.data; // Note: backend returns { success: true, data: {...} }
}
  `,

  // Instructions for updating the frontend:
  instructions: `
## 🔄 Frontend Integration Steps

1. **Update Environment Variables**
   Create or update your frontend .env file:
   \`\`\`env
   VITE_API_BASE_URL=http://localhost:5000/api
   VITE_UPLOAD_MAX_SIZE_MB=100
   \`\`\`

2. **Update API Configuration**
   - Update src/config/env.js with the new API base URL
   - Update src/services/api/files.js to use real API endpoints
   - Remove mock API code

3. **Test the Integration**
   - Start the backend: npm run dev (in AppShare-Backend directory)
   - Start the frontend: npm run dev (in AppShare directory)
   - Try uploading a .apk, .aab, or .ipa file

4. **Verify Backend Connection**
   - Check browser network tab for API calls
   - Verify files are stored in the uploads directory
   - Check MongoDB for file records

## 🔗 API Endpoints Mapping

| Frontend Action | Backend Endpoint |
|----------------|------------------|
| File Upload | POST /api/files/upload |
| Get File Info | GET /api/files/:shareId |
| Download File | GET /api/files/download/:filename |
| View All Files | GET /api/files |

## 📝 Important Notes

- The backend returns responses in format: { success: true, data: {...} }
- Update your frontend to handle this response structure
- File uploads are stored locally in the uploads/ directory
- Each file gets a unique shareId for public access
- Download tracking and analytics are automatically recorded
  `,
};

console.log("📋 Frontend Configuration for AppShare Backend");
console.log("================================================");
console.log(frontendConfig.instructions);

module.exports = frontendConfig;
