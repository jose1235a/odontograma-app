import React from 'react';
import { Icon } from '../../../shared/components/Icon';
import { Pagination } from '../../../shared/components/Pagination';
import { formatMoney } from '../../../shared/types/dental.types';
import { ComisionItem } from '../types/reportes.types';

interface TabReporteComisionesProps {
  comisionesList: ComisionItem[];
  paginatedComisiones: ComisionItem[];
  totalProduccionClinica: number;
  totalComisionesALiquidar: number;
  periodoComisiones: string;
  setPeriodoComisiones: (val: string) => void;
  pageComisiones: number;
  setPageComisiones: (page: number) => void;
  pageSizeComisiones: number;
  setPageSizeComisiones: (size: number) => void;
  onExportExcel: () => void;
  onShowToast?: (msg: string, type?: 'ok' | 'warn' | 'err') => void;
}

export const TabReporteComisiones: React.FC<TabReporteComisionesProps> = ({
  comisionesList,
  paginatedComisiones,
  totalProduccionClinica,
  totalComisionesALiquidar,
  periodoComisiones,
  setPeriodoComisiones,
  pageComisiones,
  setPageComisiones,
  pageSizeComisiones,
  setPageSizeComisiones,
  onExportExcel,
  onShowToast,
}) => {
  const doctoresConProduccion = comisionesList.filter((c) => c.produccionBruta > 0).length;
  const margenClinica = Math.max(0, totalProduccionClinica - totalComisionesALiquidar);

  return (
    <>
      {/* 4 KPIs de Comisiones */}
      <div className="reportes-kpis-grid">
        <div className="reportes-kpi-card">
          <div className="reportes-kpi-header">
            <span className="reportes-kpi-label">Producción Clínica Total</span>
            <div className="reportes-kpi-icon primary">
              <Icon name="dollar" size="sm" />
            </div>
          </div>
          <div className="reportes-kpi-val">{formatMoney(totalProduccionClinica)}</div>
          <div className="reportes-kpi-footer neutral">
            <span>Facturado por staff médico</span>
          </div>
        </div>

        <div className="reportes-kpi-card">
          <div className="reportes-kpi-header">
            <span className="reportes-kpi-label">Total Comisiones a Liquidar</span>
            <div className="reportes-kpi-icon warn">
              <Icon name="activity" size="sm" />
            </div>
          </div>
          <div className="reportes-kpi-val" style={{ color: 'var(--warn)' }}>
            {formatMoney(totalComisionesALiquidar)}
          </div>
          <div className="reportes-kpi-footer neutral">
            <span>Honorarios netos calculados</span>
          </div>
        </div>

        <div className="reportes-kpi-card">
          <div className="reportes-kpi-header">
            <span className="reportes-kpi-label">Odontólogos con Producción</span>
            <div className="reportes-kpi-icon ok">
              <Icon name="user" size="sm" />
            </div>
          </div>
          <div className="reportes-kpi-val">{doctoresConProduccion}</div>
          <div className="reportes-kpi-footer positive">
            <span>De {comisionesList.length} especialistas activos</span>
          </div>
        </div>

        <div className="reportes-kpi-card">
          <div className="reportes-kpi-header">
            <span className="reportes-kpi-label">Margen Bruto de la Clínica</span>
            <div className="reportes-kpi-icon purple">
              <Icon name="check" size="sm" />
            </div>
          </div>
          <div className="reportes-kpi-val" style={{ color: 'var(--primary)' }}>
            {formatMoney(margenClinica)}
          </div>
          <div className="reportes-kpi-footer positive">
            <span>Retención institucional</span>
          </div>
        </div>
      </div>

      {/* Filtros Tab 4 */}
      <div className="reportes-filter-panel card">
        <div className="reportes-filter-row secondary">
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span style={{ fontSize: '13px', fontWeight: 600, color: 'var(--text-muted)' }}>
              Periodo de Liquidación:
            </span>
            <select
              className="select select-sm"
              value={periodoComisiones}
              onChange={(e) => {
                setPeriodoComisiones(e.target.value);
                setPageComisiones(1);
              }}
            >
              <option value="Octubre 2026">Octubre 2026 (Mes en Curso)</option>
              <option value="Setiembre 2026">Setiembre 2026</option>
              <option value="Agosto 2026">Agosto 2026</option>
            </select>
          </div>

          <div style={{ flex: 1 }} />

          <button
            type="button"
            className="btn btn-secondary btn-sm export-btn"
            onClick={onExportExcel}
            title="Descargar liquidación de comisiones en Excel"
          >
            <Icon name="download" size="xs" />
            <span>Exportar Comisiones Excel</span>
          </button>
        </div>
      </div>

      {/* Tabla de Resultados Tab 4 */}
      <div className="card reportes-table-card">
        <div className="table-responsive">
          <table className="data reportes-table">
            <thead>
              <tr>
                <th>Odontólogo Especialista</th>
                <th>Especialidad Clínica</th>
                <th style={{ textAlign: 'center' }}>Atenciones</th>
                <th style={{ textAlign: 'right' }}>Producción Bruta</th>
                <th style={{ textAlign: 'center' }}>% Comisión</th>
                <th style={{ textAlign: 'right' }}>Comisión Neta a Pagar</th>
                <th>Estado de Liquidación</th>
                <th style={{ textAlign: 'center' }}>Acción</th>
              </tr>
            </thead>
            <tbody>
              {paginatedComisiones.length === 0 ? (
                <tr>
                  <td colSpan={8} style={{ textAlign: 'center', padding: '40px', color: 'var(--text-muted)' }}>
                    No se encontraron especialistas registrados para liquidar comisiones.
                  </td>
                </tr>
              ) : (
                paginatedComisiones.map((c) => (
                  <tr key={c.id}>
                    <td>
                      <div className="paciente-cell">
                        <b>{c.nombre}</b>
                        <span className="ruc-sub">Colegiatura: {c.cop}</span>
                      </div>
                    </td>
                    <td>
                      <span className="doc-pill">{c.esp}</span>
                    </td>
                    <td style={{ textAlign: 'center' }}>
                      <span className="badge" style={{ fontSize: '11px', padding: '2px 7px' }}>
                        {c.atencionesCount} citas
                      </span>
                    </td>
                    <td style={{ textAlign: 'right' }}>
                      <span className="amount-cell" style={{ fontWeight: 500, fontSize: '13px' }}>
                        {formatMoney(c.produccionBruta)}
                      </span>
                    </td>
                    <td style={{ textAlign: 'center' }}>
                      <span className="comision-badge">{c.pctComision}%</span>
                    </td>
                    <td style={{ textAlign: 'right' }}>
                      <b
                        className="amount-cell"
                        style={{
                          fontSize: '14.5px',
                          color: c.comisionNeta > 0 ? 'var(--ok)' : 'var(--text-muted)',
                        }}
                      >
                        {formatMoney(c.comisionNeta)}
                      </b>
                    </td>
                    <td>
                      <span
                        className={`badge ${c.produccionBruta > 0 ? 'ok' : 'muted'}`}
                        style={{ fontSize: '11px' }}
                      >
                        {c.estado}
                      </span>
                    </td>
                    <td style={{ textAlign: 'center' }}>
                      <button
                        type="button"
                        className="btn btn-secondary btn-sm"
                        style={{ padding: '3px 8px', fontSize: '11px', display: 'inline-flex', alignItems: 'center', gap: '4px' }}
                        disabled={c.comisionNeta === 0}
                        onClick={() => {
                          onShowToast?.(`Comprobante de retención y pago generado para ${c.nombre} por ${formatMoney(c.comisionNeta)}`, 'ok');
                        }}
                        title="Generar recibo de liquidación"
                      >
                        <Icon name="file" size="xs" />
                        <span>Liquidar</span>
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
            <tfoot>
              <tr className="table-total-row">
                <td colSpan={3} style={{ textAlign: 'right' }}>
                  Total General a Liquidar:
                </td>
                <td style={{ textAlign: 'right' }}>{formatMoney(totalProduccionClinica)}</td>
                <td />
                <td style={{ textAlign: 'right', color: 'var(--ok)' }}>
                  {formatMoney(totalComisionesALiquidar)}
                </td>
                <td colSpan={2} />
              </tr>
            </tfoot>
          </table>
        </div>

        {/* Paginación Reutilizable Tab 4 */}
        {comisionesList.length > 0 && (
          <Pagination
            currentPage={pageComisiones}
            totalItems={comisionesList.length}
            pageSize={pageSizeComisiones}
            onPageChange={setPageComisiones}
            onPageSizeChange={setPageSizeComisiones}
            pageSizeOptions={[6, 12]}
            labelSingular="odontólogo"
            labelPlural="odontólogos"
          />
        )}
      </div>
    </>
  );
};

