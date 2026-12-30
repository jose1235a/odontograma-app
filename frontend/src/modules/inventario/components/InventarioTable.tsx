import React from 'react';
import { Icon } from '../../../shared/components/Icon';
import { Pagination } from '../../../shared/components/Pagination';
import { Insumo } from '../../../shared/types/dental.types';

interface InventarioTableProps {
  paginatedInsumos: Insumo[];
  totalFilteredCount: number;
  currentPage: number;
  pageSize: number;
  setCurrentPage: (page: number) => void;
  setPageSize: (size: number) => void;
  onOpenAjuste: (item: Insumo) => void;
}

export const InventarioTable: React.FC<InventarioTableProps> = ({
  paginatedInsumos,
  totalFilteredCount,
  currentPage,
  pageSize,
  setCurrentPage,
  setPageSize,
  onOpenAjuste,
}) => {
  return (
    <div className="card mt">
      <div className="table-wrap">
        <table className="data inventario-table">
          <thead>
            <tr>
              <th className="col-code">Código</th>
              <th className="col-insumo">Insumo / Material Clínico</th>
              <th className="col-cat">Categoría</th>
              <th className="col-num">Stock Actual</th>
              <th className="col-num">Stock Mínimo</th>
              <th className="col-unit">Unidad</th>
              <th className="col-loc">Ubicación en Clínica</th>
              <th className="col-price">Precio Venta (S/)</th>
              <th className="col-status">Estado</th>
              <th className="col-actions">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {paginatedInsumos.map((item) => (
              <tr key={item.id}>
                <td className="col-code">
                  <span
                    className="badge"
                    style={{
                      fontSize: '10.5px',
                      fontFamily: 'var(--font-mono, monospace)',
                      padding: '2px 5px',
                    }}
                  >
                    {item.codigo_insumo || item.id}
                  </span>
                </td>
                <td className="col-insumo">
                  <b style={{ color: 'var(--text)', fontSize: '12.5px' }}>{item.nombre}</b>
                  <div style={{ display: 'flex', gap: '6px', alignItems: 'center', marginTop: '3px', flexWrap: 'wrap' }}>
                    {item.lote && (
                      <span style={{ fontSize: '10.5px', color: 'var(--text-muted)' }}>
                        Lote: <code style={{ fontFamily: 'var(--font-mono)' }}>{item.lote}</code>
                      </span>
                    )}
                    {item.fechaVencimiento && (
                      <span
                        className="badge"
                        style={{
                          fontSize: '10px',
                          padding: '1px 5px',
                          background: item.fechaVencimiento < '2026-12-31' ? 'var(--warn-soft)' : 'var(--surface-2)',
                          color: item.fechaVencimiento < '2026-12-31' ? 'var(--warn)' : 'var(--text-muted)',
                          border: '1px solid var(--border)',
                        }}
                        title="Fecha de vencimiento controlada bajo D.S. 016-2011-SA (DIGEMID)"
                      >
                        Vence: {item.fechaVencimiento}
                      </span>
                    )}
                  </div>
                </td>
                <td className="col-cat">
                  <span className="sub" style={{ fontSize: '11.5px' }}>
                    {item.categoria}
                  </span>
                </td>
                <td className="col-num">
                  <b
                    style={{
                      fontSize: '13px',
                      color:
                        item.estado === 'Crítico'
                          ? 'var(--danger)'
                          : item.estado === 'Bajo'
                          ? 'var(--warn)'
                          : 'var(--text)',
                    }}
                  >
                    {item.stockActual}
                  </b>
                </td>
                <td className="col-num">
                  <span style={{ fontSize: '12px' }}>{item.stockMinimo}</span>
                </td>
                <td className="col-unit">
                  <span className="sub" style={{ fontSize: '11.5px' }}>
                    {item.unidad}
                  </span>
                </td>
                <td className="col-loc">
                  <span
                    style={{ fontSize: '11.5px', color: 'var(--text)', display: 'inline-flex', alignItems: 'center', gap: '4px' }}
                    title={item.ubicacion || 'Almacén Central'}
                  >
                    <Icon name="pin" size="xs" style={{ color: 'var(--text-muted)' }} />
                    <span>{item.ubicacion || 'Almacén Central'}</span>
                  </span>
                </td>
                <td className="col-price">
                  <b style={{ color: 'var(--ok)', fontSize: '12px' }}>
                    {item.precioVenta ? `S/ ${item.precioVenta.toFixed(2)}` : 'S/ 0.00'}
                  </b>
                </td>
                <td className="col-status">
                  <span
                    className={`badge ${
                      item.estado === 'Crítico'
                        ? 'danger'
                        : item.estado === 'Bajo'
                        ? 'warn'
                        : 'ok'
                    }`}
                    style={{ fontSize: '10.5px', padding: '2px 6px' }}
                  >
                    {item.estado}
                  </span>
                </td>
                <td className="col-actions">
                  <div className="stock-actions-cell">
                    <button
                      type="button"
                      className="stock-btn-reponer"
                      style={{
                        background: 'var(--ok-soft)',
                        color: 'var(--ok)',
                        border: '1px solid var(--ok)',
                        padding: '6px 14px',
                        borderRadius: '7px',
                        fontWeight: 700,
                        fontSize: '12px',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '6px',
                        cursor: 'pointer',
                      }}
                      onClick={() => onOpenAjuste(item)}
                      title="Ingresar o recargar stock de materiales"
                    >
                      <Icon name="plus" size="xs" />
                      <span>Ingresar Stock</span>
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {totalFilteredCount > 0 && (
        <Pagination
          currentPage={currentPage}
          totalItems={totalFilteredCount}
          pageSize={pageSize}
          onPageChange={setCurrentPage}
          onPageSizeChange={setPageSize}
          pageSizeOptions={[6, 12]}
          labelSingular="insumo"
          labelPlural="insumos"
        />
      )}
    </div>
  );
};

