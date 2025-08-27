import { createContext, useContext, useState } from "react";

const UploadContext = createContext(null);

export function UploadProvider({ children }) {
  const [queue, setQueue] = useState([]);
  const value = { queue, setQueue };
  return (
    <UploadContext.Provider value={value}>{children}</UploadContext.Provider>
  );
}

export function useUploadContext() {
  const ctx = useContext(UploadContext);
  if (!ctx)
    throw new Error("useUploadContext must be used within UploadProvider");
  return ctx;
}
