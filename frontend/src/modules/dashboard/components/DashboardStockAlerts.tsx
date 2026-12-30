import React from 'react';
import { Icon } from '../../../shared/components/Icon';
import { ViewType } from '../../../shared/components/Sidebar';
import { Insumo } from '../../../shared/types/dental.types';

interface DashboardStockAlertsProps {
  insumos: Insumo[];
  onNavigate: (view: ViewType) => void;
  onPedirStock: (nombreInsumo?: string) => void;
}

export const DashboardStockAlerts: React.FC<DashboardStockAlertsProps> = ({
  insumos,
  onNavigate,
  onPedirStock,
}) => {
  const lowStockInsumos = insumos
    .filter(
      (item) =>
        item.estado === 'Crítico' ||
        item.estado === 'Bajo' ||
        item.stockActual <= item.stockMinimo
    )
    .sort((a, b) => {
      if (a.estado === 'Crítico' && b.estado !== 'Crítico') return -1;
      if (b.estado === 'Crítico' && a.estado !== 'Crítico') return 1;
      return a.stockActual - b.stockActual;
    })
    .slice(0, 3);

  const totalLowStockCount = insumos.filter(
    (i) => i.estado === 'Crítico' || i.estado === 'Bajo'
  ).length;

  return (
    <div className="corp-card">
      <div className="corp-card-head">
        <h3>
          <Icon name="layers" />
          <span>Control de Stock e Insumos Críticos</span>
        </h3>
        <button
          type="button"
          className="btn btn-sm btn-ghost"
          onClick={() => onNavigate('inventario')}
          title="Ir al módulo de inventario y compras"
        >
          <span>Ver inventario</span>
          <Icon name="chevron-r" size="sm" />
        </button>
      </div>

      <div style={{ padding: '10px 14px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
        {lowStockInsumos.length === 0 ? (
          <div style={{ padding: '18px 12px', textAlign: 'center', color: 'var(--text-muted)', fontSize: '12.5px' }}>
            <Icon name="check" size="md" style={{ color: 'var(--ok)', marginBottom: '4px' }} />
            <div>Todos los insumos clínicos cuentan con niveles óptimos de stock.</div>
          </div>
        ) : (
          lowStockInsumos.map((item) => (
            <div
              key={item.id}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '8px 12px',
                background: 'var(--surface-2)',
                borderRadius: '8px',
                border: '1px solid var(--border)',
                gap: '8px',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', minWidth: 0 }}>
                <span
                  className="badge"
                  style={{
                    fontSize: '10.5px',
                    fontFamily: 'var(--font-mono, monospace)',
                    flexShrink: 0,
                    padding: '2px 5px',
                  }}
                >
                  {item.codigo_insumo || item.id}
                </span>
                <div style={{ minWidth: 0 }}>
                  <div
                    style={{
                      fontWeight: 700,
                      fontSize: '12.5px',
                      color: 'var(--text)',
                      whiteSpace: 'nowrap',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                    }}
                  >
                    {item.nombre}
                  </div>
                  <div style={{ fontSize: '11px', color: 'var(--text-muted)' }}>
                    {item.categoria} · {item.ubicacion || 'Almacén Central'}
                  </div>
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexShrink: 0 }}>
                <div style={{ textAlign: 'right' }}>
                  <b
                    style={{
                      fontSize: '13px',
                      color: item.estado === 'Crítico' ? 'var(--danger)' : 'var(--warn)',
                    }}
                  >
                    {item.stockActual}
                  </b>
                  <span style={{ fontSize: '11px', color: 'var(--text-muted)' }}>
                    {' '}/ {item.stockMinimo} {item.unidad}
                  </span>
                </div>
                <span
                  className={`badge ${item.estado === 'Crítico' ? 'danger' : 'warn'}`}
                  style={{ fontSize: '10px', padding: '2px 6px' }}
                >
                  {item.estado}
                </span>
                <button
                  type="button"
                  className="btn btn-secondary btn-sm"
                  style={{
                    padding: '2px 8px',
                    fontSize: '11px',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '3px',
                  }}
                  onClick={() => onPedirStock(item.nombre)}
                  title="Pedir reposición"
                >
                  <Icon name="download" size="sm" />
                  <span>Pedir</span>
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      <div className="corp-agenda-footer">
        <div className="agenda-footer-left">
          <span className="dot-pulse-warn" />
          <span style={{ fontSize: '12.5px' }}>
            <b>{totalLowStockCount} materiales</b> con stock bajo en clínica
          </span>
        </div>
        <div className="agenda-footer-right">
          <button
            type="button"
            className="btn btn-sm btn-primary"
            onClick={() => onNavigate('inventario')}
          >
            <Icon name="layers" size="sm" />
            <span>Gestionar Almacén</span>
          </button>
        </div>
      </div>
    </div>
  );
};

