
import React, { useState, useCallback } from 'react';
import { LoanInputForm } from './components/LoanInputForm';
import { RepaymentSchedule } from './components/RepaymentSchedule';
import { Summary } from './components/Summary';
import { calculateAmortizationSchedule } from './utils/loanCalculator';
import { LoanInputs, ScheduleEntry, LoanSummary } from './types';

function App() {
  const [inputs, setInputs] = useState<LoanInputs>({
    amount: '300000',
    interestRate: '5',
    term: '30',
  });
  const [schedule, setSchedule] = useState<ScheduleEntry[] | null>(null);
  const [summary, setSummary] = useState<LoanSummary | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleInputChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setInputs(prev => ({ ...prev, [name]: value }));
  }, []);

  const handleCalculate = useCallback(() => {
    setError(null);
    setSchedule(null);
    setSummary(null);

    const amount = parseFloat(inputs.amount);
    const interestRate = parseFloat(inputs.interestRate);
    const term = parseInt(inputs.term, 10);

    if (isNaN(amount) || amount <= 0) {
        setError('Please enter a valid loan amount.');
        return;
    }
    if (isNaN(interestRate) || interestRate < 0) {
        setError('Please enter a valid interest rate.');
        return;
    }
    if (isNaN(term) || term <= 0) {
        setError('Please enter a valid loan term.');
        return;
    }

    const result = calculateAmortizationSchedule(inputs);
    if (result) {
      setSchedule(result.schedule);
      setSummary(result.summary);
    } else {
      setError('Could not calculate the schedule. Please check your inputs.');
    }
  }, [inputs]);

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center justify-center p-4">
       <div className="w-full max-w-4xl mx-auto flex flex-col items-center">
        <LoanInputForm 
          inputs={inputs}
          onInputChange={handleInputChange}
          onCalculate={handleCalculate}
          error={error}
        />
        
        {summary && <Summary summary={summary} />}
        
        {schedule && schedule.length > 0 && (
          <RepaymentSchedule schedule={schedule} />
        )}
      </div>
    </div>
  );
}

export default App;
