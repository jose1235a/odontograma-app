import React from 'react';
import { Icon } from '../../../shared/components/Icon';

interface ExcelUploadDropzoneProps {
  uploadedFile: { name: string; size: string; rows: number } | null;
  onFileUpload: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onRemoveFile: () => void;
  isProcessing: boolean;
  progress: number;
}

export const ExcelUploadDropzone: React.FC<ExcelUploadDropzoneProps> = ({
  uploadedFile,
  onFileUpload,
  onRemoveFile,
  isProcessing,
  progress,
}) => {
  return (
    <div className="card excel-upload-card">
      <div className="card-head">
        <h3>
          <Icon name="upload" size="sm" />
          <span>Cargar Archivo Excel de Datos</span>
        </h3>
        <span className="sub">Formatos admitidos: .xlsx, .xls, .csv</span>
      </div>

      <label className="excel-dropzone" htmlFor="excel-file-input">
        <input
          id="excel-file-input"
          type="file"
          accept=".xlsx,.xls,.csv"
          style={{ display: 'none' }}
          onChange={onFileUpload}
        />
        <div className="dropzone-icon-box">
          <Icon name="upload" size="lg" />
        </div>
        <h4 className="dropzone-title">Arrastra tu archivo Excel aquí o haz clic para examinar</h4>
        <p className="dropzone-sub">
          El archivo será procesado en el búfer de migración con mapeo automático de columnas antes de la inserción en base de datos.
        </p>
        <span className="btn btn-secondary btn-sm dropzone-btn">
          <Icon name="folder" size="sm" />
          <span>Seleccionar Archivo Local</span>
        </span>
      </label>

      {uploadedFile && (
        <div className="file-preview-card">
          <div className="file-preview-info">
            <div className="file-preview-icon">
              <Icon name="file" size="md" />
            </div>
            <div>
              <b className="file-name">{uploadedFile.name}</b>
              <div className="file-meta">
                <span>Tamaño: {uploadedFile.size}</span>
                <span>•</span>
                <span className="text-ok font-bold">{uploadedFile.rows} filas detectadas</span>
                <span>•</span>
                <span className="text-ok">Encabezados válidos</span>
              </div>
            </div>
          </div>
          <button
            type="button"
            className="icon-btn danger-hover"
            onClick={onRemoveFile}
            title="Quitar archivo"
          >
            <Icon name="trash" size="sm" />
          </button>
        </div>
      )}

      {isProcessing && (
        <div className="import-progress-box">
          <div className="progress-info-row">
            <span>Migrando registros a tablas PostgreSQL...</span>
            <span className="font-mono font-bold">{progress}%</span>
          </div>
          <div className="progress-bar-track">
            <div className="progress-bar-fill" style={{ width: `${progress}%` }} />
          </div>
        </div>
      )}
    </div>
  );
};

