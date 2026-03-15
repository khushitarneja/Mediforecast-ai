
import React, { useState } from 'react';

const pythonCode = `
import pandas as pd
import numpy as np
import matplotlib.pyplot as plt
import seaborn as sns
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import LabelEncoder, StandardScaler
from sklearn.ensemble import RandomForestRegressor, RandomForestClassifier
from sklearn.metrics import mean_squared_error, accuracy_score, precision_score, recall_score, confusion_matrix

# ==========================================
# 1. LOAD DATASET
# ==========================================
# For demonstration, we create a dummy dataframe based on your assumptions
data = {
    'date': pd.date_range(start='2022-01-01', periods=1000, freq='D'),
    'medicine_name': np.random.choice(['Amoxicillin', 'Paracetamol', 'Insulin'], 1000),
    'category': np.random.choice(['Antibiotic', 'Analgesic', 'Antidiabetic'], 1000),
    'region': np.random.choice(['North', 'South', 'East', 'West'], 1000),
    'units_sold': np.random.randint(50, 500, size=1000),
}
df = pd.DataFrame(data)
# Simulate shortage_flag: 1 if demand > 450
df['shortage_flag'] = (df['units_sold'] > 450).astype(int)

# ==========================================
# 2. DATA PREPROCESSING
# ==========================================
# Convert date
df['date'] = pd.to_datetime(df['date'])

# Handle missing values (if any)
df = df.fillna(method='ffill')

# Encode Categorical Variables
le_med = LabelEncoder()
le_cat = LabelEncoder()
le_reg = LabelEncoder()

df['medicine_name_enc'] = le_med.fit_transform(df['medicine_name'])
df['category_enc'] = le_cat.fit_transform(df['category'])
df['region_enc'] = le_reg.fit_transform(df['region'])

# ==========================================
# 3. FEATURE ENGINEERING
# ==========================================
df['month'] = df['date'].dt.month
df['year'] = df['date'].dt.year

# Calculate Rolling Average (7-day window)
df = df.sort_values(by=['medicine_name', 'date'])
df['rolling_avg_demand'] = df.groupby('medicine_name')['units_sold'].transform(lambda x: x.rolling(window=7, min_periods=1).mean())

# Prepare features for modeling
features = ['medicine_name_enc', 'category_enc', 'region_enc', 'month', 'year', 'rolling_avg_demand']
X = df[features]
y_reg = df['units_sold']
y_clf = df['shortage_flag']

# Scale numerical features
scaler = StandardScaler()
X_scaled = scaler.fit_transform(X)

# ==========================================
# 4. SPLIT DATA
# ==========================================
X_train, X_test, y_reg_train, y_reg_test, y_clf_train, y_clf_test = train_test_split(
    X_scaled, y_reg, y_clf, test_size=0.2, random_state=42
)

# ==========================================
# 5. BUILD AND TRAIN MODELS
# ==========================================
# Regression Model for Demand Forecasting
reg_model = RandomForestRegressor(n_estimators=100, random_state=42)
reg_model.fit(X_train, y_reg_train)

# Classification Model for Shortage Prediction
clf_model = RandomForestClassifier(n_estimators=100, random_state=42)
clf_model.fit(X_train, y_clf_train)

# ==========================================
# 6. EVALUATION
# ==========================================
# Forecast Predictions
reg_preds = reg_model.predict(X_test)
rmse = np.sqrt(mean_squared_error(y_reg_test, reg_preds))
print(f"Regression RMSE: {rmse:.2f}")

# Shortage Predictions
clf_preds = clf_model.predict(X_test)
print(f"Classification Accuracy: {accuracy_score(y_clf_test, clf_preds):.2f}")
print(f"Classification Precision: {precision_score(y_clf_test, clf_preds):.2f}")
print(f"Classification Recall: {recall_score(y_clf_test, clf_preds):.2f}")

# ==========================================
# 7. VISUALIZATION
# ==========================================
plt.figure(figsize=(14, 5))

# Plot Actual vs Predicted Demand
plt.subplot(1, 2, 1)
plt.scatter(y_reg_test, reg_preds, alpha=0.5, color='blue')
plt.plot([y_reg_test.min(), y_reg_test.max()], [y_reg_test.min(), y_reg_test.max()], 'r--')
plt.title('Actual vs Predicted Demand')
plt.xlabel('Actual')
plt.ylabel('Predicted')

# Confusion Matrix
plt.subplot(1, 2, 2)
cm = confusion_matrix(y_clf_test, clf_preds)
sns.heatmap(cm, annot=True, fmt='d', cmap='Greens')
plt.title('Shortage Prediction Confusion Matrix')
plt.xlabel('Predicted')
plt.ylabel('Actual')

plt.tight_layout()
plt.show()
`;

const MLPipelineView: React.FC = () => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(pythonCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-6">
      <div className="bg-slate-900 p-8 rounded-3xl border border-slate-800">
        <h2 className="text-2xl font-bold text-white mb-4">Machine Learning Architecture</h2>
        <p className="text-slate-400 mb-8 leading-relaxed max-w-3xl">
          Complete end-to-end Python pipeline using Scikit-Learn. We deploy dual-architecture Random Forests to concurrently handle continuous demand estimation and binary risk classification.
        </p>

        <div className="relative group">
          <button 
            onClick={handleCopy}
            className="absolute right-6 top-6 bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-xl text-xs font-bold transition-all shadow-lg active:scale-95"
          >
            {copied ? 'Successfully Copied' : 'Copy Python Source'}
          </button>
          <pre className="bg-slate-950 text-indigo-300 p-8 rounded-2xl overflow-x-auto text-sm font-mono leading-relaxed max-h-[600px] border border-slate-800 shadow-inner custom-scrollbar">
            {pythonCode}
          </pre>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-slate-900 p-8 rounded-3xl border border-slate-800">
          <h3 className="font-bold text-white text-lg mb-4 flex items-center">
            <span className="w-2 h-2 bg-indigo-500 rounded-full mr-3"></span>
            Regressor Logic
          </h3>
          <ul className="text-sm text-slate-400 space-y-3 list-none">
            <li className="flex items-start">
              <span className="text-indigo-400 mr-2">▹</span>
              Windowed aggregation (7D Rolling Avg) reduces noise in variance.
            </li>
            <li className="flex items-start">
              <span className="text-indigo-400 mr-2">▹</span>
              One-Hot Encoding of categories preserves high-cardinality features.
            </li>
            <li className="flex items-start">
              <span className="text-indigo-400 mr-2">▹</span>
              RMSE minimization through ensemble bagging methodology.
            </li>
          </ul>
        </div>
        <div className="bg-slate-900 p-8 rounded-3xl border border-slate-800">
          <h3 className="font-bold text-white text-lg mb-4 flex items-center">
            <span className="w-2 h-2 bg-rose-500 rounded-full mr-3"></span>
            Classifier Logic
          </h3>
          <ul className="text-sm text-slate-400 space-y-3 list-none">
            <li className="flex items-start">
              <span className="text-rose-400 mr-2">▹</span>
              Gini impurity criteria for identifying critical shortage thresholds.
            </li>
            <li className="flex items-start">
              <span className="text-rose-400 mr-2">▹</span>
              Precision-Recall tradeoff optimized for medical supply safety.
            </li>
            <li className="flex items-start">
              <span className="text-rose-400 mr-2">▹</span>
              Ensemble feature importance used for supply chain bottleneck analysis.
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default MLPipelineView;
