import React from 'react';
import { Icon } from '../../../shared/components/Icon';
import { Paciente, ConsentimientoInformado } from '../../../shared/types/dental.types';

export interface ModalConsentimientoVisorProps {
  selectedConsentView: ConsentimientoInformado | null;
  onClose: () => void;
  paciente: Paciente;
  onDownloadConsentimiento: (c: ConsentimientoInformado) => void;
}

export const ModalConsentimientoVisor: React.FC<ModalConsentimientoVisorProps> = ({
  selectedConsentView,
  onClose,
  paciente,
  onDownloadConsentimiento,
}) => {
  if (!selectedConsentView) return null;

  return (
    <div className="modal-overlay">
      <div className="modal" style={{ maxWidth: '780px', width: '96%' }}>
        <div className="modal-head">
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div
              style={{
                width: '36px',
                height: '36px',
                borderRadius: '10px',
                background: 'rgba(16, 185, 129, 0.12)',
                color: '#10b981',
                display: 'grid',
                placeItems: 'center',
              }}
            >
              <Icon name="shield" size="md" />
            </div>
            <div>
              <h3 style={{ margin: 0, fontSize: '15px', fontWeight: 700 }}>
                {selectedConsentView.titulo}
              </h3>
              <span className="sub" style={{ fontSize: '11.5px' }}>
                ID: {selectedConsentView.id} · Paciente: {paciente.nom} · Suscrito el {selectedConsentView.fechaFirma}
              </span>
            </div>
          </div>
          <button
            type="button"
            className="icon-btn"
            onClick={onClose}
            aria-label="Cerrar visor"
          >
            <Icon name="x" size="sm" />
          </button>
        </div>

        <div className="modal-body" style={{ maxHeight: '74vh', overflowY: 'auto' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 14px', background: 'var(--surface-2)', borderRadius: '8px', marginBottom: '16px' }}>
            <div style={{ fontSize: '12px' }}>
              <span style={{ color: 'var(--text-muted)' }}>Responsable Clínico: </span>
              <b style={{ color: 'var(--text)' }}>{selectedConsentView.doctorTestigo || 'Dra. Valeria Ríos'}</b>
            </div>
            <span className="badge ok" style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
              <Icon name="check" size="xs" />
              <span>Firma + Huella en Custodia</span>
            </span>
          </div>

          {selectedConsentView.fileDataUrl ? (
            <div style={{ textAlign: 'center', padding: '10px', background: 'var(--surface-2)', borderRadius: '8px' }}>
              <img
                src={selectedConsentView.fileDataUrl}
                alt="Escaneo del consentimiento firmado"
                style={{ maxWidth: '100%', maxHeight: '520px', objectFit: 'contain', borderRadius: '6px', border: '1px solid var(--border)' }}
              />
            </div>
          ) : (
            /* Hoja de Expediente Escaneado Oficial (Simulación de documento impreso firmado) */
            <div className="consent-doc-sheet">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', borderBottom: '2px solid #0f172a', paddingBottom: '12px', marginBottom: '16px' }}>
                <div>
                  <h4 style={{ margin: 0, fontSize: '14px', fontWeight: 800, color: '#0f172a' }}>CLÍNICA DENTAL FJL</h4>
                  <span style={{ fontSize: '10.5px', color: '#64748b' }}>RUC 20601234567 · Registro Nacional de IPRESS N° 0002148</span>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <span style={{ fontSize: '10.5px', fontWeight: 700, color: '#0f172a' }}>HISTORIA CLÍNICA: HC-{paciente.id.toString().padStart(5, '0')}</span>
                  <div style={{ fontSize: '10px', color: '#64748b' }}>EXPEDIENTE N° {selectedConsentView.id}</div>
                </div>
              </div>

              <h3>{selectedConsentView.titulo.toUpperCase()}</h3>
              <div className="consent-sub">DOCUMENTO MÉDICO-LEGAL HOMOLOGADO — LEY GENERAL DE SALUD N° 26842</div>

              <div className="consent-body-text">
                <p>
                  Yo, <b>{paciente.nom}</b>, identificado con {paciente.tipo} N° <b>{paciente.doc}</b>, en pleno uso de mis facultades mentales, declaro que el cirujano dentista tratante me ha informado de manera clara, oportuna y comprensible acerca del diagnóstico clínico, los objetivos terapéuticos, los posibles riesgos y las alternativas de tratamiento odontológico.
                </p>
                <p style={{ marginTop: '10px', fontStyle: 'italic', background: '#f1f5f9', padding: '10px', borderRadius: '6px' }}>
                  <b>Alcance del procedimiento autorizado:</b> {selectedConsentView.descripcion}
                </p>
                <p style={{ marginTop: '10px' }}>
                  Autorizo la realización del procedimiento, la administración de anestésicos locales requeridos y me comprometo a seguir las indicaciones de bioseguridad y cuidados postoperatorios.
                </p>
              </div>

              <div className="consent-signatures-grid">
                <div className="consent-signature-box">
                  <div style={{ height: '65px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <span style={{ fontFamily: 'Brush Script MT, cursive', fontSize: '26px', color: '#0f172a' }}>
                      {paciente.nom.split(' ')[0]} {paciente.nom.split(' ')[1] || ''}
                    </span>
                  </div>
                  <div style={{ borderTop: '1px solid #475569', paddingTop: '6px', fontSize: '11px', fontWeight: 700, color: '#0f172a' }}>
                    FIRMA AUTÓGRAFA DEL PACIENTE
                  </div>
                  <div style={{ fontSize: '10px', color: '#64748b' }}>
                    {paciente.nom} · {paciente.tipo}: {paciente.doc}
                  </div>
                </div>

                <div className="consent-signature-box" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                  <div style={{ width: '48px', height: '65px', border: '2px solid #334155', borderRadius: '4px', background: 'radial-gradient(circle, #cbd5e1 10%, #94a3b8 90%)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <Icon name="check" size="md" style={{ color: '#0f172a' }} />
                  </div>
                  <div style={{ borderTop: '1px solid #475569', width: '100%', paddingTop: '6px', marginTop: '6px', fontSize: '11px', fontWeight: 700, color: '#0f172a' }}>
                    IMPRESIÓN DACTILAR (HUELLA)
                  </div>
                  <div style={{ fontSize: '10px', color: '#10b981', fontWeight: 600 }}>
                    Índice Derecho Verificado
                  </div>
                </div>
              </div>

              <div style={{ marginTop: '20px', paddingTop: '12px', borderTop: '1px solid #e2e8f0', display: 'flex', justifyContent: 'space-between', fontSize: '10.5px', color: '#64748b' }}>
                <span>Cirujano Dentista: <b>{selectedConsentView.doctorTestigo || 'Dra. Valeria Ríos'}</b></span>
                <span>Fecha de Suscripción Física: <b>{selectedConsentView.fechaFirma}</b></span>
              </div>
            </div>
          )}
        </div>

        <div className="modal-foot">
          <button
            type="button"
            className="btn btn-secondary"
            onClick={onClose}
          >
            Cerrar Visor
          </button>
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => onDownloadConsentimiento(selectedConsentView)}
          >
            <Icon name="download" size="sm" />
            <span>Descargar Copia Legal Escaneada</span>
          </button>
        </div>
      </div>
    </div>
  );
};

