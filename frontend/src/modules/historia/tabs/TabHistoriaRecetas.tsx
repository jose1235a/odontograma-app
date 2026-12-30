import React from 'react';
import { Icon } from '../../../shared/components/Icon';
import { RecetaMedica } from '../types/historia.types';

export interface TabHistoriaRecetasProps {
  recetas: RecetaMedica[];
  onOpenNewRecetaModal: () => void;
  onShareWhatsApp: (rec: RecetaMedica) => void;
  onExportPdf: (rec: RecetaMedica) => void;
}

export const TabHistoriaRecetas: React.FC<TabHistoriaRecetasProps> = ({
  recetas,
  onOpenNewRecetaModal,
  onShareWhatsApp,
  onExportPdf,
}) => {
  return (
    <div className="hc-tab-content">
      <div className="hc-tab-toolbar">
        <div>
          <h4 style={{ margin: 0, fontSize: '14px', color: 'var(--text)' }}>
            Prescripciones Farmacológicas Oficiales
          </h4>
          <p style={{ margin: 0, fontSize: '12px', color: 'var(--text-muted)' }}>
            Recetas emitidas con firma y colegiatura COP para dispensación en boticas y farmacias.
          </p>
        </div>
        <button className="btn btn-primary btn-sm" onClick={onOpenNewRecetaModal}>
          <Icon name="plus" size="sm" />
          <span>Emitir Receta</span>
        </button>
      </div>

      {recetas.length > 0 ? (
        <div className="hc-recetas-grid">
          {recetas.map((rec) => (
            <div key={rec.id} className="hc-receta-card">
              <div className="hc-receta-header">
                <div>
                  <span className="hc-receta-folio">{rec.id}</span>
                  <div style={{ fontSize: '13px', fontWeight: 700, color: 'var(--text)', marginTop: '2px' }}>
                    Fecha: {rec.fecha}
                  </div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div style={{ fontSize: '12px', fontWeight: 700, color: 'var(--primary)' }}>{rec.doctor}</div>
                  <div style={{ fontSize: '11px', color: 'var(--text-muted)' }}>{rec.cop}</div>
                </div>
              </div>

              <div className="hc-receta-body">
                {rec.items.map((item, idx) => (
                  <div key={idx} className="hc-receta-item">
                    <div className="item-title">
                      <Icon name="check" size="sm" style={{ color: 'var(--ok)' }} />
                      <b>{item.nombre}</b>
                    </div>
                    <div className="item-meta">
                      <span><b>Dosis:</b> {item.dosis}</span>
                      <span><b>Frecuencia:</b> {item.frecuencia}</span>
                      <span><b>Duración:</b> {item.duracion}</span>
                    </div>
                    {item.indicacion && (
                      <div className="item-indicacion">
                        <i>Nota: {item.indicacion}</i>
                      </div>
                    )}
                  </div>
                ))}
              </div>

              <div className="hc-receta-actions">
                <button
                  className="btn btn-secondary btn-sm"
                  onClick={() => onShareWhatsApp(rec)}
                  title="Enviar receta por WhatsApp al paciente"
                >
                  <Icon name="phone" size="sm" style={{ color: '#10b981' }} />
                  <span>Enviar WhatsApp</span>
                </button>
                <button
                  className="btn btn-secondary btn-sm"
                  onClick={() => onExportPdf(rec)}
                  title="Descargar receta digital en PDF con código QR"
                >
                  <Icon name="download" size="sm" />
                  <span>Exportar PDF</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="pacientes-empty-state">
          <div className="pacientes-empty-icon">
            <Icon name="file" size="lg" />
          </div>
          <h4 style={{ margin: 0, fontSize: '15px', color: 'var(--text)' }}>
            No hay recetas emitidas
          </h4>
          <p style={{ margin: 0, fontSize: '12.5px', color: 'var(--text-muted)' }}>
            El paciente no cuenta con prescripciones médicas activas en su historia clínica.
          </p>
          <button className="btn btn-primary btn-sm" onClick={onOpenNewRecetaModal}>
            <Icon name="plus" size="sm" />
            <span>Emitir Primera Receta</span>
          </button>
        </div>
      )}
    </div>
  );
};

