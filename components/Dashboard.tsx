
import React from 'react';
import { Employee, TimeRecord } from '../types';
import { TrendingUp, Users, Clock, CreditCard, ChevronRight } from 'lucide-react';

interface Props {
  employees: Employee[];
  timeRecords: TimeRecord[];
}

const Dashboard: React.FC<Props> = ({ employees, timeRecords }) => {
  const totalEmployees = employees.length;
  const totalLessons = timeRecords.reduce((acc, curr) => acc + curr.lessonsCompleted, 0);
  const totalHours = timeRecords.reduce((acc, curr) => acc + curr.hoursWorked, 0);

  const StatCard = ({ title, value, icon: Icon, color, trend }: any) => (
    <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm hover:shadow-md transition-all">
      <div className="flex items-center justify-between mb-4">
        <div className={`p-3 rounded-xl ${color} bg-opacity-10 text-slate-700 dark:text-slate-300`}>
          <Icon size={24} className={color.replace('bg-', 'text-')} />
        </div>
        {trend && (
          <span className="flex items-center text-emerald-500 text-xs font-bold bg-emerald-50 dark:bg-emerald-500/10 px-2 py-1 rounded-full">
            <TrendingUp size={12} className="mr-1" />
            {trend}
          </span>
        )}
      </div>
      <h3 className="text-slate-500 dark:text-slate-400 text-sm font-medium mb-1">{title}</h3>
      <p className="text-2xl font-bold text-slate-900 dark:text-slate-100">{value}</p>
    </div>
  );

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900 dark:text-slate-100 tracking-tight">Executive Dashboard</h2>
          <p className="text-slate-500 dark:text-slate-400">Welcome back. Here's what's happening today in your ESL center.</p>
        </div>
        <div className="flex space-x-3">
          <button className="px-4 py-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-sm font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors shadow-sm">
            Export Report
          </button>
          <button className="px-4 py-2 bg-blue-600 text-white rounded-xl text-sm font-semibold hover:bg-blue-700 transition-colors shadow-lg shadow-blue-100 dark:shadow-blue-900/20">
            Generate Payroll
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard title="Active Tutors" value={totalEmployees} icon={Users} color="bg-blue-600" trend="+2.5%" />
        <StatCard title="Total Lessons" value={totalLessons} icon={CreditCard} color="bg-indigo-600" trend="+12%" />
        <StatCard title="Teaching Hours" value={`${totalHours}h`} icon={Clock} color="bg-violet-600" />
        <StatCard title="Est. Disbursement" value="₱124,500" icon={TrendingUp} color="bg-emerald-600" trend="+4.1%" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Recent Activity */}
        <div className="lg:col-span-2 bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm overflow-hidden">
          <div className="p-6 border-b border-slate-50 dark:border-slate-800 flex items-center justify-between">
            <h3 className="font-bold text-slate-900 dark:text-slate-100">Recent Bookings Sync</h3>
            <button className="text-sm text-blue-600 dark:text-blue-400 font-medium hover:underline">View All</button>
          </div>
          <div className="divide-y divide-slate-50 dark:divide-slate-800">
            {timeRecords.slice(0, 5).map((record) => {
              const employee = employees.find(e => e.id === record.employeeId);
              return (
                <div key={record.id} className="p-4 flex items-center justify-between hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center font-bold text-slate-400 dark:text-slate-500">
                      {employee?.firstName[0]}
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">{employee?.firstName} {employee?.lastName}</p>
                      <p className="text-xs text-slate-500 dark:text-slate-400">{record.lessonsCompleted} lessons • {record.date}</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className={`px-2 py-1 rounded-full text-[10px] font-bold uppercase ${record.isSync ? 'bg-emerald-100 dark:bg-emerald-500/10 text-emerald-700 dark:text-emerald-400' : 'bg-amber-100 dark:bg-amber-500/10 text-amber-700 dark:text-amber-400'}`}>
                      {record.isSync ? 'Synced' : 'CSV Upload'}
                    </span>
                    <ChevronRight size={16} className="text-slate-300 dark:text-slate-700" />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* PH Payroll Compliance Checklist */}
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm p-6">
          <h3 className="font-bold text-slate-900 dark:text-slate-100 mb-6">Compliance Checklist</h3>
          <div className="space-y-4">
            {[
              { label: 'SSS Contribution Remittance', status: 'Pending', color: 'bg-amber-500' },
              { label: 'PhilHealth Monthly Report', status: 'Completed', color: 'bg-emerald-500' },
              { label: 'Pag-IBIG Contribution Filing', status: 'Pending', color: 'bg-amber-500' },
              { label: 'BIR Form 1601-C', status: 'In Review', color: 'bg-blue-500' },
              { label: '13th Month Pay Accrual', status: 'On Track', color: 'bg-emerald-500' },
            ].map((item, idx) => (
              <div key={idx} className="flex items-center justify-between">
                <p className="text-sm text-slate-600 dark:text-slate-400">{item.label}</p>
                <div className="flex items-center space-x-2">
                  <div className={`w-2 h-2 rounded-full ${item.color}`} />
                  <span className="text-xs font-semibold text-slate-900 dark:text-slate-300">{item.status}</span>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-8 p-4 bg-blue-50 dark:bg-blue-500/10 rounded-xl border border-blue-100 dark:border-blue-900/30">
            <h4 className="text-sm font-bold text-blue-900 dark:text-blue-300 mb-1">AI Recommendation</h4>
            <p className="text-xs text-blue-700 dark:text-blue-400 leading-relaxed">
              Based on your lesson volume, you should finalize the mid-month payroll by Wednesday to ensure 
              on-time crediting for tutors.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
