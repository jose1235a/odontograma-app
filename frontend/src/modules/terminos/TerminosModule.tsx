import React, { useState } from 'react';
import './TerminosModule.css';
import { TerminosModuleProps, SECCIONES_LEGALES } from './types/terminos.types';
import { TerminosHero } from './components/TerminosHero';
import { TerminosSidebar } from './components/TerminosSidebar';
import { TerminosDetail } from './components/TerminosDetail';

export const TerminosModule: React.FC<TerminosModuleProps> = ({ onShowToast }) => {
  const [seccionActiva, setSeccionActiva] = useState<number>(1);

  const seccion = SECCIONES_LEGALES.find((s) => s.id === seccionActiva) || SECCIONES_LEGALES[0];

  const handleDescargarPDF = () => {
    onShowToast?.('Generando documento oficial de Términos y Condiciones en PDF...');
    window.print();
  };

  return (
    <section className="terminos-module">
      {/* 1. Cabecera Corporativa */}
      <TerminosHero onDescargarPDF={handleDescargarPDF} />

      {/* 2. Cuerpo en Dos Columnas */}
      <div className="terminos-layout-grid">
        <TerminosSidebar
          secciones={SECCIONES_LEGALES}
          seccionActiva={seccionActiva}
          onSelectSeccion={setSeccionActiva}
        />

        <TerminosDetail
          seccion={seccion}
          onDescargarPDF={handleDescargarPDF}
        />
      </div>
    </section>
  );
};
