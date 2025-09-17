import React from 'react';
import { LoanInputs } from '../types';

interface LoanInputFormProps {
  inputs: LoanInputs;
  onInputChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onCalculate: () => void;
  error: string | null;
}

const InputField: React.FC<{
  id: keyof LoanInputs;
  label: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  placeholder: string;
  // Fix: Replaced JSX.Element with React.ReactElement to resolve "Cannot find namespace 'JSX'" error.
  icon: React.ReactElement;
}> = ({ id, label, value, onChange, placeholder, icon }) => (
  <div>
    <label htmlFor={id} className="block text-sm font-medium text-gray-700 mb-1">
      {label}
    </label>
    <div className="relative rounded-md shadow-sm">
      <div className="pointer-events-none absolute inset-y-0 left-0 pl-3 flex items-center">
        {icon}
      </div>
      <input
        type="number"
        name={id}
        id={id}
        value={value}
        onChange={onChange}
        className="block w-full rounded-md border-gray-300 pl-10 focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm h-10"
        placeholder={placeholder}
      />
    </div>
  </div>
);


export const LoanInputForm: React.FC<LoanInputFormProps> = ({ inputs, onInputChange, onCalculate, error }) => {
  return (
    <div className="bg-white p-8 rounded-xl shadow-lg w-full max-w-md">
      <h2 className="text-2xl font-bold text-center text-gray-800 mb-6">Loan Calculator</h2>
      <div className="space-y-4">
        <InputField
          id="amount"
          label="Loan Amount ($)"
          value={inputs.amount}
          onChange={onInputChange}
          placeholder="e.g., 100000"
          icon={<span className="text-gray-400">$</span>}
        />
        <InputField
          id="interestRate"
          label="Annual Interest Rate (%)"
          value={inputs.interestRate}
          onChange={onInputChange}
          placeholder="e.g., 5.5"
          icon={<span className="text-gray-400">%</span>}
        />
        <InputField
                  id="term"
          label="Loan Term (Years)"
          value={inputs.term}
          onChange={onInputChange}
          placeholder="e.g., 30"
          icon={
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
          }
        />
      </div>
       {error && <p className="mt-4 text-sm text-red-600 text-center">{error}</p>}
      <div className="mt-6">
        <button
          onClick={onCalculate}
          className="w-full flex justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-colors duration-300"
        >
          Calculate
        </button>
      </div>
    </div>
  );
};