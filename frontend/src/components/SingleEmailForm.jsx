import React from "react";

export default function SingleEmailForm({
  message,
  setMessage,
  classifyEmail,
  inputError,
  result,
}) {
  return (
    <div className="card">
      <h2>Manual Email Test</h2>
      <textarea
        rows={5}
        cols={50}
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        placeholder="Paste your email here..."
        className="input"
      />
      <button className="primary-btn" onClick={classifyEmail}>
        Classify
      </button>
      {inputError && <p className="error">{inputError}</p>}

      {result && (
        <div className="result">
          <p>
            Prediction:{" "}
            <strong
              style={{
                color: result.prediction === "Spam" ? "#d32f2f" : "#388e3c",
              }}
            >
              {result.prediction}
            </strong>
          </p>
          <p>Confidence: {(result.confidence * 100).toFixed(2)}%</p>
          <div className="confidence-bar-bg">
            <div
              className="confidence-bar"
              style={{
                width: `${(result.confidence * 100).toFixed(0)}%`,
                background:
                  result.prediction === "Spam" ? "#ff4d4d" : "#4CAF50",
              }}
            />
          </div>
          {result.spam_words && result.spam_words.length > 0 && (
            <div className="spamwords">
              <b>Spammy words detected:</b>{" "}
              {result.spam_words.map((word) => (
                <span className="spamword" key={word}>
                  {word}
                </span>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}