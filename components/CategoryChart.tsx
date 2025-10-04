
import React from 'react';
import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { Report, ReportType } from '../types';

interface CategoryChartProps {
  reports: Report[];
}

const COLORS = {
  [ReportType.Fuga]: '#38bdf8', // sky-400
  [ReportType.Corte]: '#f43f5e', // rose-500
  [ReportType.Contaminacion]: '#f59e0b', // amber-500
  [ReportType.Desperdicio]: '#84cc16', // lime-500
  [ReportType.Otro]: '#64748b', // slate-500
};

export const CategoryChart: React.FC<CategoryChartProps> = ({ reports }) => {
  const data = Object.values(ReportType).map((type) => ({
    name: type,
    value: reports.filter((report) => report.type === type).length,
  })).filter(item => item.value > 0);

  if (reports.length === 0) {
    return (
        <div className="flex items-center justify-center h-full">
            <p className="text-slate-500">Aún no hay datos para mostrar el gráfico.</p>
        </div>
    )
  }

  return (
    <ResponsiveContainer width="100%" height={300}>
      <PieChart>
        <Pie
          data={data}
          cx="50%"
          cy="50%"
          labelLine={false}
          outerRadius={80}
          fill="#8884d8"
          dataKey="value"
          nameKey="name"
          label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
        >
          {data.map((entry) => (
            <Cell key={`cell-${entry.name}`} fill={COLORS[entry.name as ReportType]} />
          ))}
        </Pie>
        <Tooltip formatter={(value) => [`${value} reporte(s)`, 'Cantidad']} />
        <Legend />
      </PieChart>
    </ResponsiveContainer>
  );
};
