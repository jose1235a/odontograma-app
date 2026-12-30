import React from 'react';
import { Icon } from '../../../shared/components/Icon';
import { TerminoSeccion } from '../types/terminos.types';

interface TerminosDetailProps {
  seccion: TerminoSeccion;
  onDescargarPDF: () => void;
}

export const TerminosDetail: React.FC<TerminosDetailProps> = ({
  seccion,
  onDescargarPDF,
}) => {
  return (
    <div className="terminos-content-col">
      <div className="card terminos-content-card">
        <div className="terminos-content-header">
          <div className="corp-hero-tag" style={{ marginBottom: '6px' }}>
            <Icon name="shield" size="sm" />
            <span>Cláusula Oficial · Dental FC Suite</span>
          </div>
          <h2 className="terminos-section-h2">{seccion.titulo}</h2>
          <p className="terminos-section-sub">{seccion.resumen}</p>
        </div>

        <div className="terminos-divider" />

        <div className="terminos-content-body">
          {seccion.contenido.parrafos.map((p, idx) => (
            <p key={idx} className="terminos-p">
              {p}
            </p>
          ))}

          {seccion.contenido.puntosClave && (
            <div className="terminos-keypoints-box">
              <div className="terminos-keypoints-title">
                <Icon name="check" size="sm" style={{ color: 'var(--ok)' }} />
                <span>Puntos Clave y Obligaciones del Personal:</span>
              </div>
              <ul className="terminos-keypoints-list">
                {seccion.contenido.puntosClave.map((pt, pIdx) => (
                  <li key={pIdx}>{pt}</li>
                ))}
              </ul>
            </div>
          )}

          {seccion.contenido.normativa && (
            <div className="terminos-normativa-pill">
              <Icon name="shield" size="sm" style={{ color: 'var(--primary)' }} />
              <span>
                <b>Marco Normativo Aplicable:</b> {seccion.contenido.normativa}
              </span>
            </div>
          )}
        </div>
      </div>

      {/* Barra Inferior: Certificación de Aceptación Vinculante y Descarga */}
      <div className="terminos-bottom-bar card">
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              padding: '6px 12px',
              borderRadius: '8px',
              background: 'var(--ok-soft, rgba(16, 185, 129, 0.1))',
              border: '1px solid rgba(16, 185, 129, 0.25)',
              color: 'var(--ok)',
              fontWeight: 600,
              fontSize: '12.5px',
            }}
          >
            <Icon name="check" size="sm" />
            <span>Términos Aceptados y Vinculantes</span>
          </div>
          <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>
            Contrato de software SaaS activo y homologado para la clínica
          </span>
        </div>

        <button
          type="button"
          className="btn btn-secondary btn-sm"
          onClick={onDescargarPDF}
          title="Descargar copia certificada en PDF"
        >
          <Icon name="download" size="sm" />
          <span>Descargar en PDF</span>
        </button>
      </div>
    </div>
  );
};

