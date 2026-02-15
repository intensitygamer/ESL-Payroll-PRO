
import React, { useState, useMemo } from 'react';
import { Employee, TimeRecord, PayrollCalculation } from '../types';
import { calculateSSS, calculatePhilHealth, calculatePagIBIG, calculateWithholdingTax } from '../utils/phPayroll';
import { Download, CheckCircle2, AlertCircle, FileText, Share2 } from 'lucide-react';
import { analyzePayrollDiscrepancy } from '../services/geminiService';

interface Props {
  employees: Employee[];
  timeRecords: TimeRecord[];
}

const PayrollProcessor: React.FC<Props> = ({ employees, timeRecords }) => {
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysis, setAnalysis] = useState<any>(null);

  const calculations = useMemo(() => {
    return employees.map(emp => {
      const empRecords = timeRecords.filter(r => r.employeeId === emp.id);
      const totalHours = empRecords.reduce((sum, r) => sum + r.hoursWorked, 0);
      const totalLessons = empRecords.reduce((sum, r) => sum + r.lessonsCompleted, 0);
      
      const grossPay = (totalHours * emp.hourlyRate) + (totalLessons * emp.lessonRate);
      const sss = calculateSSS(grossPay);
      const philhealth = calculatePhilHealth(grossPay);
      const pagibig = calculatePagIBIG(grossPay);
      const taxableIncome = grossPay - sss - philhealth - pagibig;
      const tax = calculateWithholdingTax(taxableIncome);
      const deductions = sss + philhealth + pagibig + tax;

      return {
        employeeId: emp.id,
        fullName: `${emp.firstName} ${emp.lastName}`,
        grossPay,
        sssDeduction: sss,
        philhealthDeduction: philhealth,
        pagibigDeduction: pagibig,
        withholdingTax: tax,
        totalDeductions: deductions,
        netPay: grossPay - deductions
      } as PayrollCalculation;
    });
  }, [employees, timeRecords]);

  const handleAIAnalysis = async () => {
    setIsAnalyzing(true);
    const result = await analyzePayrollDiscrepancy(calculations);
    setAnalysis(result);
    setIsAnalyzing(false);
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-700">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900 dark:text-slate-100">Payroll Engine</h2>
          <p className="text-slate-500 dark:text-slate-400">Auto-calculated statutory deductions based on PH 2024 standards.</p>
        </div>
        <div className="flex space-x-2">
          <button 
            onClick={handleAIAnalysis}
            disabled={isAnalyzing}
            className="flex items-center space-x-2 px-4 py-2 bg-indigo-50 dark:bg-indigo-500/10 text-indigo-700 dark:text-indigo-400 rounded-xl hover:bg-indigo-100 dark:hover:bg-indigo-500/20 border border-indigo-100 dark:border-indigo-900/30 transition-all"
          >
            <AlertCircle size={18} />
            <span className="font-semibold text-sm">{isAnalyzing ? 'Analyzing...' : 'AI Compliance Check'}</span>
          </button>
          <button className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-all shadow-lg shadow-blue-100 dark:shadow-blue-900/20">
            <Download size={18} />
            <span className="font-semibold text-sm">Download Bank File</span>
          </button>
        </div>
      </div>

      {analysis && (
        <div className="bg-gradient-to-r from-indigo-600 to-blue-700 dark:from-indigo-900 dark:to-blue-900 rounded-2xl p-6 text-white shadow-xl shadow-indigo-100 dark:shadow-none">
          <div className="flex items-start justify-between">
            <div className="flex items-center space-x-3 mb-4">
              <div className="p-2 bg-white/20 rounded-lg">
                <AlertCircle size={24} />
              </div>
              <h3 className="text-lg font-bold">Gemini Payroll Audit Results</h3>
            </div>
            <button onClick={() => setAnalysis(null)} className="text-white/60 hover:text-white transition-colors"><CheckCircle2 size={20} /></button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-4">
            <div>
              <p className="text-indigo-100 dark:text-indigo-300 text-sm font-bold mb-2 uppercase tracking-widest">AI Insights</p>
              <ul className="space-y-2">
                {analysis.insights.map((insight: string, i: number) => (
                  <li key={i} className="flex items-start space-x-2 text-sm leading-relaxed">
                    <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-white dark:bg-indigo-400 flex-shrink-0" />
                    <span>{insight}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="text-indigo-100 dark:text-indigo-300 text-sm font-bold mb-2 uppercase tracking-widest">Potential Warnings</p>
              <ul className="space-y-2">
                {analysis.warnings.map((warning: string, i: number) => (
                  <li key={i} className="flex items-start space-x-2 text-sm bg-white/10 dark:bg-black/20 p-2 rounded-lg border border-white/10 dark:border-white/5 leading-relaxed">
                    <span className="mt-1 text-amber-300">⚠️</span>
                    <span>{warning}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}

      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="bg-slate-50 dark:bg-slate-800/50 text-slate-500 dark:text-slate-400 font-bold border-b border-slate-100 dark:border-slate-800">
                <th className="px-6 py-4">Employee</th>
                <th className="px-6 py-4">Gross Pay</th>
                <th className="px-6 py-4">Statutory (SSS/PH/PI)</th>
                <th className="px-6 py-4">W-Tax</th>
                <th className="px-6 py-4">Net Pay</th>
                <th className="px-6 py-4 text-right">Payslip</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50 dark:divide-slate-800">
              {calculations.map((calc) => (
                <tr key={calc.employeeId} className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                  <td className="px-6 py-4 font-bold text-slate-900 dark:text-slate-100">{calc.fullName}</td>
                  <td className="px-6 py-4 text-slate-700 dark:text-slate-300 font-medium">₱{calc.grossPay.toLocaleString()}</td>
                  <td className="px-6 py-4 text-slate-500 dark:text-slate-400">
                    <div className="flex flex-col">
                      <span className="font-semibold text-slate-700 dark:text-slate-300">₱{(calc.sssDeduction + calc.philhealthDeduction + calc.pagibigDeduction).toLocaleString()}</span>
                      <span className="text-[10px] uppercase font-bold tracking-tight">Total Contributions</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-rose-500 dark:text-rose-400 font-bold">₱{calc.withholdingTax.toLocaleString()}</td>
                  <td className="px-6 py-4">
                    <span className="text-emerald-600 dark:text-emerald-400 font-bold text-lg">₱{calc.netPay.toLocaleString()}</span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex items-center justify-end space-x-2">
                      <button className="p-2 text-slate-400 dark:text-slate-500 hover:text-blue-600 dark:hover:text-blue-400 transition-colors" title="View PDF"><FileText size={18} /></button>
                      <button className="p-2 text-slate-400 dark:text-slate-500 hover:text-blue-600 dark:hover:text-blue-400 transition-colors" title="Email Payslip"><Share2 size={18} /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default PayrollProcessor;
