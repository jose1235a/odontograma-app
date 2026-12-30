import React from 'react';
import { Icon } from '../../../shared/components/Icon';
import { RecetaMedica } from '../types/fichaPaciente.types';

export interface TabRecetasPacienteProps {
  recetas: RecetaMedica[];
  onOpenNewReceta: () => void;
  onShareWhatsApp?: (receta: RecetaMedica) => void;
  onShowToast?: (msg: string, type?: 'ok' | 'warn' | 'err' | 'info') => void;
}

export const TabRecetasPaciente: React.FC<TabRecetasPacienteProps> = ({
  recetas,
  onOpenNewReceta,
  onShareWhatsApp: _onShareWhatsApp,
  onShowToast,
}) => {
  return (
    <div className="card pf-content-card" style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '14px' }}>
        <div>
          <h3 style={{ margin: 0, fontSize: '16px', color: 'var(--text)', fontWeight: 800 }}>
            Recetario Clínico &amp; Prescripciones Farmacológicas
          </h3>
          <p style={{ margin: '4px 0 0 0', fontSize: '12.5px', color: 'var(--text-muted)' }}>
            Recetas con formato estandarizado, firma profesional COP y exportación en PDF.
          </p>
        </div>
        <button
          type="button"
          className="btn btn-primary btn-sm"
          onClick={onOpenNewReceta}
          style={{ display: 'flex', alignItems: 'center', gap: '6px' }}
        >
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
                  type="button"
                  className="btn btn-secondary btn-sm"
                  onClick={() => onShowToast?.(`Descargando receta digital ${rec.folio || rec.id} en formato PDF...`, 'ok')}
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
            No hay recetas emitidas para este paciente
          </h4>
          <p style={{ margin: 0, fontSize: '12.5px', color: 'var(--text-muted)' }}>
            Puedes generar recetas con dosis, frecuencia e indicaciones listas para farmacia.
          </p>
          <button className="btn btn-primary btn-sm" onClick={onOpenNewReceta}>
            <Icon name="plus" size="sm" />
            <span>Emitir Primera Receta</span>
          </button>
        </div>
      )}
    </div>
  );
};

