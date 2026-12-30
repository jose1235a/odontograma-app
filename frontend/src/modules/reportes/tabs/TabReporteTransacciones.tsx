import React from 'react';
import { Icon } from '../../../shared/components/Icon';
import { Pagination } from '../../../shared/components/Pagination';
import { Doctor, ReporteItem, Tenant, formatMoney } from '../../../shared/types/dental.types';
import { DatePreset } from '../types/reportes.types';

interface TabReporteTransaccionesProps {
  filteredTransacciones: ReporteItem[];
  paginatedTransacciones: ReporteItem[];
  totalRecaudado: number;
  ticketPromedio: number;
  numTransacciones: number;
  totalDigital: number;
  pctDigital: number;
  preset: DatePreset;
  onApplyPreset: (preset: DatePreset) => void;
  dateFrom: string;
  setDateFrom: (val: string) => void;
  dateTo: string;
  setDateTo: (val: string) => void;
  docFilter: string;
  setDocFilter: (val: string) => void;
  methodFilter: string;
  setMethodFilter: (val: string) => void;
  compFilterTx: string;
  setCompFilterTx: (val: string) => void;
  searchTx: string;
  setSearchTx: (val: string) => void;
  pageTx: number;
  setPageTx: (page: number) => void;
  pageSizeTx: number;
  setPageSizeTx: (size: number) => void;
  doctors: Doctor[];
  activeTenant: Tenant;
  onExportExcel: () => void;
}

export const TabReporteTransacciones: React.FC<TabReporteTransaccionesProps> = ({
  filteredTransacciones,
  paginatedTransacciones,
  totalRecaudado,
  ticketPromedio,
  numTransacciones,
  totalDigital,
  pctDigital,
  preset,
  onApplyPreset,
  dateFrom,
  setDateFrom,
  dateTo,
  setDateTo,
  docFilter,
  setDocFilter,
  methodFilter,
  setMethodFilter,
  compFilterTx,
  setCompFilterTx,
  searchTx,
  setSearchTx,
  pageTx,
  setPageTx,
  pageSizeTx,
  setPageSizeTx,
  doctors,
  activeTenant: _activeTenant,
  onExportExcel,
}) => {
  return (
    <>
      {/* 4 KPIs de Transacciones */}
      <div className="reportes-kpis-grid">
        <div className="reportes-kpi-card">
          <div className="reportes-kpi-header">
            <span className="reportes-kpi-label">Total Recaudado</span>
            <div className="reportes-kpi-icon ok">
              <Icon name="dollar" size="sm" />
            </div>
          </div>
          <div className="reportes-kpi-val">{formatMoney(totalRecaudado)}</div>
          <div className="reportes-kpi-footer positive">
            <Icon name="check" size="xs" />
            <span>{numTransacciones} cobros validados en caja</span>
          </div>
        </div>

        <div className="reportes-kpi-card">
          <div className="reportes-kpi-header">
            <span className="reportes-kpi-label">Ticket Promedio</span>
            <div className="reportes-kpi-icon primary">
              <Icon name="activity" size="sm" />
            </div>
          </div>
          <div className="reportes-kpi-val">{formatMoney(ticketPromedio)}</div>
          <div className="reportes-kpi-footer neutral">
            <span>Por procedimiento clínico</span>
          </div>
        </div>

        <div className="reportes-kpi-card">
          <div className="reportes-kpi-header">
            <span className="reportes-kpi-label">Transacciones</span>
            <div className="reportes-kpi-icon info">
              <Icon name="receipt" size="sm" />
            </div>
          </div>
          <div className="reportes-kpi-val">{numTransacciones}</div>
          <div className="reportes-kpi-footer positive">
            <span>100% conciliado en turno</span>
          </div>
        </div>

        <div className="reportes-kpi-card">
          <div className="reportes-kpi-header">
            <span className="reportes-kpi-label">Cobros Digitales</span>
            <div className="reportes-kpi-icon purple">
              <Icon name="phone" size="sm" />
            </div>
          </div>
          <div className="reportes-kpi-val">{pctDigital.toFixed(1)}%</div>
          <div className="reportes-kpi-footer neutral">
            <span>{formatMoney(totalDigital)} vía POS y Apps</span>
          </div>
        </div>
      </div>

      {/* Barra de Filtros Avanzados Tab 1 */}
      <div className="reportes-filter-panel card">
        <div className="reportes-filter-row">
          <div className="reportes-presets">
            <button
              type="button"
              className={`preset-btn ${preset === 'todo' ? 'active' : ''}`}
              onClick={() => onApplyPreset('todo')}
            >
              Histórico Completo
            </button>
            <button
              type="button"
              className={`preset-btn ${preset === 'hoy' ? 'active' : ''}`}
              onClick={() => onApplyPreset('hoy')}
            >
              Hoy (24 Oct)
            </button>
            <button
              type="button"
              className={`preset-btn ${preset === 'esta-semana' ? 'active' : ''}`}
              onClick={() => onApplyPreset('esta-semana')}
            >
              Esta Semana
            </button>
            <button
              type="button"
              className={`preset-btn ${preset === 'semana-ant' ? 'active' : ''}`}
              onClick={() => onApplyPreset('semana-ant')}
            >
              Semana Anterior
            </button>
            <button
              type="button"
              className={`preset-btn ${preset === 'este-mes' ? 'active' : ''}`}
              onClick={() => onApplyPreset('este-mes')}
            >
              Este Mes (Octubre)
            </button>
            <button
              type="button"
              className={`preset-btn ${preset === 'mes-ant' ? 'active' : ''}`}
              onClick={() => onApplyPreset('mes-ant')}
            >
              Mes Anterior (Setiembre)
            </button>
          </div>

          <div className="reportes-date-inputs">
            <div className="date-input-wrap">
              <span>Desde:</span>
              <input
                type="date"
                className="input input-sm"
                value={dateFrom}
                onChange={(e) => {
                  setDateFrom(e.target.value);
                  setPageTx(1);
                }}
              />
            </div>
            <div className="date-input-wrap">
              <span>Hasta:</span>
              <input
                type="date"
                className="input input-sm"
                value={dateTo}
                onChange={(e) => {
                  setDateTo(e.target.value);
                  setPageTx(1);
                }}
              />
            </div>
          </div>
        </div>

        <div className="reportes-filter-row secondary">
          <div className="reportes-search-actions-row">
            <div className="search-wrap">
              <Icon name="search" size="sm" />
              <input
                className="input input-sm"
                placeholder="Buscar por paciente, número de serie o tratamiento..."
                value={searchTx}
                onChange={(e) => {
                  setSearchTx(e.target.value);
                  setPageTx(1);
                }}
              />
              {searchTx && (
                <button className="clear-btn" onClick={() => setSearchTx('')}>
                  <Icon name="x" size="xs" />
                </button>
              )}
            </div>

            <button
              type="button"
              className="btn btn-secondary btn-sm export-btn"
              onClick={onExportExcel}
              title="Descargar datos filtrados en formato CSV"
            >
              <Icon name="download" size="xs" />
              <span>Exportar CSV</span>
            </button>
          </div>

          <div className="reportes-selects-row">
            <select
              className="select select-sm"
              value={docFilter}
              onChange={(e) => {
                setDocFilter(e.target.value);
                setPageTx(1);
              }}
            >
              <option value="todos">Todos los Especialistas</option>
              {doctors.map((d) => (
                <option key={d.id} value={d.id}>
                  {d.nombre} ({d.esp})
                </option>
              ))}
            </select>

            <select
              className="select select-sm"
              value={methodFilter}
              onChange={(e) => {
                setMethodFilter(e.target.value);
                setPageTx(1);
              }}
            >
              <option value="todos">Todos los Métodos de Pago</option>
              <option value="Efectivo">Efectivo Físico</option>
              <option value="Tarjeta">Tarjeta de Débito / Crédito</option>
              <option value="Yape / Plin">Billeteras Móviles (Yape / Plin)</option>
              <option value="Transferencia">Transferencia Bancaria BCP/BBVA</option>
            </select>

            <select
              className="select select-sm"
              value={compFilterTx}
              onChange={(e) => {
                setCompFilterTx(e.target.value);
                setPageTx(1);
              }}
            >
              <option value="todos">Todos los Comprobantes</option>
              <option value="boleta">Boletas de Venta (B001)</option>
              <option value="factura">Facturas Electrónicas (F001)</option>
              <option value="recibo">Recibos Simples de Caja</option>
            </select>
          </div>
        </div>
      </div>

      {/* Tabla de Resultados Tab 1 */}
      <div className="card reportes-table-card">
        <div className="table-responsive">
          <table className="data reportes-table">
            <thead>
              <tr>
                <th>Fecha & Hora</th>
                <th>Comprobante</th>
                <th>Paciente</th>
                <th>Tratamiento / Concepto</th>
                <th>Especialista</th>
                <th>Método de Pago</th>
                <th>Estado</th>
                <th style={{ textAlign: 'right' }}>Monto (S/.)</th>
              </tr>
            </thead>
            <tbody>
              {paginatedTransacciones.length === 0 ? (
                <tr>
                  <td colSpan={8} style={{ textAlign: 'center', padding: '40px', color: 'var(--text-muted)' }}>
                    No se encontraron transacciones con los filtros seleccionados.
                  </td>
                </tr>
              ) : (
                paginatedTransacciones.map((r, idx) => (
                  <tr key={idx}>
                    <td>
                      <div className="date-time-cell">
                        <span className="date">{r.f}</span>
                        <span className="time">{r.h}</span>
                      </div>
                    </td>
                    <td>
                      <div className="comp-cell">
                        <b className="comp-nro">{r.nro}</b>
                        <span className="comp-tipo">{r.comp}</span>
                      </div>
                    </td>
                    <td>
                      <div className="paciente-cell">
                        <b>{r.pac}</b>
                        {r.ruc_cliente && <span className="ruc-sub">RUC: {r.ruc_cliente}</span>}
                      </div>
                    </td>
                    <td>
                      <span className="concepto-text">{r.con}</span>
                    </td>
                    <td>
                      <span className="doc-pill">{r.doc}</span>
                    </td>
                    <td>
                      <span className={`method-pill ${r.met.toLowerCase().replace(/[^a-z]/g, '')}`}>
                        {r.met}
                      </span>
                    </td>
                    <td>
                      <span className="badge ok">{r.est}</span>
                    </td>
                    <td style={{ textAlign: 'right' }}>
                      <b className="amount-cell">{formatMoney(r.m)}</b>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
            <tfoot>
              <tr className="table-total-row">
                <td colSpan={7} style={{ textAlign: 'right' }}>
                  Subtotal Transacciones Filtradas:
                </td>
                <td style={{ textAlign: 'right' }}>{formatMoney(totalRecaudado)}</td>
              </tr>
            </tfoot>
          </table>
        </div>

        {/* Paginación Reutilizable Tab 1 */}
        {filteredTransacciones.length > 0 && (
          <Pagination
            currentPage={pageTx}
            totalItems={filteredTransacciones.length}
            pageSize={pageSizeTx}
            onPageChange={setPageTx}
            onPageSizeChange={setPageSizeTx}
            pageSizeOptions={[6, 12]}
            labelSingular="transacción"
            labelPlural="transacciones"
          />
        )}
      </div>
    </>
  );
};

