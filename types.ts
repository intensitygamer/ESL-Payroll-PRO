
export enum EmploymentStatus {
  FULL_TIME = 'Full-Time',
  PART_TIME = 'Part-Time',
  CONTRACTOR = 'Contractor'
}

export interface Employee {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  status: EmploymentStatus;
  hourlyRate: number;
  lessonRate: number; // ESL specific: Pay per 25/50 min lesson
  tin: string;
  sssNumber: string;
  philhealthNumber: string;
  pagibigNumber: string;
}

export interface TimeRecord {
  id: string;
  employeeId: string;
  date: string;
  hoursWorked: number;
  lessonsCompleted: number;
  isSync: boolean; // True if synced from bookings, false if CSV
}

export interface PayrollPeriod {
  startDate: string;
  endDate: string;
}

export interface PayrollCalculation {
  employeeId: string;
  fullName: string;
  grossPay: number;
  sssDeduction: number;
  philhealthDeduction: number;
  pagibigDeduction: number;
  withholdingTax: number;
  netPay: number;
  totalDeductions: number;
}
