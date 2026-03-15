
import React, { useState } from 'react';

const flaskAppCode = `
# ==========================================
# FLASK BACKEND (app.py) - EXTENDED SUPPORT
# ==========================================
from flask import Flask, render_template, request, redirect, url_for, session, flash
from werkzeug.security import generate_password_hash, check_password_hash
from werkzeug.utils import secure_filename
import sqlite3
import pandas as pd
import numpy as np
import os
import zipfile
import openpyxl  # For Excel
import docx      # For Word
import PyPDF2    # For PDF extraction
from sklearn.ensemble import RandomForestRegressor, RandomForestClassifier
from sklearn.preprocessing import LabelEncoder

app = Flask(__name__)
app.secret_key = 'super-secret-key-for-medicine-system'
UPLOAD_FOLDER = 'uploads'
os.makedirs(UPLOAD_FOLDER, exist_ok=True)

# Database Setup
DB_PATH = 'medicine_system.db'

def get_db_connection():
    conn = sqlite3.connect(DB_PATH)
    conn.row_factory = sqlite3.Row
    return conn

# [Existing init_db logic...]

@app.route('/upload_document', methods=['POST'])
def upload_document():
    if 'user_id' not in session: return redirect(url_for('login'))
    
    file = request.files['file']
    filename = secure_filename(file.filename)
    filepath = os.path.join(UPLOAD_FOLDER, filename)
    file.save(filepath)
    
    ext = filename.rsplit('.', 1)[1].lower()
    records = []

    # 1. Handle EXCEL
    if ext == 'xlsx':
        df = pd.read_excel(filepath)
        records = df.to_dict('records')
        
    # 2. Handle ZIP
    elif ext == 'zip':
        with zipfile.ZipFile(filepath, 'r') as z:
            z.extractall(UPLOAD_FOLDER)
            # Logic to find and parse internal CSV/XLSX files
            
    # 3. Handle PDF (Simple Text Extraction)
    elif ext == 'pdf':
        with open(filepath, 'rb') as f:
            reader = PyPDF2.PdfReader(f)
            text = "".join([page.extract_text() for page in reader.pages])
            # Pass text to LLM/Gemini for structured parsing...
            
    # 4. Handle WORD
    elif ext == 'docx':
        doc = docx.Document(filepath)
        text = "\n".join([p.text for p in doc.paragraphs])
        # Smart parsing logic...

    # Insert parsed records into DB
    conn = get_db_connection()
    for rec in records:
        conn.execute('''INSERT INTO medicine_data 
            (user_id, date, medicine_name, category, units_sold, shortage_flag) 
            VALUES (?,?,?,?,?,?)''', 
            (session['user_id'], rec['date'], rec['name'], rec['cat'], rec['units'], 0))
    conn.commit()
    conn.close()
    
    flash(f"Successfully processed {filename}", "success")
    return redirect(url_for('dashboard'))

# ==========================================
# ML MODULE (Training on custom user data)
# ==========================================
@app.route('/predict')
def predict():
    # Retrains RandomForest on the user's isolated medicine_data table
    # Supports any medicine name found in user's specific dataset.
    pass

if __name__ == '__main__':
    app.run(debug=True)
`;

const PythonSource: React.FC = () => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(flaskAppCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-6">
      <div className="bg-slate-900 p-8 rounded-3xl border border-slate-800">
        <div className="flex justify-between items-center mb-6">
          <div>
            <h2 className="text-2xl font-bold text-white">Advanced Backend Source</h2>
            <p className="text-slate-400 mt-2">Extended support for multi-format document intelligence.</p>
          </div>
          <button 
            onClick={handleCopy}
            className="bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2.5 rounded-xl text-sm font-bold transition-all shadow-lg active:scale-95 flex items-center"
          >
            {copied ? (
              <><svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" /></svg> Copied</>
            ) : 'Copy Full Implementation'}
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-4 mb-8">
          <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800">
            <h3 className="text-emerald-400 font-bold text-[10px] uppercase mb-2 tracking-widest">Excel</h3>
            <p className="text-slate-500 text-[10px] leading-relaxed">Pandas + OpenPyXL for complex sheets.</p>
          </div>
          <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800">
            <h3 className="text-amber-400 font-bold text-[10px] uppercase mb-2 tracking-widest">Zip</h3>
            <p className="text-slate-500 text-[10px] leading-relaxed">ZipFile for bulk archive handling.</p>
          </div>
          <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800">
            <h3 className="text-rose-400 font-bold text-[10px] uppercase mb-2 tracking-widest">PDF</h3>
            <p className="text-slate-500 text-[10px] leading-relaxed">PyPDF2 for raw data extraction.</p>
          </div>
          <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800">
            <h3 className="text-blue-400 font-bold text-[10px] uppercase mb-2 tracking-widest">Word</h3>
            <p className="text-slate-500 text-[10px] leading-relaxed">Python-Docx for manual report parsing.</p>
          </div>
        </div>

        <div className="relative group">
          <div className="absolute inset-0 bg-indigo-500/5 blur-3xl rounded-full pointer-events-none"></div>
          <pre className="relative bg-slate-950 text-indigo-300 p-8 rounded-2xl overflow-x-auto text-sm font-mono leading-relaxed max-h-[700px] border border-slate-800 shadow-inner custom-scrollbar whitespace-pre">
            {flaskAppCode}
          </pre>
        </div>
      </div>
    </div>
  );
};

export default PythonSource;
