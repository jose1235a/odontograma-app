import React, { useState, useMemo, useEffect } from 'react';
import { Icon } from '../../../shared/components/Icon';
import { OdontoAuditItem, TOOTH_NAMES } from '../types/odontograma.types';

interface OdontogramaAuditTableProps {
  logs: OdontoAuditItem[];
  selectedTooth: number;
  onSelectTooth: (tooth: number) => void;
}

export const OdontogramaAuditTable: React.FC<OdontogramaAuditTableProps> = ({
  logs,
  selectedTooth,
  onSelectTooth,
}) => {
  // Estados de Filtros
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [filterAccion, setFilterAccion] = useState<string>('todas');
  const [filterTipo, setFilterTipo] = useState<string>('todas');
  const [filterTooth, setFilterTooth] = useState<string>('todas');

  // Estados de Paginación
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [pageSize, setPageSize] = useState<number>(5);

  // Lista de piezas dentales únicas registradas en el historial de auditoría
  const uniqueTeeth = useMemo(() => {
    const set = new Set<number>();
    logs.forEach((item) => {
      if (item.pieza) set.add(item.pieza);
    });
    return Array.from(set).sort((a, b) => a - b);
  }, [logs]);

  // Verificar si hay algún filtro activo
  const hasActiveFilters = useMemo(() => {
    return (
      searchTerm.trim() !== '' ||
      filterAccion !== 'todas' ||
      filterTipo !== 'todas' ||
      filterTooth !== 'todas'
    );
  }, [searchTerm, filterAccion, filterTipo, filterTooth]);

  // Restablecer a página 1 cuando los filtros o el tamaño de página cambien
  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm, filterAccion, filterTipo, filterTooth, pageSize]);

  // Manejador para limpiar todos los filtros
  const handleResetFilters = () => {
    setSearchTerm('');
    setFilterAccion('todas');
    setFilterTipo('todas');
    setFilterTooth('todas');
  };

  // Filtrado de registros
  const filteredLogs = useMemo(() => {
    return logs.filter((log) => {
      // Filtro por Tipo de Acción
      if (filterAccion !== 'todas' && log.accion !== filterAccion) {
        return false;
      }

      // Filtro por Hallazgo / Condición
      if (filterTipo !== 'todas' && log.tipo !== filterTipo) {
        return false;
      }

      // Filtro por Pieza Dental
      if (filterTooth === 'current') {
        if (log.pieza !== selectedTooth) return false;
      } else if (filterTooth !== 'todas') {
        const num = parseInt(filterTooth, 10);
        if (!isNaN(num) && log.pieza !== num) return false;
      }

      // Filtro por Búsqueda de Texto Libre
      if (searchTerm.trim() !== '') {
        const q = searchTerm.toLowerCase().trim();
        const toothName = (TOOTH_NAMES[log.pieza] || '').toLowerCase();
        const toothStr = `#${log.pieza}`.toLowerCase();
        const matches =
          (log.detalle && log.detalle.toLowerCase().includes(q)) ||
          (log.doctor && log.doctor.toLowerCase().includes(q)) ||
          (log.cop && log.cop.toLowerCase().includes(q)) ||
          (log.accion && log.accion.toLowerCase().includes(q)) ||
          (log.tipo && log.tipo.toLowerCase().includes(q)) ||
          toothName.includes(q) ||
          toothStr.includes(q) ||
          String(log.pieza).includes(q);

        if (!matches) return false;
      }

      return true;
    });
  }, [logs, filterAccion, filterTipo, filterTooth, selectedTooth, searchTerm]);

  // Cálculos de Paginación
  const totalPages = Math.max(1, Math.ceil(filteredLogs.length / pageSize));
  const safeCurrentPage = Math.min(Math.max(1, currentPage), totalPages);
  const startIndex = (safeCurrentPage - 1) * pageSize;
  const endIndex = Math.min(startIndex + pageSize, filteredLogs.length);
  const paginatedLogs = filteredLogs.slice(startIndex, endIndex);

  // Generador de números de página inteligente
  const pageNumbers = useMemo(() => {
    if (totalPages <= 7) {
      return Array.from({ length: totalPages }, (_, i) => i + 1);
    }
    const pages: (number | string)[] = [];
    pages.push(1);
    if (safeCurrentPage > 3) pages.push('...');
    const start = Math.max(2, safeCurrentPage - 1);
    const end = Math.min(totalPages - 1, safeCurrentPage + 1);
    for (let i = start; i <= end; i++) {
      pages.push(i);
    }
    if (safeCurrentPage < totalPages - 2) pages.push('...');
    pages.push(totalPages);
    return pages;
  }, [totalPages, safeCurrentPage]);

  const renderCondBadge = (tipo: string) => {
    switch (tipo) {
      case 'caries':
        return <span className="badge danger" style={{ fontSize: '11px' }}>Caries Dental</span>;
      case 'obtur':
        return <span className="badge info" style={{ fontSize: '11px' }}>Obturación (Resina)</span>;
      case 'sellante':
        return <span className="badge ok" style={{ fontSize: '11px' }}>Sellante Preventivo</span>;
      case 'fractura':
        return <span className="badge warn" style={{ fontSize: '11px' }}>Fractura Dental</span>;
      case 'endo':
        return <span className="badge purple" style={{ fontSize: '11px' }}>Endodoncia</span>;
      case 'corona':
        return <span className="badge gold" style={{ fontSize: '11px' }}>Corona Protésica</span>;
      case 'implante':
        return <span className="badge teal" style={{ fontSize: '11px' }}>Implante Dental</span>;
      case 'ausente':
        return <span className="badge danger" style={{ fontSize: '11px' }}>Pieza Ausente</span>;
      case 'sano':
      default:
        return <span className="badge" style={{ fontSize: '11px' }}>Sano / Restaurado</span>;
    }
  };

  return (
    <div className="odo-box odo-treatment-full-box">
      {/* Cabecera del Módulo de Auditoría */}
      <div className="odo-box-head">
        <div className="odo-box-title">
          <Icon name="activity" size="sm" style={{ color: 'var(--primary)' }} />
          <span>Historial de Cambios &amp; Trazabilidad del Odontograma</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <span className="badge" style={{ fontSize: '12px' }}>
            {filteredLogs.length} modificación{filteredLogs.length !== 1 ? 'es' : ''} auditada{filteredLogs.length !== 1 ? 's' : ''}
          </span>
        </div>
      </div>

      {/* Barra de Filtros y Búsqueda */}
      <div className="odo-audit-filter-bar">
        {/* Buscador de texto */}
        <div className="odo-audit-search-wrap">
          <span className="odo-audit-search-icon">
            <Icon name="search" size="xs" />
          </span>
          <input
            type="text"
            className="odo-audit-search-input"
            placeholder="Buscar por odontólogo, COP, hallazgo o detalle..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          {searchTerm && (
            <button
              type="button"
              className="odo-audit-search-clear"
              onClick={() => setSearchTerm('')}
              title="Borrar texto de búsqueda"
            >
              <Icon name="x" size="xs" />
            </button>
          )}
        </div>

        {/* Filtro: Tipo de Acción */}
        <div className="odo-audit-select-group">
          <label htmlFor="odo-filter-accion" className="odo-audit-select-label">Acción:</label>
          <select
            id="odo-filter-accion"
            className="odo-audit-select"
            value={filterAccion}
            onChange={(e) => setFilterAccion(e.target.value)}
          >
            <option value="todas">Todas las acciones</option>
            <option value="Diagnóstico">Diagnóstico</option>
            <option value="Tratamiento Realizado">Tratamiento Realizado</option>
            <option value="Eliminación">Eliminación</option>
            <option value="Planificado">Planificado</option>
          </select>
        </div>

        {/* Filtro: Hallazgo Clínico */}
        <div className="odo-audit-select-group">
          <label htmlFor="odo-filter-tipo" className="odo-audit-select-label">Hallazgo:</label>
          <select
            id="odo-filter-tipo"
            className="odo-audit-select"
            value={filterTipo}
            onChange={(e) => setFilterTipo(e.target.value)}
          >
            <option value="todas">Todos los hallazgos</option>
            <option value="caries">Caries Dental</option>
            <option value="obtur">Obturación (Resina)</option>
            <option value="sellante">Sellante Preventivo</option>
            <option value="fractura">Fractura Dental</option>
            <option value="endo">Endodoncia</option>
            <option value="corona">Corona Protésica</option>
            <option value="implante">Implante Dental</option>
            <option value="ausente">Pieza Ausente</option>
            <option value="sano">Sano / Restaurado</option>
          </select>
        </div>

        {/* Filtro: Pieza Dental */}
        <div className="odo-audit-select-group">
          <label htmlFor="odo-filter-tooth" className="odo-audit-select-label">Pieza:</label>
          <select
            id="odo-filter-tooth"
            className="odo-audit-select"
            value={filterTooth}
            onChange={(e) => setFilterTooth(e.target.value)}
          >
            <option value="todas">Todas las piezas</option>
            {selectedTooth && (
              <option value="current">Pieza actual activa (#{selectedTooth})</option>
            )}
            {uniqueTeeth.map((toothNum) => (
              <option key={toothNum} value={String(toothNum)}>
                Pieza #{toothNum} {TOOTH_NAMES[toothNum] ? `(${TOOTH_NAMES[toothNum]})` : ''}
              </option>
            ))}
          </select>
        </div>

        {/* Botón para restablecer filtros si hay alguno activo */}
        {hasActiveFilters && (
          <button
            type="button"
            className="odo-audit-reset-btn"
            onClick={handleResetFilters}
            title="Restablecer todos los filtros"
          >
            <Icon name="refresh" size="xs" />
            <span>Limpiar filtros</span>
          </button>
        )}
      </div>

      {/* Contenido: Tabla de Registros */}
      {paginatedLogs.length > 0 ? (
        <div className="odo-treatment-table-wrap">
          <table className="table odo-treatment-table">
            <thead>
              <tr>
                <th style={{ width: '130px' }}>Fecha y Hora</th>
                <th style={{ width: '190px' }}>Pieza Dental</th>
                <th style={{ width: '150px' }}>Tipo de Acción</th>
                <th style={{ width: '160px' }}>Hallazgo / Modificación</th>
                <th>Detalle Clínico de la Intervención</th>
                <th style={{ width: '190px' }}>Profesional Odontólogo</th>
              </tr>
            </thead>
            <tbody>
              {paginatedLogs.map((log) => (
                <tr
                  key={log.id}
                  className={selectedTooth === log.pieza ? 'row-highlight' : ''}
                  onClick={() => onSelectTooth(log.pieza)}
                  style={{ cursor: 'pointer' }}
                  title={`Clic para inspeccionar la pieza #${log.pieza} en el odontograma`}
                >
                  <td>
                    <div style={{ display: 'flex', flexDirection: 'column' }}>
                      <span style={{ fontWeight: 600, fontSize: '13px' }}>{log.fecha}</span>
                      <span style={{ fontSize: '11px', color: 'var(--text-muted)' }}>{log.hora}</span>
                    </div>
                  </td>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <span className="odo-table-tooth-badge">#{log.pieza}</span>
                      <span style={{ fontSize: '12px', fontWeight: 600, color: 'var(--text)' }}>
                        {TOOTH_NAMES[log.pieza] || `Pieza #${log.pieza}`}
                      </span>
                    </div>
                  </td>
                  <td>
                    <span
                      className={`badge ${
                        log.accion === 'Tratamiento Realizado'
                          ? 'ok'
                          : log.accion === 'Diagnóstico'
                          ? 'warn'
                          : log.accion === 'Eliminación'
                          ? 'danger'
                          : 'info'
                      }`}
                      style={{ fontSize: '11px', fontWeight: 600 }}
                    >
                      {log.accion}
                    </span>
                  </td>
                  <td>{renderCondBadge(log.tipo)}</td>
                  <td>
                    <p style={{ margin: 0, fontSize: '12.5px', lineHeight: 1.4, color: 'var(--text)' }}>
                      {log.detalle}
                    </p>
                  </td>
                  <td>
                    <div style={{ display: 'flex', flexDirection: 'column' }}>
                      <span style={{ fontSize: '12.5px', fontWeight: 600 }}>{log.doctor}</span>
                      <span style={{ fontSize: '11px', color: 'var(--text-muted)' }}>{log.cop}</span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : logs.length > 0 ? (
        /* Caso: Hay registros pero ninguno coincide con los filtros aplicados */
        <div className="odo-empty-state">
          <Icon name="search" size="lg" style={{ color: 'var(--text-muted)', marginBottom: '8px' }} />
          <h4>Sin Coincidencias</h4>
          <p>No se encontraron registros que coincidan con los filtros seleccionados.</p>
          <button
            type="button"
            className="odo-audit-reset-btn"
            onClick={handleResetFilters}
            style={{ marginTop: '12px' }}
          >
            <Icon name="refresh" size="xs" />
            <span>Restablecer Filtros</span>
          </button>
        </div>
      ) : (
        /* Caso: No hay registros en el historial */
        <div className="odo-empty-state">
          <Icon name="check" size="lg" style={{ color: 'var(--ok)', marginBottom: '8px' }} />
          <h4>Sin Modificaciones Registradas</h4>
          <p>Aún no se han guardado modificaciones históricas en este odontograma clínico.</p>
        </div>
      )}

      {/* Barra de Paginación */}
      {filteredLogs.length > 0 && (
        <div className="odo-audit-pagination-footer">
          <div className="odo-audit-pagination-info">
            <span className="odo-audit-total-count">
              Mostrando {startIndex + 1} - {endIndex} de {filteredLogs.length} registro{filteredLogs.length !== 1 ? 's' : ''}
            </span>
            {filteredLogs.length !== logs.length && (
              <span className="odo-audit-filtered-note">
                (filtrado de {logs.length} en total)
              </span>
            )}
            <div className="odo-audit-pagesize-wrap">
              <label htmlFor="odo-pagesize-select" className="odo-audit-select-label">
                Filas:
              </label>
              <select
                id="odo-pagesize-select"
                className="odo-audit-select"
                value={pageSize}
                onChange={(e) => setPageSize(Number(e.target.value))}
                style={{ height: '30px', padding: '0 8px' }}
              >
                <option value={5}>5 por pág.</option>
                <option value={10}>10 por pág.</option>
                <option value={20}>20 por pág.</option>
                <option value={50}>50 por pág.</option>
              </select>
            </div>
          </div>

          <div className="odo-audit-pagination-actions">
            <button
              type="button"
              className="odo-audit-page-btn"
              onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
              disabled={safeCurrentPage <= 1}
              title="Página anterior"
            >
              <Icon name="chevron-l" size="xs" />
              <span>Anterior</span>
            </button>

            {pageNumbers.map((p, idx) =>
              p === '...' ? (
                <span key={`ellipsis-${idx}`} className="odo-audit-page-num ellipsis">
                  ...
                </span>
              ) : (
                <button
                  key={`page-${p}`}
                  type="button"
                  className={`odo-audit-page-num ${safeCurrentPage === p ? 'active' : ''}`}
                  onClick={() => setCurrentPage(Number(p))}
                  title={`Ir a página ${p}`}
                >
                  {p}
                </button>
              )
            )}

            <button
              type="button"
              className="odo-audit-page-btn"
              onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
              disabled={safeCurrentPage >= totalPages}
              title="Página siguiente"
            >
              <span>Siguiente</span>
              <Icon name="chevron-r" size="xs" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
