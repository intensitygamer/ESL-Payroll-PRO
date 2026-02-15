
import React, { useState } from 'react';
import { Employee, TimeRecord } from '../types';
import { Upload, RefreshCw, CheckCircle, Database, FileText, Download } from 'lucide-react';

interface Props {
  employees: Employee[];
  timeRecords: TimeRecord[];
  setTimeRecords: React.Dispatch<React.SetStateAction<TimeRecord[]>>;
}

const DTRManager: React.FC<Props> = ({ employees, timeRecords, setTimeRecords }) => {
  const [isSyncing, setIsSyncing] = useState(false);
  const [dragActive, setDragActive] = useState(false);

  const simulateSync = () => {
    setIsSyncing(true);
    setTimeout(() => {
      const newRecords: TimeRecord[] = employees.map((emp, i) => ({
        id: `sync-${Date.now()}-${i}`,
        employeeId: emp.id,
        date: new Date().toISOString().split('T')[0],
        hoursWorked: Math.floor(Math.random() * 4) + 4,
        lessonsCompleted: Math.floor(Math.random() * 8) + 4,
        isSync: true
      }));
      setTimeRecords(prev => [...prev, ...newRecords]);
      setIsSyncing(false);
    }, 2000);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      alert(`File "${file.name}" uploaded successfully. Processing records...`);
      // In a real app, you'd parse CSV here
    }
  };

  const downloadCSVTemplate = () => {
    const headers = ['employeeId', 'date', 'hoursWorked', 'lessonsCompleted'];
    const sampleRows = employees.length > 0 
      ? employees.map(emp => `${emp.id},${new Date().toISOString().split('T')[0]},8,12`)
      : ['1,2024-03-01,8,12', '2,2024-03-01,4,6'];
    
    const csvContent = [headers.join(','), ...sampleRows].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', 'dtr_template_ph_esl.csv');
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-8 animate-in slide-in-from-right-4 duration-500">
      <div>
        <h2 className="text-2xl font-bold text-slate-900 dark:text-slate-100">Time Record Management</h2>
        <p className="text-slate-500 dark:text-slate-400">Sync with ESL booking platform or upload manual DTR CSV files.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Booking Sync Card */}
        <div className="bg-white dark:bg-slate-900 rounded-3xl p-8 border border-slate-100 dark:border-slate-800 shadow-sm flex flex-col items-center text-center space-y-6">
          <div className="w-20 h-20 bg-blue-50 dark:bg-blue-500/10 rounded-full flex items-center justify-center text-blue-600 dark:text-blue-400">
            <Database size={40} />
          </div>
          <div>
            <h3 className="text-xl font-bold text-slate-900 dark:text-slate-100">ESL Booking Platform Sync</h3>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-2 max-w-xs">
              Automatically pull lesson data, student cancellations, and completed teaching hours.
            </p>
          </div>
          <button 
            onClick={simulateSync}
            disabled={isSyncing}
            className={`w-full py-4 rounded-2xl flex items-center justify-center space-x-3 transition-all ${
              isSyncing ? 'bg-slate-100 dark:bg-slate-800 text-slate-400 dark:text-slate-600' : 'bg-slate-900 dark:bg-blue-600 text-white hover:bg-slate-800 dark:hover:bg-blue-700'
            }`}
          >
            {isSyncing ? <RefreshCw className="animate-spin" size={20} /> : <RefreshCw size={20} />}
            <span className="font-bold">Sync Bookings Now</span>
          </button>
          <div className="flex items-center space-x-2 text-emerald-600 dark:text-emerald-400 text-xs font-semibold">
            <CheckCircle size={14} />
            <span>Last synced: Today, 09:45 AM</span>
          </div>
        </div>

        {/* CSV Upload Card */}
        <div 
          onDragOver={(e) => { e.preventDefault(); setDragActive(true); }}
          onDragLeave={() => setDragActive(false)}
          onDrop={(e) => { e.preventDefault(); setDragActive(false); }}
          className={`bg-white dark:bg-slate-900 rounded-3xl p-8 border-2 border-dashed transition-all flex flex-col items-center text-center space-y-6 ${
            dragActive ? 'border-blue-500 bg-blue-50 dark:bg-blue-500/10' : 'border-slate-200 dark:border-slate-800 hover:border-blue-400 dark:hover:border-blue-500'
          }`}
        >
          <div className="w-20 h-20 bg-indigo-50 dark:bg-indigo-500/10 rounded-full flex items-center justify-center text-indigo-600 dark:text-indigo-400">
            <Upload size={40} />
          </div>
          <div>
            <h3 className="text-xl font-bold text-slate-900 dark:text-slate-100">Upload DTR CSV</h3>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-2 max-w-xs">
              Upload Daily Time Record files exported from biometric systems or manual logs.
            </p>
          </div>
          <div className="w-full space-y-3">
            <label className="w-full block">
              <input type="file" accept=".csv" className="hidden" onChange={handleFileUpload} />
              <div className="w-full py-4 rounded-2xl border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 font-bold hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors cursor-pointer flex items-center justify-center space-x-2">
                <FileText size={20} />
                <span>Select CSV File</span>
              </div>
            </label>
            <button 
              onClick={downloadCSVTemplate}
              className="flex items-center justify-center space-x-2 w-full text-xs font-bold text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300 transition-colors"
            >
              <Download size={14} />
              <span>Download CSV Template</span>
            </button>
          </div>
          <p className="text-xs text-slate-400 dark:text-slate-500">Supports: .CSV (Max 10MB)</p>
        </div>
      </div>

      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 overflow-hidden shadow-sm">
        <div className="p-6 border-b border-slate-50 dark:border-slate-800">
          <h3 className="font-bold text-slate-900 dark:text-slate-100">Recent Logs</h3>
        </div>
        <div className="max-h-[400px] overflow-y-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="bg-slate-50 dark:bg-slate-800/50 text-slate-500 dark:text-slate-400 font-bold uppercase text-[10px] tracking-widest border-b border-slate-100 dark:border-slate-800">
                <th className="px-6 py-4">Date</th>
                <th className="px-6 py-4">Tutor</th>
                <th className="px-6 py-4">Hours</th>
                <th className="px-6 py-4">Lessons</th>
                <th className="px-6 py-4">Source</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50 dark:divide-slate-800">
              {timeRecords.slice().reverse().map(record => {
                const emp = employees.find(e => e.id === record.employeeId);
                return (
                  <tr key={record.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/30">
                    <td className="px-6 py-4 font-medium text-slate-900 dark:text-slate-100">{record.date}</td>
                    <td className="px-6 py-4 text-slate-600 dark:text-slate-400">{emp?.firstName} {emp?.lastName}</td>
                    <td className="px-6 py-4 text-slate-600 dark:text-slate-400 font-medium">{record.hoursWorked}h</td>
                    <td className="px-6 py-4 text-slate-600 dark:text-slate-300 font-bold text-blue-600 dark:text-blue-400">{record.lessonsCompleted}</td>
                    <td className="px-6 py-4">
                      <span className={`px-2 py-1 rounded-full text-[10px] font-bold uppercase ${record.isSync ? 'bg-emerald-100 dark:bg-emerald-500/10 text-emerald-700 dark:text-emerald-400' : 'bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400'}`}>
                        {record.isSync ? 'Synced' : 'Upload'}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default DTRManager;
