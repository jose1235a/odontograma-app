import React, { useState } from 'react';
import './ExcelImportModule.css';
import {
  ExcelImportModuleProps,
  EntityType,
  DEFAULT_MAPPINGS,
  HISTORIAL_IMPORTACIONES,
} from './types/excel.types';
import { ExcelHero } from './components/ExcelHero';
import { ExcelEntitySelector } from './components/ExcelEntitySelector';
import { ExcelUploadDropzone } from './components/ExcelUploadDropzone';
import { ExcelIntegrityRules } from './components/ExcelIntegrityRules';
import { ExcelMappingPreview } from './components/ExcelMappingPreview';
import { ExcelHistoryTable } from './components/ExcelHistoryTable';

export const ExcelImportModule: React.FC<ExcelImportModuleProps> = ({ onShowToast }) => {
  const [selectedEntity, setSelectedEntity] = useState<EntityType>('pacientes');
  const [uploadedFile, setUploadedFile] = useState<{ name: string; size: string; rows: number } | null>({
    name: 'pacientes_migracion_clinica_2026.xlsx',
    size: '1.42 MB',
    rows: 450,
  });
  const [isProcessing, setIsProcessing] = useState(false);
  const [progress, setProgress] = useState(0);

  // Opciones de configuración de importación
  const [validateDni, setValidateDni] = useState(true);
  const [overwriteDuplicates, setOverwriteDuplicates] = useState(false);
  const [sanitizePhones, setSanitizePhones] = useState(true);
  const [atomicTransaction, setAtomicTransaction] = useState(true);

  const handleSimulateImport = () => {
    setIsProcessing(true);
    setProgress(15);

    const t1 = setTimeout(() => setProgress(45), 400);
    const t2 = setTimeout(() => setProgress(80), 800);
    const t3 = setTimeout(() => {
      setProgress(100);
      setIsProcessing(false);
      if (onShowToast) {
        onShowToast(
          `Simulación de portado completada: ${uploadedFile?.rows || 450} registros listos para insertar en la BD cuando el backend esté activo.`,
          'ok'
        );
      }
    }, 1200);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  };

  const handleDownloadTemplate = () => {
    if (onShowToast) {
      onShowToast(`Plantilla oficial en formato XLSX generada para '${selectedEntity}'. Descarga simulada lista.`, 'ok');
    }
  };

  const handleFileUploadSimulated = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setUploadedFile({
        name: file.name,
        size: `${(file.size / (1024 * 1024)).toFixed(2)} MB`,
        rows: Math.floor(Math.random() * 300) + 120,
      });
      if (onShowToast) {
        onShowToast(`Archivo '${file.name}' cargado con éxito en la memoria del módulo de portado.`, 'ok');
      }
    }
  };

  return (
    <section className="excel-import-module">
      {/* Hero Corporativo */}
      <ExcelHero
        onDownloadTemplate={handleDownloadTemplate}
        onSimulateImport={handleSimulateImport}
        isProcessing={isProcessing}
        canImport={Boolean(uploadedFile)}
        progress={progress}
      />

      {/* Selector de Entidad Destino */}
      <ExcelEntitySelector
        selectedEntity={selectedEntity}
        onSelectEntity={setSelectedEntity}
      />

      {/* Grid Principal: Dropzone de Carga + Parámetros de Ingesta */}
      <div className="excel-main-grid">
        <ExcelUploadDropzone
          uploadedFile={uploadedFile}
          onFileUpload={handleFileUploadSimulated}
          onRemoveFile={() => setUploadedFile(null)}
          isProcessing={isProcessing}
          progress={progress}
        />

        <ExcelIntegrityRules
          validateDni={validateDni}
          setValidateDni={setValidateDni}
          overwriteDuplicates={overwriteDuplicates}
          setOverwriteDuplicates={setOverwriteDuplicates}
          sanitizePhones={sanitizePhones}
          setSanitizePhones={setSanitizePhones}
          atomicTransaction={atomicTransaction}
          setAtomicTransaction={setAtomicTransaction}
        />
      </div>

      {/* Previsualización del Mapeo de Columnas */}
      <ExcelMappingPreview mappings={DEFAULT_MAPPINGS[selectedEntity]} />

      {/* Historial de Importaciones Previas */}
      <ExcelHistoryTable historial={HISTORIAL_IMPORTACIONES} />
    </section>
  );
};
