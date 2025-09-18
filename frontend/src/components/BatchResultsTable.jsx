import React from "react";

export default function BatchResultsTable({ batchResults }) {
  if (!batchResults.length) return null;

  const spamResults = batchResults.filter((item) => item.prediction === "Spam");
  const hamResults = batchResults.filter((item) => item.prediction === "Ham");

  return (
    <div className="card" style={{ marginTop: "2rem" }}>
      <h2>Batch Results</h2>
      <div style={{ marginBottom: "1rem" }}>
        <b>Summary:</b>{" "}
        <span style={{ color: "#d32f2f", marginRight: "1rem" }}>
          Spam: {spamResults.length}
        </span>
        <span style={{ color: "#388e3c" }}>
          Ham: {hamResults.length}
        </span>
      </div>
      {spamResults.length > 0 && (
        <div style={{ marginBottom: "1.5rem" }}>
          <h4 style={{ color: "#d32f2f" }}>Spam Emails</h4>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>Email Preview</th>
                  <th>Prediction</th>
                  <th>Confidence</th>
                  <th>Spammy Words</th>
                </tr>
              </thead>
              <tbody>
                {spamResults.map((item, idx) => (
                  <tr key={idx}>
                    <td>
                      {item.message.slice(0, 50)}
                      {item.message.length > 50 ? "..." : ""}
                    </td>
                    <td style={{ color: "#d32f2f", fontWeight: "bold" }}>
                      {item.prediction}
                    </td>
                    <td>{(item.confidence * 100).toFixed(2)}%</td>
                    <td>
                      {item.spam_words && item.spam_words.length > 0 ? (
                        item.spam_words.map((word) => (
                          <span className="spamword" key={word}>
                            {word}
                          </span>
                        ))
                      ) : (
                        "-"
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
      {hamResults.length > 0 && (
        <div>
          <h4 style={{ color: "#388e3c" }}>Ham Emails</h4>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>Email Preview</th>
                  <th>Prediction</th>
                  <th>Confidence</th>
                </tr>
              </thead>
              <tbody>
                {hamResults.map((item, idx) => (
                  <tr key={idx}>
                    <td>
                      {item.message.slice(0, 50)}
                      {item.message.length > 50 ? "..." : ""}
                    </td>
                    <td style={{ color: "#388e3c", fontWeight: "bold" }}>
                      {item.prediction}
                    </td>
                    <td>{(item.confidence * 100).toFixed(2)}%</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}