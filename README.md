# Spam Email Classifier (ML + Flask + React)

## 🚀 Project Overview
- Machine learning model (Logistic Regression) trained on email dataset.
- Flask backend serving predictions (`/predict` endpoint).
- React (Vite) frontend to input emails and view predictions.

## 📂 Folder Structure
SPAM/
├─ backend/          # Flask API  
│  ├─ app.py  
│  ├─ models/        # Trained model + vectorizer  
│  └─ requirements.txt  
├─ frontend/         # React + Vite frontend  
├─ notebooks/        # Jupyter notebooks (training)  
└─ emailData.csv     # Dataset  

## ⚙️ Setup Instructions

### Backend (Flask)
```bash
cd backend
python -m venv env
source env/bin/activate   # Linux/Mac
env\Scripts\activate      # Windows
pip install -r requirements.txt
python app.py

### Frontend (React + Vite)
cd frontend
npm install
npm run dev




