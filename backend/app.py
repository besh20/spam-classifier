from flask import Flask, request, jsonify
from flask_cors import CORS
import joblib
import traceback
import os
import numpy as np

app = Flask(__name__)
CORS(app)

MODEL_PATH = os.path.join(os.path.dirname(__file__), 'models', 'spam_model.pkl')
VECT_PATH  = os.path.join(os.path.dirname(__file__), 'models', 'vectorizer.pkl')

model = joblib.load(MODEL_PATH)
vectorizer = joblib.load(VECT_PATH)

def get_spam_words(text, top_n=5):
    """Return top N words in the email that contribute most to spam prediction."""
    feature_names = np.array(vectorizer.get_feature_names_out())
    X = vectorizer.transform([text])
    spam_coef = model.coef_[0]  # Class 0 is spam
    present = X.nonzero()[1]    # indices of words present in text
    present_weights = spam_coef[present]
    # Sort present words by spammy weight (descending)
    sorted_idx = np.argsort(-present_weights)
    top_idxs = present[sorted_idx[:top_n]]
    spam_words = feature_names[top_idxs].tolist()
    # Only return words with positive contribution
    spam_words = [w for idx, w in zip(top_idxs, feature_names[top_idxs]) if spam_coef[idx] > 0]
    return spam_words

@app.route('/')
def home():
    return "Server is running!"

@app.route('/predict', methods=['POST'])
def predict():
    try:
        data = request.get_json(force=True)

        # Batch case: {"messages": [...]}
        if isinstance(data.get("messages"), list):
            texts = data["messages"]
            X = vectorizer.transform(texts)
            probs = model.predict_proba(X)
            preds = model.predict(X)
            results = []
            for text, pred, prob in zip(texts, preds, probs):
                label = "Ham" if pred == 1 else "Spam"
                confidence = float(max(prob))
                spam_words = get_spam_words(text) if pred == 0 else []
                results.append({
                    "message": text,
                    "prediction": label,
                    "confidence": confidence,
                    "raw_label": int(pred),
                    "spam_words": spam_words
                })
            return jsonify(results)

        # Single case: {"message": "..."}
        text = data.get("message", "")
        X = vectorizer.transform([text])
        prob = model.predict_proba(X)[0]
        pred = int(model.predict(X)[0])
        label = "Ham" if pred == 1 else "Spam"
        confidence = float(max(prob))
        spam_words = get_spam_words(text) if pred == 0 else []
        return jsonify({
            "prediction": label,
            "confidence": confidence,
            "raw_label": pred,
            "spam_words": spam_words
        })

    except Exception as e:
        return jsonify({"error": str(e), "trace": traceback.format_exc()}), 500

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000, debug=True)
