
import { LoanInputs, ScheduleEntry, LoanSummary } from '../types';

export const calculateAmortizationSchedule = (
  inputs: LoanInputs
): { schedule: ScheduleEntry[]; summary: LoanSummary } | null => {
  const principal = parseFloat(inputs.amount);
  const annualInterestRate = parseFloat(inputs.interestRate);
  const years = parseInt(inputs.term, 10);

  if (isNaN(principal) || principal <= 0 || isNaN(annualInterestRate) || annualInterestRate < 0 || isNaN(years) || years <= 0) {
    return null;
  }

  const monthlyInterestRate = annualInterestRate / 12 / 100;
  const numberOfPayments = years * 12;

  if (monthlyInterestRate === 0) {
     const monthlyPayment = principal / numberOfPayments;
     const schedule: ScheduleEntry[] = [];
     let beginningBalance = principal;
     for (let i = 1; i <= numberOfPayments; i++) {
        const principalPaid = monthlyPayment;
        const endingBalance = beginningBalance - principalPaid;
        schedule.push({
            month: i,
            beginningBalance: beginningBalance,
            monthlyPayment: monthlyPayment,
            principal: principalPaid,
            interest: 0,
            endingBalance: endingBalance < 0.01 ? 0 : endingBalance, // handle floating point issues
        });
        beginningBalance = endingBalance;
     }
      return {
        schedule,
        summary: {
            monthlyPayment,
            totalInterest: 0,
            totalPayment: principal,
        },
      };
  }

  const monthlyPayment =
    (principal * monthlyInterestRate * Math.pow(1 + monthlyInterestRate, numberOfPayments)) /
    (Math.pow(1 + monthlyInterestRate, numberOfPayments) - 1);
  
  if (isNaN(monthlyPayment) || !isFinite(monthlyPayment)){
      return null;
  }

  const schedule: ScheduleEntry[] = [];
  let beginningBalance = principal;
  let totalInterest = 0;

  for (let i = 1; i <= numberOfPayments; i++) {
    const interestPaid = beginningBalance * monthlyInterestRate;
    const principalPaid = monthlyPayment - interestPaid;
    const endingBalance = beginningBalance - principalPaid;
    totalInterest += interestPaid;

    schedule.push({
      month: i,
      beginningBalance: beginningBalance,
      monthlyPayment: monthlyPayment,
      principal: principalPaid,
      interest: interestPaid,
      endingBalance: endingBalance < 0.01 ? 0 : endingBalance, // handle floating point issues
    });

    beginningBalance = endingBalance;
  }

  const summary: LoanSummary = {
    monthlyPayment,
    totalInterest,
    totalPayment: principal + totalInterest,
  };

  return { schedule, summary };
};
