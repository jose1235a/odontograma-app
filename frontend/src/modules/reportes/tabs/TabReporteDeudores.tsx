import React from 'react';
import { Icon } from '../../../shared/components/Icon';
import { Pagination } from '../../../shared/components/Pagination';
import { formatMoney } from '../../../shared/types/dental.types';
import { DebtorRecord } from '../types/reportes.types';

interface TabReporteDeudoresProps {
  filteredDeudores: DebtorRecord[];
  paginatedDeudores: DebtorRecord[];
  totalCarteraPendiente: number;
  numDeudores: number;
  pctRecuperado: number;
  filtroMorosidad: string;
  setFiltroMorosidad: (val: string) => void;
  searchDeudor: string;
  setSearchDeudor: (val: string) => void;
  pageDeudores: number;
  setPageDeudores: (page: number) => void;
  pageSizeDeudores: number;
  setPageSizeDeudores: (size: number) => void;
  onExportExcel: () => void;
  onNavigate?: (view: any) => void;
  onShowToast?: (msg: string, type?: 'ok' | 'warn' | 'err') => void;
}

export const TabReporteDeudores: React.FC<TabReporteDeudoresProps> = ({
  filteredDeudores,
  paginatedDeudores,
  totalCarteraPendiente,
  numDeudores,
  pctRecuperado,
  filtroMorosidad,
  setFiltroMorosidad,
  searchDeudor,
  setSearchDeudor,
  pageDeudores,
  setPageDeudores,
  pageSizeDeudores,
  setPageSizeDeudores,
  onExportExcel,
  onNavigate,
  onShowToast,
}) => {
  return (
    <>
      {/* 4 KPIs de Deudores */}
      <div className="reportes-kpis-grid">
        <div className="reportes-kpi-card">
          <div className="reportes-kpi-header">
            <span className="reportes-kpi-label">Cartera por Cobrar</span>
            <div className="reportes-kpi-icon warn">
              <Icon name="dollar" size="sm" />
            </div>
          </div>
          <div className="reportes-kpi-val" style={{ color: 'var(--warn)' }}>
            {formatMoney(totalCarteraPendiente)}
          </div>
          <div className="reportes-kpi-footer negative">
            <span>Saldos de tratamientos en curso</span>
          </div>
        </div>

        <div className="reportes-kpi-card">
          <div className="reportes-kpi-header">
            <span className="reportes-kpi-label">Deudores Activos</span>
            <div className="reportes-kpi-icon primary">
              <Icon name="users" size="sm" />
            </div>
          </div>
          <div className="reportes-kpi-val">{numDeudores}</div>
          <div className="reportes-kpi-footer neutral">
            <span>Pacientes con cuotas vencidas o pendientes</span>
          </div>
        </div>

        <div className="reportes-kpi-card">
          <div className="reportes-kpi-header">
            <span className="reportes-kpi-label">Tasa de Recuperación</span>
            <div className="reportes-kpi-icon ok">
              <Icon name="check" size="sm" />
            </div>
          </div>
          <div className="reportes-kpi-val">{pctRecuperado.toFixed(1)}%</div>
          <div className="reportes-kpi-footer positive">
            <span>Del valor presupuestado recaudado</span>
          </div>
        </div>

        <div className="reportes-kpi-card">
          <div className="reportes-kpi-header">
            <span className="reportes-kpi-label">Meta de Cobro (Mes)</span>
            <div className="reportes-kpi-icon purple">
              <Icon name="activity" size="sm" />
            </div>
          </div>
          <div className="reportes-kpi-val">S/. 12,000.00</div>
          <div className="reportes-kpi-footer neutral">
            <span>Objetivo mensual de cobranzas</span>
          </div>
        </div>
      </div>

      {/* Filtros Tab 3 */}
      <div className="reportes-filter-panel card">
        <div className="reportes-filter-row secondary">
          <div className="search-wrap" style={{ flex: 1.5 }}>
            <Icon name="search" size="sm" />
            <input
              className="input input-sm"
              placeholder="Buscar por paciente, DNI o procedimiento presupuestado..."
              value={searchDeudor}
              onChange={(e) => {
                setSearchDeudor(e.target.value);
                setPageDeudores(1);
              }}
            />
            {searchDeudor && (
              <button className="clear-btn" onClick={() => setSearchDeudor('')}>
                <Icon name="x" size="xs" />
              </button>
            )}
          </div>

          <div className="selects-cluster">
            <select
              className="select select-sm"
              value={filtroMorosidad}
              onChange={(e) => {
                setFiltroMorosidad(e.target.value);
                setPageDeudores(1);
              }}
            >
              <option value="todos">Todos los Estados de Cobranza</option>
              <option value="al-dia">Al Día (Tratamiento en curso)</option>
              <option value="por-vencer">Por Vencer (15 a 30 días)</option>
              <option value="moroso">Morosos (&gt; 30 días de retraso)</option>
            </select>
          </div>

          <button
            type="button"
            className="btn btn-secondary btn-sm export-btn"
            onClick={onExportExcel}
            title="Descargar cartera de deudores en Excel"
          >
            <Icon name="download" size="xs" />
            <span>Exportar Cartera Excel</span>
          </button>
        </div>
      </div>

      {/* Tabla de Resultados Tab 3 */}
      <div className="card reportes-table-card">
        <div className="table-responsive">
          <table className="data reportes-table">
            <thead>
              <tr>
                <th>Paciente & Contacto</th>
                <th>Tratamiento Odontológico</th>
                <th style={{ textAlign: 'right' }}>Presupuesto</th>
                <th style={{ textAlign: 'right' }}>Abono</th>
                <th style={{ textAlign: 'right' }}>Saldo Pendiente</th>
                <th>Estado de Cobro</th>
                <th style={{ textAlign: 'center' }}>Gestión de Cobranza</th>
              </tr>
            </thead>
            <tbody>
              {paginatedDeudores.length === 0 ? (
                <tr>
                  <td colSpan={7} style={{ textAlign: 'center', padding: '40px', color: 'var(--text-muted)' }}>
                    No se encontraron registros de deudores con los filtros aplicados.
                  </td>
                </tr>
              ) : (
                paginatedDeudores.map((d) => (
                  <tr key={d.id}>
                    <td>
                      <div className="paciente-cell">
                        <b>{d.nombre}</b>
                        <div className="contact-details">
                          <span>DNI {d.doc}</span>
                          <span className="dot-sep">•</span>
                          <span>{d.tel}</span>
                        </div>
                      </div>
                    </td>
                    <td>
                      <span className="concepto-text" style={{ maxWidth: '240px' }}>
                        {d.tratamiento}
                      </span>
                    </td>
                    <td style={{ textAlign: 'right' }}>
                      <span className="amount-cell" style={{ fontWeight: 500, fontSize: '13px' }}>
                        {formatMoney(d.presupuestoTotal)}
                      </span>
                    </td>
                    <td style={{ textAlign: 'right' }}>
                      <span className="amount-cell" style={{ fontWeight: 600, color: 'var(--ok)', fontSize: '13px' }}>
                        {formatMoney(d.abonoAcumulado)}
                      </span>
                    </td>
                    <td style={{ textAlign: 'right' }}>
                      <b
                        className="amount-cell"
                        style={{
                          fontSize: '14px',
                          color: d.saldoPendiente === 0 ? 'var(--text-muted)' : 'var(--warn)',
                        }}
                      >
                        {formatMoney(d.saldoPendiente)}
                      </b>
                    </td>
                    <td>
                      <div className="debt-status-cell">
                        <div className="mini-progress-track">
                          <div
                            className={`mini-progress-fill ${d.porcentajeCubierto >= 80 ? 'ok' : d.porcentajeCubierto >= 40 ? 'warn' : 'danger'}`}
                            style={{ width: `${d.porcentajeCubierto}%` }}
                          />
                        </div>
                        <div className="mini-progress-meta">
                          <span>{d.porcentajeCubierto.toFixed(0)}% pagado</span>
                          <span
                            className={`badge ${d.nivel === 'al-dia' ? 'ok' : d.nivel === 'por-vencer' ? 'warn' : 'danger'}`}
                            style={{ fontSize: '10px', padding: '1px 6px' }}
                          >
                            {d.nivel === 'al-dia' ? 'Al día' : d.nivel === 'por-vencer' ? `${d.diasAtraso}d vcto.` : `${d.diasAtraso}d mora`}
                          </span>
                        </div>
                      </div>
                    </td>
                    <td style={{ textAlign: 'center' }}>
                      <div style={{ display: 'inline-flex', gap: '6px', alignItems: 'center' }}>
                        <button
                          type="button"
                          className="btn btn-secondary btn-sm"
                          style={{ padding: '3px 8px', fontSize: '11px', display: 'inline-flex', alignItems: 'center', gap: '4px' }}
                          onClick={() => {
                            onShowToast?.(`Recordatorio de pago enviado por WhatsApp a ${d.nombre} (${d.tel})`, 'ok');
                          }}
                          title="Enviar recordatorio formal por WhatsApp"
                        >
                          <Icon name="phone" size="xs" />
                          <span>Cobrar WhatsApp</span>
                        </button>
                        {onNavigate && (
                          <button
                            type="button"
                            className="btn btn-secondary btn-sm"
                            style={{ padding: '3px 6px' }}
                            onClick={() => onNavigate('caja')}
                            title="Ir a Caja para registrar abono"
                          >
                            <Icon name="card" size="xs" />
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
            <tfoot>
              <tr className="table-total-row">
                <td colSpan={4} style={{ textAlign: 'right' }}>
                  Total Cartera Pendiente de Cobro:
                </td>
                <td style={{ textAlign: 'right' }}>{formatMoney(totalCarteraPendiente)}</td>
                <td colSpan={2} />
              </tr>
            </tfoot>
          </table>
        </div>

        {/* Paginación Reutilizable Tab 3 */}
        {filteredDeudores.length > 0 && (
          <Pagination
            currentPage={pageDeudores}
            totalItems={filteredDeudores.length}
            pageSize={pageSizeDeudores}
            onPageChange={setPageDeudores}
            onPageSizeChange={setPageSizeDeudores}
            pageSizeOptions={[6, 12]}
            labelSingular="deudor"
            labelPlural="deudores"
          />
        )}
      </div>
    </>
  );
};

