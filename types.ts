
export interface User {
  id: string;
  username: string;
}

export interface MedicineRecord {
  id?: string;
  user_id?: string;
  date: string;
  medicine_name: string;
  category: string;
  region: string;
  units_sold: number;
  shortage_flag: number;
  predicted_units?: number;
  shortage_probability?: number;
}

export enum ViewType {
  DASHBOARD = 'DASHBOARD',
  DATA_MANAGEMENT = 'DATA_MANAGEMENT',
  PYTHON_SOURCE = 'PYTHON_SOURCE'
}

export interface PredictionResult {
  demand: number;
  isShortage: boolean;
  confidence: number;
  explanation: string;
}
