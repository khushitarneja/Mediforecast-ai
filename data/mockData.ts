
import { MedicineRecord } from '../types';

export const MEDICINES = ['Amoxicillin', 'Paracetamol', 'Insulin', 'Metformin', 'Lisinopril'];
export const CATEGORIES = ['Antibiotics', 'Analgesics', 'Antidiabetics', 'Cardiovascular'];
export const REGIONS = ['North', 'South', 'East', 'West', 'Central'];

export const generateMockData = (): MedicineRecord[] => {
  const data: MedicineRecord[] = [];
  const baseDate = new Date('2023-01-01');

  for (let i = 0; i < 60; i++) {
    const currentDate = new Date(baseDate);
    currentDate.setDate(baseDate.getDate() + (i * 7)); // Weekly data
    
    MEDICINES.forEach(med => {
      const units = 100 + Math.floor(Math.random() * 500) + (i * 5); // Growing trend
      const isShortage = units > 550 ? 1 : 0;
      
      data.push({
        date: currentDate.toISOString().split('T')[0],
        medicine_name: med,
        category: CATEGORIES[Math.floor(Math.random() * CATEGORIES.length)],
        region: REGIONS[Math.floor(Math.random() * REGIONS.length)],
        units_sold: units,
        shortage_flag: isShortage,
        predicted_units: units + (Math.random() * 40 - 20)
      });
    });
  }
  return data;
};

export const MOCK_RECORDS = generateMockData();
