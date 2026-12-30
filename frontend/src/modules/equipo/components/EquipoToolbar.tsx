import React from 'react';
import { Icon } from '../../../shared/components/Icon';
import { Doctor, Tenant } from '../../../shared/types/dental.types';
import { EquipoViewMode } from '../types/equipo.types';

interface EquipoToolbarProps {
  search: string;
  onSearchChange: (value: string) => void;
  selectedEsp: string;
  onSelectedEspChange: (value: string) => void;
  selectedSede: string;
  onSelectedSedeChange: (value: string) => void;
  viewMode: EquipoViewMode;
  onViewModeChange: (mode: EquipoViewMode) => void;
  doctors: Doctor[];
  specialties: string[];
  tenants: Tenant[];
}

export const EquipoToolbar: React.FC<EquipoToolbarProps> = ({
  search,
  onSearchChange,
  selectedEsp,
  onSelectedEspChange,
  selectedSede,
  onSelectedSedeChange,
  viewMode,
  onViewModeChange,
  doctors,
  specialties,
  tenants,
}) => {
  return (
    <div className="doc-filter-panel card">
      <div className="equipo-filter-controls-row">
        <div className="doc-search-wrapper">
          <Icon name="search" size="sm" />
          <input
            className="input doc-search-input"
            placeholder="Buscar por especialista, especialidad clínica, COP o sillón asignado..."
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
          />
          {search && (
            <button className="doc-clear-btn" onClick={() => onSearchChange('')}>
              <Icon name="x" size="sm" />
            </button>
          )}
        </div>

        {/* Caja de Opciones para filtrar por Especialidad */}
        <div className="doc-specialty-select-wrapper">
          <Icon name="tag" size="sm" className="doc-select-tag-icon" />
          <select
            className="select doc-specialty-select"
            value={selectedEsp}
            onChange={(e) => onSelectedEspChange(e.target.value)}
            title="Filtrar por especialidad clínica"
          >
            <option value="all">Todas las Especialidades ({doctors.length})</option>
            {specialties
              .filter((esp) => esp !== 'all')
              .map((esp) => {
                const count = doctors.filter((d) => d.esp === esp).length;
                return (
                  <option key={esp} value={esp}>
                    {esp} ({count})
                  </option>
                );
              })}
          </select>
          {selectedEsp !== 'all' && (
            <button
              type="button"
              className="doc-reset-select-btn"
              onClick={() => onSelectedEspChange('all')}
              title="Limpiar filtro de especialidad"
            >
              <Icon name="x" size="sm" />
            </button>
          )}
        </div>

        {/* Caja de Opciones para filtrar por Sede / Sucursal */}
        <div className="doc-specialty-select-wrapper">
          <Icon name="building" size="sm" className="doc-select-tag-icon" />
          <select
            className="select doc-specialty-select"
            value={selectedSede}
            onChange={(e) => onSelectedSedeChange(e.target.value)}
            title="Filtrar por sede o sucursal"
          >
            <option value="all">Todas las Sedes ({doctors.length})</option>
            {tenants.map((t) => {
              const count = doctors.filter((d) => d.tenantId === t.id).length;
              return (
                <option key={t.id} value={t.id}>
                  {t.nombreCorto || t.nombre} ({count})
                </option>
              );
            })}
          </select>
          {selectedSede !== 'all' && (
            <button
              type="button"
              className="doc-reset-select-btn"
              onClick={() => onSelectedSedeChange('all')}
              title="Limpiar filtro de sede"
            >
              <Icon name="x" size="sm" />
            </button>
          )}
        </div>

        <div className="equipo-view-seg">
          <button
            type="button"
            className={viewMode === 'list' ? 'active' : ''}
            onClick={() => onViewModeChange('list')}
            title="Vista en Listado"
          >
            <Icon name="list" size="sm" />
            <span>Listado</span>
          </button>
          <button
            type="button"
            className={viewMode === 'cards' ? 'active' : ''}
            onClick={() => onViewModeChange('cards')}
            title="Vista en Tarjetas"
          >
            <Icon name="grid" size="sm" />
            <span>Tarjetas</span>
          </button>
        </div>
      </div>
    </div>
  );
};

