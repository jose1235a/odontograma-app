import React from 'react';
import { Icon } from '../../../shared/components/Icon';
import { Tenant } from '../../../shared/types/dental.types';
import { FilterEstadoEspecialidad, ViewModeEspecialidad } from '../types/especialidades.types';

interface EspecialidadesToolbarProps {
  search: string;
  onSearchChange: (value: string) => void;
  selectedTenantFilter: string;
  onTenantFilterChange: (tenantId: string) => void;
  filterEstado: FilterEstadoEspecialidad;
  onFilterEstadoChange: (estado: FilterEstadoEspecialidad) => void;
  viewMode: ViewModeEspecialidad;
  onViewModeChange: (mode: ViewModeEspecialidad) => void;
  activeTenant: Tenant;
  tenants: Tenant[];
  totalEsps: number;
  totalActivas: number;
}

export const EspecialidadesToolbar: React.FC<EspecialidadesToolbarProps> = ({
  search,
  onSearchChange,
  selectedTenantFilter,
  onTenantFilterChange,
  filterEstado,
  onFilterEstadoChange,
  viewMode,
  onViewModeChange,
  activeTenant,
  tenants,
  totalEsps,
  totalActivas,
}) => {
  return (
    <div
      className="card card-pad"
      style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: '12px',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flex: 1, minWidth: '280px' }}>
        <div style={{ position: 'relative', flex: 1 }}>
          <span style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }}>
            <Icon name="search" size="sm" />
          </span>
          <input
            type="text"
            className="input"
            style={{ paddingLeft: '36px' }}
            placeholder="Buscar por especialidad, sigla (ORT, IMP, REH) o consultorio..."
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
          />
        </div>

        {search && (
          <button className="btn btn-ghost btn-sm" onClick={() => onSearchChange('')}>
            <Icon name="x" size="sm" />
          </button>
        )}
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
        {/* Selector de Sede */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          <Icon name="building" size="sm" style={{ color: 'var(--primary-2)' }} />
          <select
            className="select"
            style={{ width: 'auto', minWidth: '200px' }}
            value={selectedTenantFilter}
            onChange={(e) => onTenantFilterChange(e.target.value)}
          >
            <option value="active">Sede Activa ({activeTenant.nombreCorto || 'Surco'})</option>
            <option value="all">Todas las Sedes (Consolidado)</option>
            {tenants.map((t) => (
              <option key={t.id} value={t.id}>
                {t.nombre}
              </option>
            ))}
          </select>
        </div>

        {/* Segmented Control de Estado */}
        <div className="theme-toggle-wrap" role="group">
          <button
            type="button"
            className={`theme-opt ${filterEstado === 'todos' ? 'active' : ''}`}
            onClick={() => onFilterEstadoChange('todos')}
          >
            <span>Todas ({totalEsps})</span>
          </button>
          <button
            type="button"
            className={`theme-opt ${filterEstado === 'activas' ? 'active' : ''}`}
            onClick={() => onFilterEstadoChange('activas')}
          >
            <span>Activas ({totalActivas})</span>
          </button>
          <button
            type="button"
            className={`theme-opt ${filterEstado === 'inactivas' ? 'active' : ''}`}
            onClick={() => onFilterEstadoChange('inactivas')}
          >
            <span>Pausadas ({totalEsps - totalActivas})</span>
          </button>
        </div>

        {/* Selector de Modo de Vista: Tarjetas vs Tablas */}
        <div className="theme-toggle-wrap" role="group">
          <button
            type="button"
            className={`theme-opt ${viewMode === 'cards' ? 'active' : ''}`}
            onClick={() => onViewModeChange('cards')}
            title="Vista en Tarjetas (Cards)"
          >
            <Icon name="grid" size="sm" />
            <span>Cards</span>
          </button>
          <button
            type="button"
            className={`theme-opt ${viewMode === 'tablas' ? 'active' : ''}`}
            onClick={() => onViewModeChange('tablas')}
            title="Vista en Tabla (Tablas)"
          >
            <Icon name="list" size="sm" />
            <span>Tablas</span>
          </button>
        </div>
      </div>
    </div>
  );
};

