import React from 'react';
import { Icon } from '../../../shared/components/Icon';
import { Paciente, formatMoney } from '../../../shared/types/dental.types';
import { OdontoAuditItem } from '../types/fichaPaciente.types';

export interface TabOdontogramaHistoriaProps {
  paciente: Paciente;
  historiaViewMode: 'estado' | 'cronologico';
  setHistoriaViewMode: (mode: 'estado' | 'cronologico') => void;
  auditFilter: string;
  setAuditFilter: (filter: string) => void;
  activeFindingsList: Array<{
    pieza: number;
    nombre: string;
    diagnostico: string;
    tipoCondicion: string;
    caras: string;
    tratamiento: string;
    costo: number;
    estado: 'Pendiente' | 'En curso' | 'Realizado';
  }>;
  odontoStats: {
    caries: number;
    obturadas: number;
    endosCoronas: number;
    implantesAusentes: number;
    presupuestoEstimado: number;
    cpod: number;
  };
  odontoAuditLog: OdontoAuditItem[];
  onGoToOdontograma: () => void;
  onShowToast?: (msg: string, type?: 'ok' | 'warn' | 'err' | 'info') => void;
}

export const TabOdontogramaHistoria: React.FC<TabOdontogramaHistoriaProps> = ({
  historiaViewMode,
  setHistoriaViewMode,
  auditFilter,
  setAuditFilter,
  activeFindingsList,
  odontoStats,
  odontoAuditLog,
  onGoToOdontograma,
  onShowToast,
}) => {
  return (
    <div className="card pf-content-card" style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      {/* Barra Compacta de Acceso al Odontograma */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          padding: '10px 14px',
          background: 'var(--surface-2)',
          borderRadius: '10px',
          border: '1px solid var(--border)',
          flexWrap: 'wrap',
          gap: '10px',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Icon name="tooth" size="sm" style={{ color: 'var(--brand)' }} />
          <span style={{ fontSize: '13px', fontWeight: 700, color: 'var(--text)' }}>
            Historia Clínica Odontológica &amp; Evolución Dental
          </span>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={() => onShowToast?.('Exportando resumen odontológico del paciente a PDF...', 'ok')}
            title="Descargar resumen odontológico en PDF"
          >
            <Icon name="download" size="xs" />
            <span>Exportar PDF</span>
          </button>
          <button
            type="button"
            className="btn btn-primary btn-sm"
            onClick={onGoToOdontograma}
            title="Ir a la pestaña del Odontograma FDI"
          >
            <Icon name="tooth" size="xs" />
            <span>Ir al Odontograma FDI</span>
            <Icon name="chevron-r" size="xs" />
          </button>
        </div>
      </div>

      {/* Selector Unificado: Estado Actual vs Historial Cronológico */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '12px',
          paddingBottom: '14px',
          borderBottom: '1px solid var(--border)',
        }}
      >
        <div
          style={{
            display: 'inline-flex',
            gap: '4px',
            background: 'var(--surface-2)',
            padding: '4px',
            borderRadius: '10px',
            border: '1px solid var(--border)',
          }}
        >
          <button
            type="button"
            className={`btn btn-sm ${historiaViewMode === 'estado' ? 'btn-primary' : 'btn-ghost'}`}
            onClick={() => setHistoriaViewMode('estado')}
            style={{
              fontWeight: 700,
              fontSize: '13px',
              borderRadius: '7px',
              padding: '6px 14px',
            }}
          >
            <Icon name="grid" size="sm" />
            <span>Estado Actual &amp; Plan ({activeFindingsList.length} piezas)</span>
          </button>
          <button
            type="button"
            className={`btn btn-sm ${historiaViewMode === 'cronologico' ? 'btn-primary' : 'btn-ghost'}`}
            onClick={() => setHistoriaViewMode('cronologico')}
            style={{
              fontWeight: 700,
              fontSize: '13px',
              borderRadius: '7px',
              padding: '6px 14px',
            }}
          >
            <Icon name="activity" size="sm" />
            <span>Historial por Fechas ({odontoAuditLog.length} eventos)</span>
          </button>
        </div>

        {historiaViewMode === 'cronologico' ? (
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>Filtrar eventos:</span>
            <select
              className="input"
              style={{ width: '180px', padding: '5px 8px', fontSize: '12.5px' }}
              value={auditFilter}
              onChange={(e) => setAuditFilter(e.target.value)}
            >
              <option value="all">Todas las intervenciones</option>
              <option value="Diagnóstico">Solo Diagnósticos</option>
              <option value="Tratamiento Realizado">Tratamientos Realizados</option>
              <option value="Planificado">Planificados</option>
            </select>
          </div>
        ) : (
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <span style={{ fontSize: '12.5px', color: 'var(--text-muted)' }}>
              Presupuesto pendiente:{' '}
              <b style={{ color: 'var(--primary)', fontWeight: 800 }}>
                {formatMoney(odontoStats.presupuestoEstimado)}
              </b>
            </span>
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={onGoToOdontograma}
            >
              <Icon name="edit" size="sm" />
              <span>Editar en Odontograma</span>
            </button>
          </div>
        )}
      </div>

      {/* VISTA 1: ESTADO ACTUAL & PLAN DE TRATAMIENTO */}
      {historiaViewMode === 'estado' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <div className="pf-section-intro" style={{ marginBottom: '4px', paddingBottom: '8px' }}>
            <div>
              <h4>Piezas Dentales con Hallazgos Clínicos y Plan de Tratamiento</h4>
              <p>Detalle de patologías activas detectadas por caras, diagnósticos y procedimientos propuestos.</p>
            </div>
          </div>

          {activeFindingsList.length === 0 ? (
            <div className="empty" style={{ padding: '36px 20px', background: 'var(--surface-2)', borderRadius: '12px' }}>
              <Icon name="check" size="lg" />
              <p style={{ marginTop: '8px', fontWeight: 600 }}>No se registran piezas con patologías activas pendientes.</p>
              <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>
                La dentición del paciente se encuentra en estado íntegro o completamente rehabilitada.
              </span>
            </div>
          ) : (
            <div className="table-wrap" style={{ border: '1px solid var(--border)', borderRadius: '12px', overflow: 'hidden' }}>
              <table className="pf-table">
                <thead>
                  <tr>
                    <th style={{ width: '190px' }}>Pieza Dental (FDI)</th>
                    <th style={{ width: '140px' }}>Diagnóstico / Estado</th>
                    <th>Caras / Región Afectada</th>
                    <th>Tratamiento Clínico Sugerido</th>
                    <th style={{ width: '110px', textAlign: 'right' }}>Arancel Est.</th>
                    <th style={{ width: '100px', textAlign: 'center' }}>Estado</th>
                    <th style={{ width: '120px', textAlign: 'center' }}>Acción</th>
                  </tr>
                </thead>
                <tbody>
                  {activeFindingsList.map((item) => (
                    <tr key={`${item.pieza}-${item.tipoCondicion}`}>
                      <td>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                          <span
                            style={{
                              display: 'inline-flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              width: '32px',
                              height: '32px',
                              borderRadius: '8px',
                              background: 'var(--surface-2)',
                              border: '1px solid var(--border)',
                              fontWeight: 800,
                              fontSize: '14px',
                              color: 'var(--primary)',
                            }}
                          >
                            {item.pieza}
                          </span>
                          <div>
                            <div style={{ fontWeight: 700, fontSize: '13px' }}>{item.nombre}</div>
                            <div style={{ fontSize: '11px', color: 'var(--text-muted)' }}>FDI #{item.pieza}</div>
                          </div>
                        </div>
                      </td>
                      <td>
                        <span
                          className={`badge ${
                            item.tipoCondicion === 'Caries' || item.tipoCondicion === 'Fractura'
                              ? 'danger'
                              : item.tipoCondicion === 'Obturada'
                              ? 'ok'
                              : item.tipoCondicion === 'Endodoncia' || item.tipoCondicion === 'Corona dental'
                              ? 'primary'
                              : 'neutral'
                          }`}
                        >
                          {item.tipoCondicion}
                        </span>
                      </td>
                      <td>
                        <span style={{ fontWeight: 600, fontSize: '12.5px' }}>{item.caras}</span>
                      </td>
                      <td>
                        <span style={{ color: 'var(--text)' }}>{item.tratamiento}</span>
                      </td>
                      <td style={{ textAlign: 'right', fontWeight: 800, color: 'var(--text)' }}>
                        {item.costo > 0 ? formatMoney(item.costo) : 'S/ 0.00'}
                      </td>
                      <td style={{ textAlign: 'center' }}>
                        <span
                          className={`badge ${
                            item.estado === 'Realizado' ? 'ok' : item.estado === 'En curso' ? 'warn' : 'muted'
                          }`}
                        >
                          {item.estado}
                        </span>
                      </td>
                      <td style={{ textAlign: 'center' }}>
                        <button
                          type="button"
                          className="btn btn-secondary btn-xs"
                          onClick={onGoToOdontograma}
                          title="Ver este diente en el Odontograma FDI"
                        >
                          <Icon name="eye" size="sm" />
                          <span>Ver Diente</span>
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {/* VISTA 2: HISTORIAL CRONOLÓGICO & AUDITORÍA DENTAL */}
      {historiaViewMode === 'cronologico' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <div className="pf-section-intro" style={{ marginBottom: '4px', paddingBottom: '8px' }}>
            <div>
              <h4>Historial Cronológico de Cambios &amp; Auditoría Dental</h4>
              <p>Trazabilidad médico-legal de cada hallazgo, diagnóstico o intervención registrada en el odontograma.</p>
            </div>
          </div>

          <div className="pf-odonto-timeline">
            {odontoAuditLog
              .filter((item) => (auditFilter === 'all' ? true : item.accion === auditFilter))
              .map((log) => (
                <div key={log.id} className="pf-odonto-timeline-item">
                  <div className="pf-odonto-timeline-head">
                    <div className="pf-odonto-timeline-doc">
                      <Icon name="user" size="sm" />
                      <span>{log.doctor}</span>
                      <span style={{ fontSize: '11px', color: 'var(--text-muted)', fontWeight: 500 }}>
                        ({log.cop})
                      </span>
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <span className="pf-odonto-timeline-date">
                        {log.fecha} · {log.hora}
                      </span>
                      <span
                        className={`badge ${
                          log.accion === 'Tratamiento Realizado'
                            ? 'ok'
                            : log.accion === 'Diagnóstico'
                            ? 'warn'
                            : 'primary'
                        }`}
                      >
                        {log.accion}
                      </span>
                    </div>
                  </div>

                  <div>
                    <span className="pf-odonto-timeline-tooth-badge">
                      <Icon name="tooth" size="sm" />
                      <span>Pieza #{log.pieza}</span>
                      {log.caras && <span>({log.caras})</span>}
                    </span>
                    <span
                      className="badge neutral"
                      style={{ textTransform: 'capitalize', fontSize: '11px', marginRight: '6px' }}
                    >
                      {log.tipo}
                    </span>
                  </div>

                  <p className="pf-odonto-timeline-desc">{log.detalle}</p>
                </div>
              ))}
          </div>
        </div>
      )}
    </div>
  );
};

