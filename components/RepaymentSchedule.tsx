
import React from 'react';
import { ScheduleEntry } from '../types';

interface RepaymentScheduleProps {
  schedule: ScheduleEntry[];
}

const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(value);
};

export const RepaymentSchedule: React.FC<RepaymentScheduleProps> = ({ schedule }) => {
  return (
    <div className="w-full bg-white p-6 rounded-xl shadow-lg mt-8">
      <h3 className="text-xl font-bold text-gray-800 mb-4 text-center">Repayment Schedule</h3>
      <div className="overflow-x-auto max-h-[600px] relative">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50 sticky top-0">
            <tr>
              {['Month', 'Beginning Balance', 'Payment', 'Principal', 'Interest', 'Ending Balance'].map(header => (
                 <th key={header} scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    {header}
                 </th>
              ))}
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {schedule.map((entry) => (
              <tr key={entry.month} className="hover:bg-gray-50">
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{entry.month}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{formatCurrency(entry.beginningBalance)}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{formatCurrency(entry.monthlyPayment)}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-green-600">{formatCurrency(entry.principal)}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-red-600">{formatCurrency(entry.interest)}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{formatCurrency(entry.endingBalance)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
