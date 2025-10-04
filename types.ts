
export enum ReportType {
  Fuga = 'Fuga',
  Corte = 'Corte',
  Contaminacion = 'Contaminación',
  Desperdicio = 'Desperdicio',
  Otro = 'Otro',
}

export enum ReportStatus {
  Pendiente = 'Pendiente',
  Resuelto = 'Resuelto',
}

export interface Report {
  id: string;
  community: string;
  description: string;
  type: ReportType;
  status: ReportStatus;
  createdAt: Date;
  fileInfo?: {
    name: string;
    type: string;
  };
}

export interface ReportData {
  community: string;
  description: string;
  file?: File;
}

export interface ClassifiedReport {
    type: ReportType;
    summary: string;
}
