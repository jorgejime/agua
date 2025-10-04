
import React from 'react';
import { Report, ReportStatus } from '../types';
import { CategoryChart } from './CategoryChart';
import { CommunityRanking } from './CommunityRanking';
import { ReportTable } from './ReportTable';
import { Summary } from './Summary';

interface DashboardProps {
  reports: Report[];
  onUpdateReportStatus: (id: string, newStatus: ReportStatus) => void;
}

const DashboardCard: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
    <div className="bg-white p-6 rounded-lg shadow-lg">
        <h3 className="text-xl font-bold text-slate-800 mb-4">{title}</h3>
        {children}
    </div>
);

export const Dashboard: React.FC<DashboardProps> = ({ reports, onUpdateReportStatus }) => {
  return (
    <div className="p-4 md:p-8 space-y-8">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
            <DashboardCard title="Resumen Automático (IA)">
                <Summary reports={reports} />
            </DashboardCard>
        </div>
        <DashboardCard title="Incidencias por Categoría">
          <CategoryChart reports={reports} />
        </DashboardCard>
      </div>

       <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <DashboardCard title="Comunidades Más Afectadas">
          <CommunityRanking reports={reports} />
        </DashboardCard>
        <div className="lg:col-span-2 bg-white p-6 rounded-lg shadow-lg">
           <h3 className="text-xl font-bold text-slate-800 mb-4">Tabla de Trazabilidad de Reportes</h3>
           <ReportTable reports={reports} onStatusChange={onUpdateReportStatus} />
        </div>
       </div>
    </div>
  );
};
