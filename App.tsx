
import React, { useState, useEffect } from 'react';
import { 
  Users, 
  Calendar, 
  Wallet, 
  LayoutDashboard, 
  Upload, 
  Settings, 
  HelpCircle,
  Menu,
  X,
  Plus,
  ArrowUpRight,
  TrendingUp,
  AlertCircle,
  Sun,
  Moon
} from 'lucide-react';
import { Employee, EmploymentStatus, TimeRecord } from './types';
import Dashboard from './components/Dashboard';
import EmployeeList from './components/EmployeeList';
import PayrollProcessor from './components/PayrollProcessor';
import DTRManager from './components/DTRManager';
import AIAssistant from './components/AIAssistant';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [timeRecords, setTimeRecords] = useState<TimeRecord[]>([]);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  
  // Initialize theme from localStorage or system preference
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    const saved = localStorage.getItem('theme');
    if (saved === 'light' || saved === 'dark') return saved;
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  });

  // Sync theme with document element class list
  useEffect(() => {
    const root = window.document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => (prev === 'light' ? 'dark' : 'light'));
  };

  // Load initial mock data
  useEffect(() => {
    const mockEmployees: Employee[] = [
      {
        id: '1',
        firstName: 'Maria',
        lastName: 'Santos',
        email: 'maria.santos@eslpro.ph',
        status: EmploymentStatus.FULL_TIME,
        hourlyRate: 250,
        lessonRate: 150,
        tin: '123-456-789-000',
        sssNumber: '33-1234567-8',
        philhealthNumber: '12-345678901-2',
        pagibigNumber: '1212-3434-5656'
      },
      {
        id: '2',
        firstName: 'Juan',
        lastName: 'Dela Cruz',
        email: 'juan.dc@eslpro.ph',
        status: EmploymentStatus.PART_TIME,
        hourlyRate: 200,
        lessonRate: 120,
        tin: '987-654-321-000',
        sssNumber: '34-8765432-1',
        philhealthNumber: '13-987654321-0',
        pagibigNumber: '9898-7676-5454'
      }
    ];
    setEmployees(mockEmployees);

    const mockRecords: TimeRecord[] = [
      { id: '101', employeeId: '1', date: '2024-03-01', hoursWorked: 8, lessonsCompleted: 12, isSync: true },
      { id: '102', employeeId: '1', date: '2024-03-02', hoursWorked: 8, lessonsCompleted: 10, isSync: true },
      { id: '103', employeeId: '2', date: '2024-03-01', hoursWorked: 4, lessonsCompleted: 6, isSync: false },
    ];
    setTimeRecords(mockRecords);
  }, []);

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard employees={employees} timeRecords={timeRecords} />;
      case 'employees':
        return <EmployeeList employees={employees} setEmployees={setEmployees} />;
      case 'payroll':
        return <PayrollProcessor employees={employees} timeRecords={timeRecords} />;
      case 'dtr':
        return <DTRManager employees={employees} timeRecords={timeRecords} setTimeRecords={setTimeRecords} />;
      case 'ai':
        return <AIAssistant employees={employees} timeRecords={timeRecords} />;
      default:
        return <Dashboard employees={employees} timeRecords={timeRecords} />;
    }
  };

  const NavItem = ({ id, icon: Icon, label }: { id: string, icon: any, label: string }) => (
    <button
      onClick={() => setActiveTab(id)}
      className={`flex items-center space-x-3 w-full px-4 py-3 rounded-xl transition-all duration-200 ${
        activeTab === id 
          ? 'bg-blue-600 text-white shadow-lg shadow-blue-200 dark:shadow-blue-900/20' 
          : 'text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-slate-100'
      } ${!isSidebarOpen ? 'justify-center space-x-0' : ''}`}
      title={!isSidebarOpen ? label : ''}
    >
      <Icon size={20} className="flex-shrink-0" />
      {isSidebarOpen && (
        <span className="font-medium whitespace-nowrap overflow-hidden transition-all duration-300">
          {label}
        </span>
      )}
    </button>
  );

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex overflow-hidden transition-colors duration-300 text-slate-900 dark:text-slate-100">
      {/* Sidebar */}
      <aside 
        className={`${
          isSidebarOpen ? 'w-64' : 'w-20'
        } fixed inset-y-0 left-0 z-50 bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 transition-all duration-300 hidden md:flex flex-col`}
      >
        <div className={`p-6 flex items-center ${isSidebarOpen ? 'justify-between' : 'justify-center'}`}>
          {isSidebarOpen ? (
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold flex-shrink-0">P</div>
              <h1 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-indigo-600 whitespace-nowrap overflow-hidden">
                PH-ESL Payroll
              </h1>
            </div>
          ) : (
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold">P</div>
          )}
        </div>

        <nav className="flex-1 px-4 space-y-2 mt-4">
          <NavItem id="dashboard" icon={LayoutDashboard} label="Dashboard" />
          <NavItem id="employees" icon={Users} label="Tutors & Staff" />
          <NavItem id="dtr" icon={Calendar} label="DTR & Bookings" />
          <NavItem id="payroll" icon={Wallet} label="Payroll Engine" />
          <NavItem id="ai" icon={HelpCircle} label="AI Advisor" />
        </nav>

        <div className="p-4 border-t border-slate-100 dark:border-slate-800">
          <NavItem id="settings" icon={Settings} label="Settings" />
        </div>
      </aside>

      {/* Main Content */}
      <main className={`flex-1 transition-all duration-300 ${isSidebarOpen ? 'md:ml-64' : 'md:ml-20'}`}>
        <header className="h-16 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between px-4 md:px-8 sticky top-0 z-40 transition-colors">
          <div className="flex items-center space-x-4">
            <button 
              onClick={() => setIsSidebarOpen(!isSidebarOpen)}
              className="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500 dark:text-slate-400"
            >
              <Menu size={20} />
            </button>
            <h2 className="hidden sm:block text-slate-400 dark:text-slate-500 text-sm font-medium">ESL Academy Payroll</h2>
          </div>

          <div className="flex items-center space-x-4">
            <button 
              onClick={toggleTheme}
              className="p-2 rounded-xl bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
              title={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
            >
              {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
            </button>
            
            <div className="h-8 w-px bg-slate-200 dark:bg-slate-800 mx-1"></div>

            <div className="hidden md:block text-right">
              <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">Admin User</p>
              <p className="text-xs text-slate-500 dark:text-slate-400">Super Admin</p>
            </div>
            <div className="w-10 h-10 rounded-full bg-slate-200 dark:bg-slate-800 border-2 border-white dark:border-slate-700 shadow-sm overflow-hidden">
              <img src="https://picsum.photos/seed/admin/40/40" alt="Avatar" />
            </div>
          </div>
        </header>

        <div className="p-4 md:p-8 max-w-7xl mx-auto">
          {renderContent()}
        </div>
      </main>
    </div>
  );
};

export default App;
