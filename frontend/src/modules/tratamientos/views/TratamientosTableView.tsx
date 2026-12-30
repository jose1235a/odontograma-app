import React from 'react';
import { Icon } from '../../../shared/components/Icon';
import { TratamientoCatalogo } from '../../../shared/types/dental.types';
import { getInsumosParaTratamiento } from '../../../shared/data/insumosTratamientosMap';
import { getSpecialtyInfo } from '../types/tratamientos.types';

export interface TratamientosTableViewProps {
  tratamientos: TratamientoCatalogo[];
  onEdit: (item: TratamientoCatalogo) => void;
  onToggleEstado: (id: string) => void;
  onDelete: (id: string) => void;
}

export const TratamientosTableView: React.FC<TratamientosTableViewProps> = ({
  tratamientos,
  onEdit,
  onToggleEstado,
  onDelete,
}) => {
  return (
    <div className="card tratamientos-table-card">
      <div className="table-wrap">
        <table className="data tratamientos-table">
          <thead>
            <tr>
              <th style={{ width: '100px' }}>Código / Arancel</th>
              <th>Procedimiento Odontológico & Descripción Clínica</th>
              <th style={{ width: '150px' }}>Especialidad</th>
              <th style={{ width: '130px' }}>Duración Estimada</th>
              <th style={{ width: '130px', textAlign: 'right' }}>Arancel Oficial</th>
              <th style={{ width: '100px', textAlign: 'center' }}>Estado</th>
              <th style={{ width: '125px', textAlign: 'center' }}>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {tratamientos.map((t) => {
              const info = getSpecialtyInfo(t.c);
              const isActivo = t.estado !== false;
              return (
                <tr key={t.id} className="tratamiento-row">
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <span
                        style={{
                          width: '10px',
                          height: '10px',
                          borderRadius: '50%',
                          backgroundColor: t.color_hex || '#3B82F6',
                          display: 'inline-block',
                          boxShadow: `0 0 5px ${t.color_hex || '#3B82F6'}88`,
                          flexShrink: 0,
                        }}
                        title={`Color distintivo: ${t.color_hex || '#3B82F6'}`}
                      />
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '3px' }}>
                        <span className="code-pill">{t.id}</span>
                        {t.codigo_arancel && (
                          <span className="arancel-code-pill" style={{ fontSize: '9px' }}>
                            {t.codigo_arancel}
                          </span>
                        )}
                      </div>
                    </div>
                  </td>
                  <td>
                    <div className="tbl-name-col">
                      <span className="tbl-procedure-title">{t.n}</span>
                      <span className="tbl-procedure-desc">
                        {t.desc || info.description}
                      </span>
                      {(() => {
                        const insumos = t.insumos_requeridos !== undefined ? t.insumos_requeridos : getInsumosParaTratamiento(t.id, t.n);
                        if (!insumos || insumos.length === 0) return null;
                        return (
                          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4px', marginTop: '4px' }}>
                            {insumos.map((req, idx) => (
                              <span
                                key={idx}
                                style={{
                                  fontSize: '10px',
                                  background: 'rgba(59, 130, 246, 0.08)',
                                  color: 'var(--brand)',
                                  border: '1px solid rgba(59, 130, 246, 0.2)',
                                  borderRadius: '4px',
                                  padding: '1px 5px',
                                  fontWeight: 600,
                                  display: 'inline-flex',
                                  alignItems: 'center',
                                  gap: '4px',
                                }}
                              >
                                <Icon name="box" size="xs" />
                                <span>{req.cantidad} {req.nombre_insumo}</span>
                              </span>
                            ))}
                          </div>
                        );
                      })()}
                    </div>
                  </td>
                  <td>
                    <span className={`specialty-badge ${info.colorClass}`}>
                      <Icon name={info.icon} size="sm" />
                      <span>{t.c}</span>
                    </span>
                  </td>
                  <td>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '3px' }}>
                      <span className="clinical-pill">
                        <Icon name="clock" size="sm" />
                        <span>{t.d} min</span>
                      </span>
                      <span
                        style={{
                          fontSize: '11px',
                          color: 'var(--text-muted)',
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '4px',
                        }}
                      >
                        <Icon name="layers" size="xs" />
                        <span>
                          {t.sesiones_sugeridas || 1}{' '}
                          {(t.sesiones_sugeridas || 1) === 1 ? 'sesión' : 'sesiones'}
                        </span>
                      </span>
                    </div>
                  </td>
                  <td style={{ textAlign: 'right' }}>
                    <div className="tbl-price-tag">
                      <span className="currency">S/</span>
                      <span>{t.p.toFixed(2)}</span>
                    </div>
                  </td>
                  <td style={{ textAlign: 'center' }}>
                    <span className={`badge ${isActivo ? 'ok' : 'err'}`}>
                      {isActivo ? 'Activo' : 'Inactivo'}
                    </span>
                  </td>
                  <td style={{ textAlign: 'center' }}>
                    <div className="row-actions-2-1">
                      {/* 1 Vertical: Editar */}
                      <button
                        type="button"
                        className="act-btn primary"
                        onClick={() => onEdit(t)}
                        title="Editar Arancel y Tiempos Clínicos"
                      >
                        <Icon name="edit" size="sm" />
                        <span>Editar</span>
                      </button>

                      {/* 2 Vertical: Pausar o Activar */}
                      <button
                        type="button"
                        className={`act-btn ${isActivo ? 'warn' : 'primary'}`}
                        onClick={() => onToggleEstado(t.id)}
                        title={isActivo ? 'Pausar citas de este procedimiento' : 'Habilitar procedimiento'}
                      >
                        <Icon name={isActivo ? 'pause' : 'check'} size="sm" />
                        <span>{isActivo ? 'Pausar' : 'Activar'}</span>
                      </button>

                      {/* 3 Abajo: Eliminar */}
                      <button
                        type="button"
                        className="act-btn"
                        style={{ color: 'var(--danger)', borderColor: 'rgba(239, 68, 68, 0.3)' }}
                        onClick={() => onDelete(t.id)}
                        title="Eliminar Tratamiento del Catálogo"
                      >
                        <Icon name="trash" size="sm" />
                        <span>Eliminar</span>
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};

