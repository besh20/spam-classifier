import React, { useRef } from "react";

export default function BatchUploadForm({
  selectedFile,
  removeFile,
  handleFileUpload,
  batchEmails,
  classifyBatch,
  fileError,
}) {
  const fileInputRef = useRef(null);

  return (
    <div className="card">
      <h2>Batch Email Test (.txt / .csv)</h2>
      <input
        type="file"
        accept=".txt,.csv"
        ref={fileInputRef}
        style={{ display: selectedFile ? "none" : "inline" }}
        onChange={handleFileUpload}
        className="input"
      />
      {selectedFile && (
        <div style={{ marginTop: "0.5rem" }}>
          <b>Selected file:</b> {selectedFile.name}
          <button className="remove-btn" onClick={removeFile}>
            Remove
          </button>
          <div>
            <b>Emails in file:</b> {batchEmails.length}
          </div>
          <button className="primary-btn" onClick={classifyBatch}>
            Classify Batch
          </button>
        </div>
      )}
      {fileError && <p className="error">{fileError}</p>}
    </div>
  );
}