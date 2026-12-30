import React from 'react';
import { Icon } from '../../../shared/components/Icon';
import { Pagination } from '../../../shared/components/Pagination';
import { ReporteItem, formatMoney } from '../../../shared/types/dental.types';
import '../CajaModule.css';
import '../CajaMovimientos.css';

interface CajaMovimientosViewProps {
  search: string;
  onSearchChange: (value: string) => void;
  methodFilter: string;
  onMethodFilterChange: (method: string) => void;
  filteredTransactions: ReporteItem[];
  paginatedTransactions: ReporteItem[];
  totalIngresos: number;
  currentPage: number;
  pageSize: number;
  onPageChange: (page: number) => void;
  onPageSizeChange: (size: number) => void;
}

export const CajaMovimientosView: React.FC<CajaMovimientosViewProps> = ({
  search,
  onSearchChange,
  methodFilter,
  onMethodFilterChange,
  filteredTransactions,
  paginatedTransactions,
  totalIngresos,
  currentPage,
  pageSize,
  onPageChange,
  onPageSizeChange,
}) => {
  return (
    <>
      {/* Filtros de Movimientos */}
      <div className="card card-pad" style={{ display: 'flex', gap: '14px', alignItems: 'center', flexWrap: 'wrap' }}>
        <div className="search" style={{ flex: 1, minWidth: '240px' }}>
          <Icon name="search" size="sm" />
          <input
            className="input"
            placeholder="Buscar por paciente, número de comprobante o concepto..."
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
          />
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <span style={{ fontSize: '13px', fontWeight: 600, color: 'var(--text-muted)' }}>Método de pago:</span>
          <select
            className="select"
            style={{ width: 'auto', minWidth: '170px' }}
            value={methodFilter}
            onChange={(e) => onMethodFilterChange(e.target.value)}
          >
            <option value="todos">Todos los métodos</option>
            <option value="Efectivo">Efectivo</option>
            <option value="Tarjeta">Tarjeta</option>
            <option value="Yape / Plin">Yape / Plin</option>
            <option value="Transferencia">Transferencia</option>
          </select>
        </div>
      </div>

      {/* Tabla de Movimientos Recientes */}
      <div className="card">
        <div className="card-head">
          <h3>
            <Icon name="clock" />
            <span>Movimientos de hoy (24/10/2026)</span>
          </h3>
          <span className="sub">{filteredTransactions.length} registros</span>
        </div>
        <div className="table-wrap">
          <table className="data">
            <thead>
              <tr>
                <th>Hora</th>
                <th>Comprobante</th>
                <th>Paciente</th>
                <th>Concepto / Procedimiento</th>
                <th>Método de Pago</th>
                <th>Estado SUNAT</th>
                <th>Estado</th>
                <th style={{ textAlign: 'right' }}>Monto</th>
              </tr>
            </thead>
            <tbody>
              {paginatedTransactions.map((r, idx) => (
                <tr key={idx}>
                  <td>
                    <span className="time-pill" style={{ fontSize: '11.5px', padding: '3px 7px' }}>
                      {r.h}
                    </span>
                  </td>
                  <td>
                    <div>
                      <b style={{ color: 'var(--text)' }}>{r.nro}</b>
                      <span className="sub" style={{ display: 'block' }}>{r.comp}</span>
                    </div>
                  </td>
                  <td>
                    <span style={{ fontWeight: 600 }}>{r.pac}</span>
                    {r.ruc_cliente && (
                      <div style={{ fontSize: '11px', color: 'var(--primary)', marginTop: '2px' }}>
                        RUC: {r.ruc_cliente} {r.razon_social ? `— ${r.razon_social}` : ''}
                      </div>
                    )}
                  </td>
                  <td>{r.con}</td>
                  <td>
                    <span className="badge" style={{ fontSize: '11px' }}>{r.met}</span>
                    {r.referencia_operacion && (
                      <div style={{ fontSize: '10px', color: 'var(--text-muted)', marginTop: '2px' }}>
                        Ref: {r.referencia_operacion}
                      </div>
                    )}
                  </td>
                  <td>
                    <div style={{ display: 'inline-flex', alignItems: 'center', gap: '5px' }}>
                      <span
                        className="badge ok"
                        style={{ fontSize: '11px', display: 'inline-flex', alignItems: 'center', gap: '4px' }}
                        title={r.hash_cpe ? `Hash SUNAT: ${r.hash_cpe}` : 'Comprobante electrónico validado en OSE'}
                      >
                        <Icon name="check" size="sm" />
                        <span>Aceptado CDR</span>
                      </span>
                    </div>
                  </td>
                  <td>
                    <span className="badge ok">{r.est}</span>
                  </td>
                  <td style={{ textAlign: 'right', fontWeight: 800, fontSize: '14px' }}>
                    {formatMoney(r.m)}
                  </td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr style={{ background: 'var(--surface-2)', fontWeight: 800 }}>
                <td colSpan={7} style={{ textAlign: 'right', padding: '14px 16px' }}>
                  Total en Caja del Turno:
                </td>
                <td style={{ textAlign: 'right', padding: '14px 16px', color: 'var(--primary-2)', fontSize: '16px' }}>
                  {formatMoney(totalIngresos)}
                </td>
              </tr>
            </tfoot>
          </table>
        </div>

        {/* Paginación Reutilizable del Diario de Caja */}
        {filteredTransactions.length > 0 && (
          <Pagination
            currentPage={currentPage}
            totalItems={filteredTransactions.length}
            pageSize={pageSize}
            onPageChange={onPageChange}
            onPageSizeChange={onPageSizeChange}
            pageSizeOptions={[6, 12]}
            labelSingular="movimiento"
            labelPlural="movimientos"
          />
        )}
      </div>
    </>
  );
};

