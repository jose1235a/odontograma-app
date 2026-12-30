import React from 'react';
import { Icon } from '../../../shared/components/Icon';
import { TratamientoSortOption, TratamientoViewMode } from '../types/tratamientos.types';

export interface TratamientosToolbarProps {
  search: string;
  onSearchChange: (val: string) => void;
  onClearSearch: () => void;
  categoriaFilter: string;
  onCategoriaFilterChange: (val: string) => void;
  categorias: string[];
  categoryCounts: Record<string, number>;
  totalProcedimientos: number;
  sortBy: TratamientoSortOption;
  onSortChange: (val: TratamientoSortOption) => void;
  viewMode: TratamientoViewMode;
  onViewModeChange: (val: TratamientoViewMode) => void;
}

export const TratamientosToolbar: React.FC<TratamientosToolbarProps> = ({
  search,
  onSearchChange,
  onClearSearch,
  categoriaFilter,
  onCategoriaFilterChange,
  categorias,
  categoryCounts,
  totalProcedimientos,
  sortBy,
  onSortChange,
  viewMode,
  onViewModeChange,
}) => {
  return (
    <div className="tratamientos-toolbar-card">
      <div className="toolbar-search-box">
        <Icon name="search" size="sm" className="toolbar-search-icon" />
        <input
          type="text"
          className="input toolbar-search-input"
          placeholder="Buscar por código (ej. T-005), nombre de procedimiento o especialidad..."
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
        />
        {search && (
          <button
            type="button"
            className="search-clear-btn"
            onClick={onClearSearch}
            title="Borrar búsqueda"
          >
            <Icon name="x" size="sm" />
          </button>
        )}
      </div>

      <div className="toolbar-controls-cluster">
        {/* Combobox de Especialidades Odontológicas */}
        <div className="toolbar-select-wrap">
          <Icon name="layers" size="sm" className="toolbar-select-ic" />
          <select
            className="select toolbar-sort-select"
            value={categoriaFilter}
            onChange={(e) => onCategoriaFilterChange(e.target.value)}
            title="Filtrar por Especialidad Odontológica"
          >
            <option value="todas">Todas las áreas ({totalProcedimientos})</option>
            {categorias.map((cat) => (
              <option key={cat} value={cat}>
                {cat} ({categoryCounts[cat] || 0})
              </option>
            ))}
          </select>
        </div>

        <div className="toolbar-select-wrap">
          <Icon name="filter" size="sm" className="toolbar-select-ic" />
          <select
            className="select toolbar-sort-select"
            value={sortBy}
            onChange={(e) => onSortChange(e.target.value as TratamientoSortOption)}
          >
            <option value="default">Orden por Defecto</option>
            <option value="precio-desc">Arancel: Mayor a Menor</option>
            <option value="precio-asc">Arancel: Menor a Mayor</option>
            <option value="tiempo-desc">Duración: Mayor a Menor</option>
            <option value="tiempo-asc">Duración: Menor a Mayor</option>
            <option value="nombre-asc">Nombre: A → Z</option>
          </select>
        </div>

        <div className="toolbar-view-seg">
          <button
            type="button"
            className={viewMode === 'grid' ? 'on' : ''}
            onClick={() => onViewModeChange('grid')}
            title="Vista en Tarjetas de Catálogo"
          >
            <Icon name="grid" size="sm" />
            <span>Tarjetas</span>
          </button>
          <button
            type="button"
            className={viewMode === 'tabla' ? 'on' : ''}
            onClick={() => onViewModeChange('tabla')}
            title="Vista en Tabla Clínica"
          >
            <Icon name="list" size="sm" />
            <span>Tabla</span>
          </button>
        </div>
      </div>
    </div>
  );
};

