import React, { useState } from 'react';
import { Header } from './components/Header';
import { ReportForm } from './components/ReportForm';
import { Dashboard } from './components/Dashboard';
import { Footer } from './components/Footer';
import { Report, ReportData, ReportStatus, ReportType } from './types';
import { classifyReport } from './services/geminiService';

const initialReports: Report[] = [
    {
      id: '1',
      community: 'Barrio San Pedro',
      description: 'Gran fuga de agua potable en la avenida principal, lleva varias horas.',
      type: ReportType.Fuga,
      status: ReportStatus.Pendiente,
      createdAt: new Date(Date.now() - 86400000 * 2), // 2 days ago
    },
    {
      id: '2',
      community: 'Colonia La Esperanza',
      description: 'No hemos tenido servicio de agua desde ayer por la mañana.',
      type: ReportType.Corte,
      status: ReportStatus.Pendiente,
      createdAt: new Date(Date.now() - 86400000), // 1 day ago
    },
    {
      id: '3',
      community: 'Barrio San Pedro',
      description: 'El agua sale con un color amarillento y tiene mal olor.',
      type: ReportType.Contaminacion,
      status: ReportStatus.Resuelto,
      createdAt: new Date(Date.now() - 86400000 * 3), // 3 days ago
    },
    {
      id: '4',
      community: 'Centro Histórico',
      description: 'Un sistema de riego municipal está encendido a mediodía, desperdiciando agua.',
      type: ReportType.Desperdicio,
      status: ReportStatus.Pendiente,
      createdAt: new Date(),
    },
     {
      id: '5',
      community: 'Barrio San Pedro',
      description: 'Fuga menor en la tubería cerca del parque central.',
      type: ReportType.Fuga,
      status: ReportStatus.Pendiente,
      createdAt: new Date(Date.now() - 3600000), // 1 hour ago
    }
];

const App: React.FC = () => {
  const [reports, setReports] = useState<Report[]>(initialReports);

  const handleAddReport = async (data: ReportData) => {
    const { type, summary } = await classifyReport(data.description, data.file);
    
    const newReport: Report = {
      id: new Date().toISOString(),
      community: data.community,
      description: summary, // Use AI-generated summary
      type: type,
      status: ReportStatus.Pendiente,
      createdAt: new Date(),
      fileInfo: data.file ? { name: data.file.name, type: data.file.type } : undefined,
    };
    
    setReports(prevReports => [newReport, ...prevReports]);
  };
  
  const handleUpdateReportStatus = (id: string, newStatus: ReportStatus) => {
    setReports(prevReports =>
      prevReports.map(report =>
        report.id === id ? { ...report, status: newStatus } : report
      )
    );
  };

  return (
    <div className="min-h-screen bg-slate-100 font-sans flex flex-col">
      <Header />
      <main className="flex-grow">
        <ReportForm onSubmit={handleAddReport} />
        <Dashboard reports={reports} onUpdateReportStatus={handleUpdateReportStatus} />
      </main>
      <Footer />
    </div>
  );
};

export default App;
