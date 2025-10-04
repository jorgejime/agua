
import React from 'react';
import { Report } from '../types';

interface CommunityRankingProps {
  reports: Report[];
}

export const CommunityRanking: React.FC<CommunityRankingProps> = ({ reports }) => {
  const communityCounts = reports.reduce((acc, report) => {
    acc[report.community] = (acc[report.community] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const sortedCommunities = Object.entries(communityCounts)
    .sort(([, a], [, b]) => b - a)
    .slice(0, 5); // Show top 5

  if (reports.length === 0) {
    return <p className="text-slate-500 text-center mt-4">No hay reportes para mostrar un ranking.</p>;
  }

  return (
    <div className="space-y-3">
      {sortedCommunities.map(([community, count], index) => (
        <div key={community} className="flex items-center justify-between">
          <div className="flex items-center">
            <span className="text-lg font-bold text-slate-600 mr-3">{index + 1}.</span>
            <span className="text-slate-800">{community}</span>
          </div>
          <span className="font-semibold text-sky-600 bg-sky-100 px-2 py-1 rounded-full text-sm">
            {count} {count === 1 ? 'reporte' : 'reportes'}
          </span>
        </div>
      ))}
    </div>
  );
};
