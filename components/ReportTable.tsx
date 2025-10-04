
import React from 'react';
import { Report, ReportStatus, ReportType } from '../types';
import { ReportTypeIcon } from './icons/ReportTypeIcon';

interface ReportTableProps {
  reports: Report[];
  onStatusChange: (id: string, newStatus: ReportStatus) => void;
}

export const ReportTable: React.FC<ReportTableProps> = ({ reports, onStatusChange }) => {
  if (reports.length === 0) {
    return <p className="text-slate-500 text-center py-8">Aún no se han creado reportes.</p>;
  }

  const sortedReports = [...reports].sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());

  return (
    <div className="overflow-x-auto">
      <table className="min-w-full bg-white divide-y divide-slate-200">
        <thead className="bg-slate-50">
          <tr>
            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Tipo</th>
            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Reporte</th>
            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Comunidad</th>
            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Fecha</th>
            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Estado</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-200">
          {sortedReports.map((report) => (
            <tr key={report.id}>
              <td className="px-6 py-4 whitespace-nowrap">
                <div className="flex items-center">
                  <ReportTypeIcon type={report.type} className="w-5 h-5 mr-2 text-slate-600"/>
                  <span className="text-sm font-medium text-slate-900">{report.type}</span>
                </div>
              </td>
              <td className="px-6 py-4 whitespace-pre-wrap text-sm text-slate-700 max-w-sm">{report.description}</td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-700">{report.community}</td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500">{report.createdAt.toLocaleDateString()}</td>
              <td className="px-6 py-4 whitespace-nowrap">
                <select
                  value={report.status}
                  onChange={(e) => onStatusChange(report.id, e.target.value as ReportStatus)}
                  className={`text-sm rounded-full px-3 py-1 border-2 font-semibold ${
                    report.status === ReportStatus.Pendiente
                      ? 'bg-amber-100 text-amber-800 border-amber-200'
                      : 'bg-emerald-100 text-emerald-800 border-emerald-200'
                  }`}
                >
                  <option value={ReportStatus.Pendiente}>{ReportStatus.Pendiente}</option>
                  <option value={ReportStatus.Resuelto}>{ReportStatus.Resuelto}</option>
                </select>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};
