from flask import Flask, request, jsonify
from flask_cors import CORS
import joblib
import traceback
import os

app = Flask(__name__)
CORS(app) 

MODEL_PATH = os.path.join(os.path.dirname(__file__), 'models', 'spam_model.pkl')
VECT_PATH  = os.path.join(os.path.dirname(__file__), 'models', 'vectorizer.pkl')

model = joblib.load(MODEL_PATH)
vectorizer = joblib.load(VECT_PATH)

@app.route('/')
def home():
    return "Server is running!"

@app.route('/predict', methods=['POST'])
def predict():
    try:
        data = request.get_json(force=True)
        text = data.get('message','')
        X = vectorizer.transform([text])
        pred = int(model.predict(X)[0])
        label = 'Ham' if pred == 1 else 'Spam'   # match your label mapping
        return jsonify({'prediction': label, 'raw_label': pred})
    except Exception as e:
        return jsonify({'error': str(e), 'trace': traceback.format_exc()}), 500

if __name__ == '__main__':
    app.run(debug=True)


