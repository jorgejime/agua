
import React, { useState, useEffect } from 'react';
import { Report } from '../types';
import { generateWeeklySummary } from '../services/geminiService';

interface SummaryProps {
  reports: Report[];
}

export const Summary: React.FC<SummaryProps> = ({ reports }) => {
  const [summary, setSummary] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const fetchSummary = async () => {
      if (reports.length > 0) {
        setIsLoading(true);
        const newSummary = await generateWeeklySummary(reports);
        setSummary(newSummary);
        setIsLoading(false);
      } else {
        setSummary("No hay suficientes datos para generar un resumen.")
      }
    };
    
    fetchSummary();
  }, [reports]);

  return (
    <div className="bg-sky-50 border-l-4 border-sky-500 p-4 rounded-r-lg">
      <p className="text-slate-700 italic">
        {isLoading ? "Generando resumen con IA..." : summary}
      </p>
    </div>
  );
};
