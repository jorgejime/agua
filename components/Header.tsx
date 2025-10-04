import React from 'react';

export const Header: React.FC = () => {
  return (
    <header className="text-center py-8 bg-white shadow-md">
      <img 
        src="https://usm.edu.co/assets/Publico/images/Logo.png" 
        alt="Logo de la Institución Universitaria de Santa Marta"
        className="h-20 mx-auto mb-4"
      />
      <h1 className="text-4xl font-bold text-sky-700">
        Observatorio Ciudadano del Agua
      </h1>
      <p className="text-lg text-slate-600 mt-2">
        Tu voz para una gestión del agua transparente y sostenible. Reporta, visualiza y actúa.
      </p>
    </header>
  );
};