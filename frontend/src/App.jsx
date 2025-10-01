import { useState } from "react";
import SingleEmailForm from "./components/SingleEmailForm";
import BatchUploadForm from "./components/BatchUploadForm";
import BatchResultsTable from "./components/BatchResultsTable";
import "./App.css";

function App() {
  const [message, setMessage] = useState("");
  const [result, setResult] = useState(null);
  const [batchResults, setBatchResults] = useState([]);
  const [inputError, setInputError] = useState("");
  const [fileError, setFileError] = useState("");
  const [selectedFile, setSelectedFile] = useState(null);
  const [batchEmails, setBatchEmails] = useState([]);
  const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

  // --- Logic handlers ---
  async function classifyEmail() {
    if (!message.trim()) {
      setInputError("Please enter an email to classify.");
      setResult(null);
      return;
    }
    setInputError("");
    const res = await fetch(`${API_URL}/predict`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message }),
    });
    const data = await res.json();
    setResult(data);
    setBatchResults([]);
  }

  function handleFileUpload(e) {
    const file = e.target.files[0];
    if (!file) {
      setFileError("Please select a file to upload.");
      setSelectedFile(null);
      setBatchEmails([]);
      return;
    }
    setFileError("");
    setSelectedFile(file);
    const reader = new FileReader();
    reader.onload = (event) => {
      const content = event.target.result;
      let emails = [];
      if (file.name.endsWith(".txt") || file.name.endsWith(".csv")) {
        emails = content.split("\n").map((line) => line.trim()).filter(Boolean);
      } else {
        setFileError("Only .txt or .csv files are supported.");
        setBatchEmails([]);
        setSelectedFile(null);
        return;
      }
      if (emails.length === 0) {
        setFileError("No emails found in the selected file.");
        setBatchEmails([]);
        setSelectedFile(null);
        return;
      }
      setBatchEmails(emails);
      setBatchResults([]);
    };
    reader.readAsText(file);
  }

  function removeFile() {
    setSelectedFile(null);
    setBatchEmails([]);
    setBatchResults([]);
    setFileError("");
  }

  async function classifyBatch() {
    if (!batchEmails.length) {
      setFileError("No emails to classify. Please upload a file.");
      return;
    }
    setFileError("");
    const res = await fetch(`${API_URL}/predict`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ messages: batchEmails }),
    });
    const data = await res.json();
    setBatchResults(Array.isArray(data) ? data : []);
    setResult(null);
  }

  return (
    <div className="app-container">
      <h1>Email Spam Classifier</h1>
      <div className="center-content">
        <SingleEmailForm
          message={message}
          setMessage={setMessage}
          classifyEmail={classifyEmail}
          inputError={inputError}
          result={result}
        />
        <BatchUploadForm
          selectedFile={selectedFile}
          removeFile={removeFile}
          handleFileUpload={handleFileUpload}
          batchEmails={batchEmails}
          classifyBatch={classifyBatch}
          fileError={fileError}
        />
        <BatchResultsTable batchResults={batchResults} />
      </div>
    </div>
  );
}

export default App;