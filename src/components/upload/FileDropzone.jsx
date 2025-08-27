import { useRef, useState } from "react";
import { isAllowedFile } from "../../utils/validators";
import { useFileUpload } from "../../hooks/useFileUpload";
import ProgressBar from "./ProgressBar";
import QRCode from "react-qr-code";

export default function FileDropzone() {
  const inputRef = useRef(null);
  const [selectedFile, setSelectedFile] = useState(null);
  const [error, setError] = useState(null);
  const {
    status,
    progress,
    result,
    error: uploadError,
    upload,
  } = useFileUpload();

  function onSelect(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!isAllowedFile(file)) {
      setError("Only .apk, .aab, .ipa are allowed");
      setSelectedFile(null);
      return;
    }
    setError(null);
    setSelectedFile(file);
  }

  return (
    <div className="card">
      <input
        ref={inputRef}
        type="file"
        accept=".apk,.aab,.ipa"
        onChange={onSelect}
        style={{ display: "none" }}
      />
      <button className="btn" onClick={() => inputRef.current?.click()}>
        Choose file
      </button>
      {selectedFile && status !== "uploading" && (
        <button
          className="btn"
          style={{ marginLeft: 8 }}
          onClick={() => upload(selectedFile)}
        >
          Upload
        </button>
      )}
      {selectedFile && (
        <div style={{ marginTop: 12 }}>
          Selected: <strong>{selectedFile.name}</strong>
        </div>
      )}
      {status === "uploading" && (
        <div style={{ marginTop: 12 }}>
          <ProgressBar percent={progress} />
          <div className="muted" style={{ marginTop: 6 }}>
            {progress}%
          </div>
        </div>
      )}
      {error && (
        <div className="muted" style={{ marginTop: 12, color: "#f87171" }}>
          {error}
        </div>
      )}
      {uploadError && (
        <div className="muted" style={{ marginTop: 12, color: "#f87171" }}>
          {uploadError}
        </div>
      )}
      {status === "done" && result && (
        <div style={{ marginTop: 16 }}>
          <div>Public link:</div>
          {(() => {
            const url =
              result?.url ||
              (result?.id ? `${window.location.origin}/f/${result.id}` : null);
            if (!url) return <div className="muted">No URL returned</div>;
            return (
              <>
                <a className="btn" href={url} target="_blank" rel="noreferrer">
                  {url}
                </a>
                <div
                  style={{
                    marginTop: 16,
                    background: "white",
                    padding: 12,
                    display: "inline-block",
                    borderRadius: 8,
                  }}
                >
                  <QRCode value={url} size={128} />
                </div>
              </>
            );
          })()}
        </div>
      )}
    </div>
  );
}
