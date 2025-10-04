
import React, { useState } from 'react';
import { ReportData } from '../types';

interface ReportFormProps {
  onSubmit: (data: ReportData) => Promise<void>;
}

export const ReportForm: React.FC<ReportFormProps> = ({ onSubmit }) => {
  const [community, setCommunity] = useState('');
  const [description, setDescription] = useState('');
  const [file, setFile] = useState<File | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!community.trim() || !description.trim()) {
      setError('La comunidad y la descripción son campos obligatorios.');
      return;
    }
    
    setError('');
    setIsLoading(true);
    
    await onSubmit({
      community,
      description,
      file: file ?? undefined,
    });
    
    setIsLoading(false);
    setCommunity('');
    setDescription('');
    setFile(null);
    // Reset file input
    const fileInput = document.getElementById('file-upload') as HTMLInputElement;
    if (fileInput) fileInput.value = '';
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-lg w-full max-w-4xl mx-auto my-8">
      <h2 className="text-2xl font-bold text-slate-800 mb-4">Crear un Nuevo Reporte</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="community" className="block text-sm font-medium text-slate-700">
            Comunidad / Barrio
          </label>
          <input
            type="text"
            id="community"
            value={community}
            onChange={(e) => setCommunity(e.target.value)}
            className="mt-1 block w-full px-3 py-2 bg-white border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-sky-500 focus:border-sky-500"
            placeholder="Ej: Barrio San Pedro"
            disabled={isLoading}
          />
        </div>
        <div>
          <label htmlFor="description" className="block text-sm font-medium text-slate-700">
            Descripción del Problema
          </label>
          <textarea
            id="description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows={4}
            className="mt-1 block w-full px-3 py-2 bg-white border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-sky-500 focus:border-sky-500"
            placeholder="Ej: Hay una gran fuga de agua en la esquina de la calle principal."
            disabled={isLoading}
          />
        </div>
        <div>
          <label htmlFor="file-upload" className="block text-sm font-medium text-slate-700">
            Adjuntar Foto o Audio (Opcional)
          </label>
          <input
            id="file-upload"
            type="file"
            onChange={handleFileChange}
            accept="image/*,audio/*"
            className="mt-1 block w-full text-sm text-slate-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-sky-50 file:text-sky-700 hover:file:bg-sky-100"
            disabled={isLoading}
          />
          {file && <p className="text-sm text-slate-600 mt-2">Archivo seleccionado: {file.name}</p>}
        </div>
        {error && <p className="text-sm text-red-600">{error}</p>}
        <button
          type="submit"
          disabled={isLoading}
          className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-sky-600 hover:bg-sky-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-sky-500 disabled:bg-slate-400 disabled:cursor-not-allowed"
        >
          {isLoading ? 'Enviando y Clasificando con IA...' : 'Enviar Reporte'}
        </button>
      </form>
    </div>
  );
};
