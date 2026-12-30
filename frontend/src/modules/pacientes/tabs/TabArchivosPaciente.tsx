import React from 'react';
import { Icon } from '../../../shared/components/Icon';
import { ArchivoExpediente } from '../types/fichaPaciente.types';

export interface TabArchivosPacienteProps {
  filteredArchivos: ArchivoExpediente[];
  archivos: ArchivoExpediente[];
  categoriaFilter: string;
  setCategoriaFilter: (cat: string) => void;
  fileInputRef: React.RefObject<HTMLInputElement | null>;
  onFileUpload: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onDeleteArchivo: (id: string, nombre: string) => void;
  onShowToast?: (msg: string, type?: 'ok' | 'warn' | 'err' | 'info') => void;
}

export const TabArchivosPaciente: React.FC<TabArchivosPacienteProps> = ({
  filteredArchivos,
  archivos,
  categoriaFilter,
  setCategoriaFilter,
  fileInputRef,
  onFileUpload,
  onDeleteArchivo,
  onShowToast,
}) => {
  return (
    <div className="card pf-content-card">
      {/* Cabecera y Selector de Carga */}
      <div className="pf-section-intro">
        <div>
          <h4>Repositorio de Archivos y Documentación Clínica</h4>
          <p>Carga y consulta de radiografías, fotografías intraorales, consentimientos informados y estudios diagnósticos.</p>
        </div>

        <div>
          <input
            type="file"
            ref={fileInputRef}
            style={{ display: 'none' }}
            onChange={onFileUpload}
            accept="image/*,application/pdf,.doc,.docx"
          />
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => fileInputRef.current?.click()}
          >
            <Icon name="upload" size="sm" />
            <span>Subir Archivo o Imagen</span>
          </button>
        </div>
      </div>

      {/* Área Drag & Drop Estilizada */}
      <div
        onClick={() => fileInputRef.current?.click()}
        style={{
          marginTop: '16px',
          border: '2px dashed var(--border)',
          borderRadius: '12px',
          padding: '24px 20px',
          textAlign: 'center',
          background: 'var(--surface-2)',
          cursor: 'pointer',
          transition: 'all 0.15s ease',
        }}
      >
        <div style={{ display: 'inline-flex', padding: '10px', borderRadius: '50%', background: 'rgba(37, 99, 235, 0.1)', color: 'var(--primary)', marginBottom: '8px' }}>
          <Icon name="upload" size="lg" />
        </div>
        <div style={{ fontSize: '13.5px', fontWeight: 700, color: 'var(--text)' }}>
          Haz clic o arrastra fotos, radiografías o documentos PDF aquí
        </div>
        <div style={{ fontSize: '11.5px', color: 'var(--text-muted)', marginTop: '4px' }}>
          Formatos aceptados: JPG, PNG, PDF, DICOM, DOCX (Máximo 50 MB por archivo)
        </div>
      </div>

      {/* Filtros por Categoría */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginTop: '18px', flexWrap: 'wrap' }}>
        <span style={{ fontSize: '12px', fontWeight: 600, color: 'var(--text-muted)' }}>Filtrar:</span>
        {[
          { id: 'all', label: 'Todos los Archivos', count: archivos.length },
          { id: 'Radiografía', label: 'Radiografías', count: archivos.filter((a) => a.categoria === 'Radiografía').length },
          { id: 'Fotografía Clínica', label: 'Fotos Clínicas', count: archivos.filter((a) => a.categoria === 'Fotografía Clínica').length },
          { id: 'Consentimiento & Legal', label: 'Consentimientos', count: archivos.filter((a) => a.categoria === 'Consentimiento & Legal').length },
          { id: 'Laboratorio Dental', label: 'Laboratorio', count: archivos.filter((a) => a.categoria === 'Laboratorio Dental').length },
        ].map((f) => (
          <button
            key={f.id}
            type="button"
            className={`pacientes-chip-btn ${categoriaFilter === f.id ? 'active' : ''}`}
            onClick={() => setCategoriaFilter(f.id)}
          >
            <span>{f.label}</span>
            <span className="doc-chip-badge">{f.count}</span>
          </button>
        ))}
      </div>

      {/* Listado de Archivos */}
      <div className="table-wrap" style={{ marginTop: '14px' }}>
        <table className="data pf-table">
          <thead>
            <tr>
              <th>Nombre del Archivo</th>
              <th>Categoría</th>
              <th>Fecha de Carga</th>
              <th>Registrado Por</th>
              <th>Peso</th>
              <th style={{ textAlign: 'right' }}>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {filteredArchivos.length > 0 ? (
              filteredArchivos.map((arch) => (
                <tr key={arch.id}>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                      <div
                        style={{
                          width: '32px',
                          height: '32px',
                          borderRadius: '6px',
                          display: 'grid',
                          placeItems: 'center',
                          background:
                            arch.tipo === 'image'
                              ? 'rgba(16, 185, 129, 0.12)'
                              : 'rgba(37, 99, 235, 0.12)',
                          color:
                            arch.tipo === 'image' ? '#059669' : '#2563eb',
                        }}
                      >
                        <Icon name={arch.tipo === 'image' ? 'image' : 'file'} size="sm" />
                      </div>
                      <div>
                        <b style={{ color: 'var(--text)', fontSize: '13px' }}>{arch.nombre}</b>
                        <div style={{ fontSize: '11px', color: 'var(--text-muted)' }}>
                          Formato: {arch.tipo.toUpperCase()}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td>
                    <span className={`badge ${arch.categoria === 'Radiografía' ? 'purple' : arch.categoria === 'Consentimiento & Legal' ? 'ok' : 'info'}`}>
                      {arch.categoria}
                    </span>
                  </td>
                  <td>{arch.fecha}</td>
                  <td>{arch.doctor}</td>
                  <td>
                    <span style={{ fontSize: '12px', fontWeight: 600, color: 'var(--text-muted)' }}>
                      {arch.peso}
                    </span>
                  </td>
                  <td style={{ textAlign: 'right' }}>
                    <div style={{ display: 'inline-flex', gap: '6px' }}>
                      <button
                        type="button"
                        className="btn btn-secondary btn-sm"
                        onClick={() => onShowToast?.(`Abriendo visor de: ${arch.nombre}`)}
                        title="Previsualizar o descargar archivo"
                      >
                        <Icon name="download" size="sm" />
                        <span>Descargar</span>
                      </button>
                      <button
                        type="button"
                        className="btn-table-action danger"
                        onClick={() => onDeleteArchivo(arch.id, arch.nombre)}
                        title="Eliminar archivo del expediente"
                      >
                        <Icon name="trash" size="sm" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={6} style={{ textAlign: 'center', padding: '24px', color: 'var(--text-muted)' }}>
                  No se encontraron archivos en la categoría seleccionada.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

