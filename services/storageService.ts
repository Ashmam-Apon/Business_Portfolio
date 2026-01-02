import { AppData } from '../types';
import { DEFAULT_DATA } from '../constants';

const STORAGE_KEY = 'nexus_portfolio_data';

export const loadData = (): AppData => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      return JSON.parse(stored);
    }
  } catch (e) {
    console.error("Failed to load data", e);
  }
  return DEFAULT_DATA;
};

export const saveData = (data: AppData): void => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch (e) {
    console.error("Failed to save data", e);
    // Fallback: Quota exceeded is common with base64 images
    alert("Storage limit reached. Try using smaller images or external URLs.");
  }
};
