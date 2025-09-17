
export interface LoanInputs {
  amount: string;
  interestRate: string;
  term: string; // in years
}

export interface ScheduleEntry {
  month: number;
  beginningBalance: number;
  monthlyPayment: number;
  principal: number;
  interest: number;
  endingBalance: number;
}

export interface LoanSummary {
    monthlyPayment: number;
    totalInterest: number;
    totalPayment: number;
}
