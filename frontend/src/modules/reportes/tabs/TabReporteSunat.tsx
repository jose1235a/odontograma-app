import React from 'react';
import { Icon } from '../../../shared/components/Icon';
import { Pagination } from '../../../shared/components/Pagination';
import { ReporteItem, formatMoney } from '../../../shared/types/dental.types';

interface TabReporteSunatProps {
  filteredSunat: ReporteItem[];
  paginatedSunat: ReporteItem[];
  totalFacturadoSunat: number;
  boletasCount: number;
  facturasCount: number;
  tipoCpeFilter: string;
  setTipoCpeFilter: (val: string) => void;
  estadoSunatFilter: string;
  setEstadoSunatFilter: (val: string) => void;
  searchSunat: string;
  setSearchSunat: (val: string) => void;
  pageSunat: number;
  setPageSunat: (page: number) => void;
  pageSizeSunat: number;
  setPageSizeSunat: (size: number) => void;
  onExportExcel: () => void;
}

export const TabReporteSunat: React.FC<TabReporteSunatProps> = ({
  filteredSunat,
  paginatedSunat,
  totalFacturadoSunat,
  boletasCount,
  facturasCount,
  tipoCpeFilter,
  setTipoCpeFilter,
  estadoSunatFilter,
  setEstadoSunatFilter,
  searchSunat,
  setSearchSunat,
  pageSunat,
  setPageSunat,
  pageSizeSunat,
  setPageSizeSunat,
  onExportExcel,
}) => {
  return (
    <>
      {/* 4 KPIs SUNAT */}
      <div className="reportes-kpis-grid">
        <div className="reportes-kpi-card">
          <div className="reportes-kpi-header">
            <span className="reportes-kpi-label">Total Facturado SUNAT</span>
            <div className="reportes-kpi-icon ok">
              <Icon name="file" size="sm" />
            </div>
          </div>
          <div className="reportes-kpi-val">{formatMoney(totalFacturadoSunat)}</div>
          <div className="reportes-kpi-footer positive">
            <span>Incluye IGV 18% desglosado</span>
          </div>
        </div>

        <div className="reportes-kpi-card">
          <div className="reportes-kpi-header">
            <span className="reportes-kpi-label">Boletas de Venta (B001)</span>
            <div className="reportes-kpi-icon primary">
              <Icon name="receipt" size="sm" />
            </div>
          </div>
          <div className="reportes-kpi-val">{boletasCount}</div>
          <div className="reportes-kpi-footer neutral">
            <span>Pacientes particulares DNI</span>
          </div>
        </div>

        <div className="reportes-kpi-card">
          <div className="reportes-kpi-header">
            <span className="reportes-kpi-label">Facturas Emitidas (F001)</span>
            <div className="reportes-kpi-icon purple">
              <Icon name="building" size="sm" />
            </div>
          </div>
          <div className="reportes-kpi-val">{facturasCount}</div>
          <div className="reportes-kpi-footer positive">
            <span>Empresas con RUC 20</span>
          </div>
        </div>

        <div className="reportes-kpi-card">
          <div className="reportes-kpi-header">
            <span className="reportes-kpi-label">Certificado Tributario</span>
            <div className="reportes-kpi-icon ok">
              <Icon name="shield" size="sm" />
            </div>
          </div>
          <div className="reportes-kpi-val" style={{ fontSize: '18px', color: 'var(--ok)' }}>
            Vigente (2027)
          </div>
          <div className="reportes-kpi-footer positive">
            <span>RENIEC PSE Homologado</span>
          </div>
        </div>
      </div>

      {/* Filtros Tab 2 */}
      <div className="reportes-filter-panel card">
        <div className="reportes-filter-row secondary">
          <div className="search-wrap" style={{ flex: 1.5 }}>
            <Icon name="search" size="sm" />
            <input
              className="input input-sm"
              placeholder="Buscar por comprobante (B001-XXXX), paciente, RUC o razón social..."
              value={searchSunat}
              onChange={(e) => {
                setSearchSunat(e.target.value);
                setPageSunat(1);
              }}
            />
            {searchSunat && (
              <button className="clear-btn" onClick={() => setSearchSunat('')}>
                <Icon name="x" size="xs" />
              </button>
            )}
          </div>

          <div className="selects-cluster">
            <select
              className="select select-sm"
              value={tipoCpeFilter}
              onChange={(e) => {
                setTipoCpeFilter(e.target.value);
                setPageSunat(1);
              }}
            >
              <option value="todos">Todos los Tipos de CPE</option>
              <option value="boleta">Boletas Electrónicas (B001)</option>
              <option value="factura">Facturas Electrónicas (F001)</option>
              <option value="recibo">Recibos de Cobro Interno</option>
            </select>

            <select
              className="select select-sm"
              value={estadoSunatFilter}
              onChange={(e) => {
                setEstadoSunatFilter(e.target.value);
                setPageSunat(1);
              }}
            >
              <option value="todos">Todos los Estados SUNAT</option>
              <option value="Aceptado por SUNAT">Aceptado por SUNAT (Con CDR)</option>
              <option value="Pendiente de Envío">Pendiente de Envío</option>
              <option value="Rechazado">Rechazado</option>
            </select>
          </div>

          <button
            type="button"
            className="btn btn-secondary btn-sm export-btn"
            onClick={onExportExcel}
            title="Descargar Registro de Ventas en formato oficial SUNAT"
          >
            <Icon name="download" size="xs" />
            <span>Exportar Registro Ventas</span>
          </button>
        </div>
      </div>

      {/* Tabla de Resultados Tab 2 */}
      <div className="card reportes-table-card">
        <div className="table-responsive">
          <table className="data reportes-table">
            <thead>
              <tr>
                <th>Fecha Emisión</th>
                <th>Serie y Correlativo</th>
                <th>Receptor / Razón Social</th>
                <th style={{ textAlign: 'right' }}>Base Imponible</th>
                <th style={{ textAlign: 'right' }}>IGV (18%)</th>
                <th style={{ textAlign: 'right' }}>Total CPE</th>
                <th>Estado SUNAT</th>
                <th>CDR / Hash OSE</th>
              </tr>
            </thead>
            <tbody>
              {paginatedSunat.length === 0 ? (
                <tr>
                  <td colSpan={8} style={{ textAlign: 'center', padding: '40px', color: 'var(--text-muted)' }}>
                    No se encontraron comprobantes electrónicos con los criterios seleccionados.
                  </td>
                </tr>
              ) : (
                paginatedSunat.map((r, idx) => {
                  const base = r.m / 1.18;
                  const igv = r.m - base;

                  return (
                    <tr key={idx}>
                      <td>
                        <div className="date-time-cell">
                          <span className="date">{r.f}</span>
                          <span className="time">{r.h}</span>
                        </div>
                      </td>
                      <td>
                        <div className="comp-cell">
                          <b className="comp-nro" style={{ color: 'var(--primary-2)' }}>{r.nro}</b>
                          <span className="comp-tipo">{r.comp}</span>
                        </div>
                      </td>
                      <td>
                        <div className="paciente-cell">
                          <b>{r.razon_social || r.pac}</b>
                          {r.ruc_cliente ? (
                            <span className="ruc-sub">RUC: {r.ruc_cliente}</span>
                          ) : (
                            <span className="ruc-sub" style={{ color: 'var(--text-muted)' }}>DNI Registrado</span>
                          )}
                        </div>
                      </td>
                      <td style={{ textAlign: 'right' }}>
                        <span className="amount-cell" style={{ fontWeight: 500, fontSize: '13px' }}>
                          {formatMoney(base)}
                        </span>
                      </td>
                      <td style={{ textAlign: 'right' }}>
                        <span className="amount-cell" style={{ fontWeight: 500, fontSize: '13px', color: 'var(--text-muted)' }}>
                          {formatMoney(igv)}
                        </span>
                      </td>
                      <td style={{ textAlign: 'right' }}>
                        <b className="amount-cell" style={{ fontSize: '14px', color: 'var(--text)' }}>
                          {formatMoney(r.m)}
                        </b>
                      </td>
                      <td>
                        <span className="badge ok" style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', fontSize: '11px' }}>
                          <Icon name="check" size="xs" />
                          <span>{r.estado_sunat || 'Aceptado por SUNAT'}</span>
                        </span>
                      </td>
                      <td>
                        <span className="hash-code" title={r.hash_cpe || '9a4f21b7c89e2'}>
                          {r.hash_cpe ? r.hash_cpe.slice(0, 10) + '...' : '9a4f21b7c8...'}
                        </span>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
            <tfoot>
              <tr className="table-total-row">
                <td colSpan={5} style={{ textAlign: 'right' }}>
                  Total Facturación Electrónica:
                </td>
                <td style={{ textAlign: 'right' }}>{formatMoney(totalFacturadoSunat)}</td>
                <td colSpan={2} />
              </tr>
            </tfoot>
          </table>
        </div>

        {/* Paginación Reutilizable Tab 2 */}
        {filteredSunat.length > 0 && (
          <Pagination
            currentPage={pageSunat}
            totalItems={filteredSunat.length}
            pageSize={pageSizeSunat}
            onPageChange={setPageSunat}
            onPageSizeChange={setPageSizeSunat}
            pageSizeOptions={[6, 12]}
            labelSingular="comprobante"
            labelPlural="comprobantes"
          />
        )}
      </div>
    </>
  );
};

