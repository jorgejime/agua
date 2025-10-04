
import React from 'react';
import { ReportType } from '../../types';

interface ReportTypeIconProps {
  type: ReportType;
  className?: string;
}

const LeakIcon = ({ className = 'w-6 h-6' }: { className?: string }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16s-1.5-2.25-1.5-4C6.5 9.25 9.75 6 12 6s5.5 3.25 5.5 6c0 1.75-1.5 4-1.5 4M12 18v2m-3-10a3 3 0 013-3" />
  </svg>
);

const OutageIcon = ({ className = 'w-6 h-6' }: { className?: string }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18.364 5.636a9 9 0 010 12.728m-12.728 0a9 9 0 010-12.728m12.728 0L5.636 18.364" />
  </svg>
);

const ContaminationIcon = ({ className = 'w-6 h-6' }: { className?: string }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
  </svg>
);

const WasteIcon = ({ className = 'w-6 h-6' }: { className?: string }) => (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4-1.79-4-4-4zm0 0V4m0 16v-4m8-8h4M4 12H0m16-4.7L19.3 4M4.7 19.3L2 22m14.6-17.3L22 2m-17.3 14.6L4.7 4.7" />
    </svg>
);

const OtherIcon = ({ className = 'w-6 h-6' }: { className?: string }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.79 4 4 0 .899-.296 1.748-.785 2.457a4.998 4.998 0 00-4.996 4.996V19" />
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19h.01" />
  </svg>
);


export const ReportTypeIcon: React.FC<ReportTypeIconProps> = ({ type, className }) => {
  switch (type) {
    case ReportType.Fuga:
      return <LeakIcon className={className} />;
    case ReportType.Corte:
      return <OutageIcon className={className} />;
    case ReportType.Contaminacion:
      return <ContaminationIcon className={className} />;
    case ReportType.Desperdicio:
        return <WasteIcon className={className}/>
    case ReportType.Otro:
      return <OtherIcon className={className} />;
    default:
      return <OtherIcon className={className} />;
  }
};
