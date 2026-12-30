import React from 'react';
import { Icon } from '../../../shared/components/Icon';
import { TenantClinic } from '../../../shared/context/TenantContext';

interface InventarioToolbarProps {
  search: string;
  setSearch: (s: string) => void;
  selectedSedeId: string;
  setSelectedSedeId: (s: string) => void;
  activeTenantNombreCorto?: string;
  tenants: TenantClinic[];
  catFilter: string;
  setCatFilter: (c: string) => void;
  categories: string[];
}

export const InventarioToolbar: React.FC<InventarioToolbarProps> = ({
  search,
  setSearch,
  selectedSedeId,
  setSelectedSedeId,
  activeTenantNombreCorto,
  tenants,
  catFilter,
  setCatFilter,
  categories,
}) => {
  return (
    <div
      className="card card-pad mt"
      style={{ display: 'flex', gap: '14px', alignItems: 'center', flexWrap: 'wrap' }}
    >
      <div className="search" style={{ flex: 1, minWidth: '240px' }}>
        <Icon name="search" size="sm" />
        <input
          className="input"
          placeholder="Buscar material o insumo por nombre..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* Filtro Multi-Sede de Inventario */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
        <span style={{ fontSize: '13px', fontWeight: 600, color: 'var(--text-muted)' }}>
          Sede / Almacén:
        </span>
        <select
          className="select"
          style={{ width: 'auto', minWidth: '190px' }}
          value={selectedSedeId}
          onChange={(e) => setSelectedSedeId(e.target.value)}
        >
          <option value="activa">Sede Activa: {activeTenantNombreCorto || 'Surco'}</option>
          <option value="todas">Todas las Sedes (Consolidado)</option>
          {tenants.map((t) => (
            <option key={t.id} value={t.id}>
              {t.nombre}
            </option>
          ))}
        </select>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
        <span style={{ fontSize: '13px', fontWeight: 600, color: 'var(--text-muted)' }}>
          Categoría:
        </span>
        <select
          className="select"
          style={{ width: 'auto', minWidth: '170px' }}
          value={catFilter}
          onChange={(e) => setCatFilter(e.target.value)}
        >
          <option value="todos">Todas las categorías</option>
          {categories.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
};

