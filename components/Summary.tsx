
import React from 'react';
import { LoanSummary } from '../types';

interface SummaryProps {
  summary: LoanSummary;
}

const SummaryCard: React.FC<{ title: string; value: string; isProminent?: boolean }> = ({ title, value, isProminent = false }) => {
    const cardClasses = isProminent 
        ? "bg-indigo-600 text-white" 
        : "bg-white text-gray-700";
    const titleClasses = isProminent ? "text-indigo-200" : "text-gray-500";
    const valueClasses = isProminent ? "text-white" : "text-indigo-600";
    
    return (
        <div className={`p-4 rounded-lg shadow-md flex-1 text-center ${cardClasses}`}>
            <h3 className={`text-sm font-medium uppercase ${titleClasses}`}>{title}</h3>
            <p className={`text-2xl font-bold mt-1 ${valueClasses}`}>{value}</p>
        </div>
    );
};

const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(value);
};

export const Summary: React.FC<SummaryProps> = ({ summary }) => {
  return (
    <div className="w-full bg-white p-6 rounded-xl shadow-lg mt-8">
        <h3 className="text-xl font-bold text-gray-800 mb-4 text-center">Loan Summary</h3>
        <div className="flex flex-col md:flex-row gap-4 justify-center">
            <SummaryCard title="Monthly Payment" value={formatCurrency(summary.monthlyPayment)} isProminent={true} />
            <SummaryCard title="Total Interest" value={formatCurrency(summary.totalInterest)} />
            <SummaryCard title="Total Payment" value={formatCurrency(summary.totalPayment)} />
        </div>
    </div>
  );
};
