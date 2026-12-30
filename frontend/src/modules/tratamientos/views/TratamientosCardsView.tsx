import React from 'react';
import { Icon } from '../../../shared/components/Icon';
import { TratamientoCatalogo } from '../../../shared/types/dental.types';
import { getInsumosParaTratamiento } from '../../../shared/data/insumosTratamientosMap';
import { getSpecialtyInfo, getComplexityLabel } from '../types/tratamientos.types';

export interface TratamientosCardsViewProps {
  tratamientos: TratamientoCatalogo[];
  onEdit: (item: TratamientoCatalogo) => void;
  onToggleEstado: (id: string) => void;
  onDelete: (id: string) => void;
}

export const TratamientosCardsView: React.FC<TratamientosCardsViewProps> = ({
  tratamientos,
  onEdit,
  onToggleEstado,
  onDelete,
}) => {
  return (
    <div className="tratamientos-cards-grid">
      {tratamientos.map((t) => {
        const info = getSpecialtyInfo(t.c);
        const isActivo = t.estado !== false;
        return (
          <div key={t.id} className="tratamiento-card">
            <div className="card-top-row">
              <div className="card-top-left">
                <span
                  style={{
                    width: '10px',
                    height: '10px',
                    borderRadius: '50%',
                    backgroundColor: t.color_hex || '#3B82F6',
                    display: 'inline-block',
                    boxShadow: `0 0 6px ${t.color_hex || '#3B82F6'}88`,
                    flexShrink: 0,
                  }}
                  title={`Color distintivo: ${t.color_hex || '#3B82F6'}`}
                />
                <span className="code-pill">{t.id}</span>
                {t.codigo_arancel && (
                  <span className="arancel-code-pill" title="Código Arancelario Oficial">
                    {t.codigo_arancel}
                  </span>
                )}
              </div>
              <span className={`status-indicator ${isActivo ? '' : 'inactive'}`}>
                <span className="dot" />
                <span>{isActivo ? 'Activo' : 'Inactivo'}</span>
              </span>
            </div>

            <div className="card-specialty-row">
              <span className={`specialty-badge ${info.colorClass}`}>
                <Icon name={info.icon} size="sm" />
                <span>{t.c}</span>
              </span>
            </div>

            <div className="card-title-row">
              <h3 className="tratamiento-card-title">{t.n}</h3>
            </div>

            {t.desc && (
              <p className="tratamiento-card-desc" title={t.desc}>
                {t.desc}
              </p>
            )}

            <div className="card-clinical-details">
              <span className="clinical-pill">
                <Icon name="clock" size="sm" />
                <span>{t.d} min de atención</span>
              </span>
              <span className="clinical-pill" title="Número de sesiones estimadas">
                <Icon name="layers" size="sm" />
                <span>
                  {t.sesiones_sugeridas || 1}{' '}
                  {(t.sesiones_sugeridas || 1) === 1 ? 'sesión' : 'sesiones'}
                </span>
              </span>
              <span className="clinical-pill complexity">
                <Icon name="activity" size="sm" />
                <span>{getComplexityLabel(t.d, t.p)}</span>
              </span>
            </div>

            {/* Insumos Clínicos Vinculados (Opcionales) */}
            {(() => {
              const insumos = t.insumos_requeridos !== undefined ? t.insumos_requeridos : getInsumosParaTratamiento(t.id, t.n);
              if (!insumos || insumos.length === 0) return null;
              return (
                <div
                  style={{
                    marginTop: '6px',
                    padding: '6px 8px',
                    background: 'var(--surface-2)',
                    borderRadius: '6px',
                    fontSize: '11px',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '3px',
                  }}
                >
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '4px',
                      color: 'var(--text-muted)',
                      fontWeight: 600,
                      fontSize: '10px',
                    }}
                  >
                    <Icon name="tag" size="xs" />
                    <span>Insumos que descuenta al realizarse:</span>
                  </div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '3px' }}>
                    {insumos.map((req, idx) => (
                      <span
                        key={idx}
                        style={{
                          background: 'var(--surface)',
                          border: '1px solid var(--border)',
                          borderRadius: '4px',
                          padding: '1px 5px',
                          fontSize: '9.5px',
                          color: 'var(--text-soft)',
                          fontWeight: 600,
                        }}
                      >
                        <b>{req.cantidad}x</b> {req.nombre_insumo}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })()}

            <div className="card-footer-row">
              <div className="price-box">
                <span className="price-sublabel">Arancel Oficial</span>
                <div className="price-tag">
                  <span className="currency">S/</span>
                  <span>{t.p.toFixed(2)}</span>
                </div>
              </div>

              <div className="card-actions-cluster">
                <button
                  type="button"
                  className="action-circle-btn"
                  onClick={() => onEdit(t)}
                  title="Editar Procedimiento"
                >
                  <Icon name="edit" size="sm" />
                </button>
                <button
                  type="button"
                  className={`action-circle-btn ${isActivo ? '' : 'warn'}`}
                  onClick={() => onToggleEstado(t.id)}
                  title={isActivo ? 'Pausar Procedimiento' : 'Habilitar Procedimiento'}
                >
                  <Icon name={isActivo ? 'pause' : 'check'} size="sm" />
                </button>
                <button
                  type="button"
                  className="action-circle-btn delete"
                  onClick={() => onDelete(t.id)}
                  title="Eliminar del Catálogo"
                >
                  <Icon name="trash" size="sm" />
                </button>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

