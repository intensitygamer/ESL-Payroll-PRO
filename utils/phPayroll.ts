
/**
 * PH Payroll Utils based on 2024 standards
 */

export const calculateSSS = (grossPay: number): number => {
  // Simplified 2024 SSS Table Logic
  // Rate is roughly 4.5% for employee share, capped at a certain amount
  if (grossPay < 4250) return 180;
  if (grossPay >= 29750) return 1350; // Max contribution for employee
  return Math.min(grossPay * 0.045, 1350);
};

export const calculatePhilHealth = (grossPay: number): number => {
  // 2024-2025 PhilHealth rate is 5% shared 50/50
  // Employee share is 2.5%
  const rate = 0.025;
  const minPay = 10000;
  const maxPay = 100000;
  
  if (grossPay <= minPay) return minPay * rate;
  if (grossPay >= maxPay) return maxPay * rate;
  return grossPay * rate;
};

export const calculatePagIBIG = (grossPay: number): number => {
  // New 2024 Mandatory: 200 pesos (Employee Share)
  return 200;
};

export const calculateWithholdingTax = (taxableIncome: number): number => {
  // Simplified 2023+ TRAIN Law Annualized for Monthly
  // Monthly Threshold: 20,833.33 (250k / 12)
  if (taxableIncome <= 20833.33) return 0;
  if (taxableIncome <= 33333) return (taxableIncome - 20833) * 0.15;
  if (taxableIncome <= 66667) return 1875 + (taxableIncome - 33333) * 0.20;
  if (taxableIncome <= 166667) return 8541.67 + (taxableIncome - 66667) * 0.25;
  return 33541.67 + (taxableIncome - 166667) * 0.30;
};
