import React from 'react';
import { Icon } from '../../../shared/components/Icon';
import { ConsentimientoInformado } from '../../../shared/types/dental.types';

export interface TabConsentimientosPacienteProps {
  consentimientos: ConsentimientoInformado[];
  onDescargarFormatoBlanco: () => void;
  onOpenUploadModal: () => void;
  onSelectConsentView: (c: ConsentimientoInformado) => void;
  onDownloadConsentimiento: (c: ConsentimientoInformado) => void;
}

export const TabConsentimientosPaciente: React.FC<TabConsentimientosPacienteProps> = ({
  consentimientos,
  onDescargarFormatoBlanco,
  onOpenUploadModal,
  onSelectConsentView,
  onDownloadConsentimiento,
}) => {
  return (
    <div className="card pf-content-card">
      <div className="pf-section-intro">
        <div>
          <h4>Consentimientos Informados Escaneados (Ley N° 26842 - MINSA)</h4>
          <p>Expediente de consentimientos físicos firmados de puño y letra con huella dactilar, digitalizados en formato escaneo PDF o fotografía oficial.</p>
        </div>
        <div style={{ display: 'flex', gap: '8px', alignItems: 'center', flexWrap: 'wrap' }}>
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={onDescargarFormatoBlanco}
            title="Configurar y descargar consentimiento con todos los datos del paciente y odontólogo ya inyectados"
          >
            <Icon name="file" size="sm" />
            <span>Generar Consentimiento Imprimible</span>
          </button>
          <button
            type="button"
            className="btn btn-primary btn-sm"
            onClick={onOpenUploadModal}
            title="Subir archivo escaneado (PDF) o foto del consentimiento firmado con huella"
          >
            <Icon name="upload" size="sm" />
            <span>Subir Consentimiento Escaneado / Foto</span>
          </button>
        </div>
      </div>

      <div className="table-wrap" style={{ marginTop: '14px' }}>
        <table className="data pf-table">
          <thead>
            <tr>
              <th>Documento / Consentimiento</th>
              <th>Archivo Digitalizado</th>
              <th>Validez Médico-Legal</th>
              <th>Fecha de Firma Física</th>
              <th>Odontólogo Responsable</th>
              <th style={{ textAlign: 'right' }}>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {consentimientos.map((c) => (
              <tr key={c.id}>
                <td>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <span style={{ color: '#10b981' }}>
                      <Icon name="shield" size="sm" />
                    </span>
                    <div>
                      <b style={{ color: 'var(--text)', fontSize: '13px' }}>{c.titulo}</b>
                      <div style={{ fontSize: '11px', color: 'var(--text-muted)' }}>ID: {c.id}</div>
                    </div>
                  </div>
                </td>
                <td>
                  <span
                    className="caja-tx-comp-badge"
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '5px',
                      background: c.tipoArchivo === 'foto' ? 'rgba(59, 130, 246, 0.12)' : 'rgba(239, 68, 68, 0.1)',
                      color: c.tipoArchivo === 'foto' ? 'var(--primary)' : '#ef4444',
                      border: `1px solid ${c.tipoArchivo === 'foto' ? 'rgba(59, 130, 246, 0.25)' : 'rgba(239, 68, 68, 0.25)'}`,
                      padding: '3px 8px',
                      borderRadius: '6px',
                      fontSize: '11px',
                      fontWeight: 600,
                    }}
                  >
                    <Icon name={c.tipoArchivo === 'foto' ? 'camera' : 'file'} size="xs" />
                    <span>{c.archivoNombre || (c.tipoArchivo === 'foto' ? 'Foto_Consentimiento.jpg' : 'Escaneo_Firmado.pdf')}</span>
                  </span>
                </td>
                <td>
                  <span className="badge ok" style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                    <Icon name="check" size="xs" />
                    <span>Firma + Huella en Físico</span>
                  </span>
                </td>
                <td>
                  <span style={{ fontSize: '12px' }}>{c.fechaFirma || '—'}</span>
                </td>
                <td>
                  <span style={{ fontSize: '12px', fontWeight: 600 }}>{c.doctorTestigo || 'Dra. Valeria Ríos (COP 33620)'}</span>
                </td>
                <td style={{ textAlign: 'right' }}>
                  <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '6px' }}>
                    <button
                      type="button"
                      className="btn btn-secondary btn-sm"
                      onClick={() => onSelectConsentView(c)}
                      title="Previsualizar el documento escaneado o foto con firma y huella"
                    >
                      <Icon name="eye" size="sm" />
                      <span>Ver Escaneo</span>
                    </button>
                    <button
                      type="button"
                      className="btn btn-secondary btn-sm"
                      onClick={() => onDownloadConsentimiento(c)}
                      title="Descargar archivo original escaneado"
                    >
                      <Icon name="download" size="sm" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

