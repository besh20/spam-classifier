import { useState } from "react";

function App() {
  const [message, setMessage] = useState("");
  const [result, setResult] = useState("");

  async function classifyEmail() {
    const res = await fetch("http://127.0.0.1:5000/predict", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message }), // must match Flask API
    });

    const data = await res.json();
    setResult(data.prediction); // Flask returns { prediction: "spam" }
  }

  return (
    <div style={{ padding: "2rem", fontFamily: "Arial" }}>
      <h1>Email Spam Classifier</h1>

      <textarea
        rows="5"
        cols="40"
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        placeholder="Paste your email here..."
      />

      <br />
      <button onClick={classifyEmail} style={{ marginTop: "1rem" }}>
        Classify
      </button>

      {result && (
        <p>
          Prediction: <strong>{result}</strong>
        </p>
      )}
    </div>
  );
}

export default App;
