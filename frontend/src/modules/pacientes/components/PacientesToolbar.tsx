import React from 'react';
import { Icon } from '../../../shared/components/Icon';

interface PacientesToolbarProps {
  search: string;
  setSearch: (s: string) => void;
  estadoFilter: string;
  setEstadoFilter: (e: string) => void;
  onlyFavs: boolean;
  setOnlyFavs: React.Dispatch<React.SetStateAction<boolean>>;
  countActivos: number;
  countMorosos: number;
  countInactivos: number;
  countFavs: number;
  totalPacientes: number;
  sortBy: 'nombre' | 'reciente' | 'edad' | 'mora';
  setSortBy: (s: 'nombre' | 'reciente' | 'edad' | 'mora') => void;
  viewMode: 'list' | 'cards';
  setViewMode: (v: 'list' | 'cards') => void;
  totalFiltered: number;
  tagFilter: string;
  setTagFilter: (t: string) => void;
  onResetFilters: () => void;
}

export const PacientesToolbar: React.FC<PacientesToolbarProps> = ({
  search,
  setSearch,
  estadoFilter,
  setEstadoFilter,
  onlyFavs,
  setOnlyFavs,
  countActivos,
  countMorosos,
  countInactivos,
  countFavs,
  totalPacientes,
  sortBy,
  setSortBy,
  viewMode,
  setViewMode,
  totalFiltered,
  tagFilter,
  setTagFilter,
  onResetFilters,
}) => {
  return (
    <>
      <div className="pacientes-filter-bar">
        <div className="pacientes-search-wrap">
          <Icon name="search" size="sm" style={{ color: 'var(--text-muted)' }} />
          <input
            placeholder="Buscar por nombre, DNI, teléfono, correo o dirección..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          {search && (
            <button
              onClick={() => setSearch('')}
              style={{ background: 'transparent', border: 'none', cursor: 'pointer', color: 'var(--text-muted)' }}
              title="Borrar búsqueda"
            >
              <Icon name="x" size="sm" />
            </button>
          )}
        </div>

        <div className="pacientes-chips-group">
          <button
            className={`pacientes-chip-btn ${estadoFilter === '' && !onlyFavs ? 'active' : ''}`}
            onClick={() => {
              setEstadoFilter('');
              setOnlyFavs(false);
            }}
          >
            <span>Todos ({totalPacientes})</span>
          </button>
          <button
            className={`pacientes-chip-btn ${estadoFilter === 'Activo' && !onlyFavs ? 'active' : ''}`}
            onClick={() => {
              setEstadoFilter('Activo');
              setOnlyFavs(false);
            }}
          >
            <span className="dot-active" />
            <span>Activos ({countActivos})</span>
          </button>
          <button
            className={`pacientes-chip-btn ${estadoFilter === 'Moroso' && !onlyFavs ? 'active' : ''}`}
            onClick={() => {
              setEstadoFilter('Moroso');
              setOnlyFavs(false);
            }}
          >
            <span className="dot-warn" />
            <span>En Mora ({countMorosos})</span>
          </button>
          <button
            className={`pacientes-chip-btn ${estadoFilter === 'Inactivo' && !onlyFavs ? 'active' : ''}`}
            onClick={() => {
              setEstadoFilter('Inactivo');
              setOnlyFavs(false);
            }}
          >
            <span>Inactivos ({countInactivos})</span>
          </button>
          <button
            className={`pacientes-chip-btn ${onlyFavs ? 'active' : ''}`}
            onClick={() => setOnlyFavs((prev) => !prev)}
          >
            <Icon name="star" size="sm" style={{ color: onlyFavs ? '#fff' : '#f59e0b' }} />
            <span>Favoritos ({countFavs})</span>
          </button>
        </div>

        {/* Selector de Orden y Modo de Vista */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <div className="pacientes-sort-wrap">
            <select
              className="pacientes-sort-select"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              title="Ordenar lista de pacientes"
            >
              <option value="reciente">Más Recientes (ID)</option>
              <option value="nombre">Por Nombre (A-Z)</option>
              <option value="edad">Mayor Edad</option>
              <option value="mora">En Mora Primero</option>
            </select>
          </div>

          <div className="pacientes-view-seg">
            <button
              className={viewMode === 'list' ? 'active' : ''}
              onClick={() => setViewMode('list')}
              title="Vista en Listado"
            >
              <Icon name="menu" size="sm" />
              <span>Listado</span>
            </button>
            <button
              className={viewMode === 'cards' ? 'active' : ''}
              onClick={() => setViewMode('cards')}
              title="Vista en Tarjetas"
            >
              <Icon name="grid" size="sm" />
              <span>Tarjetas</span>
            </button>
          </div>
        </div>
      </div>

      {/* Barra de Filtros Activos & Contador */}
      <div className="pacientes-active-filters-row">
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
          <span>
            Mostrando <b>{totalFiltered}</b> de <b>{totalPacientes}</b> pacientes registrados
          </span>
          {tagFilter && (
            <span className="paciente-filter-tag-chip">
              Etiqueta: #{tagFilter}
              <button onClick={() => setTagFilter('')}>
                <Icon name="x" size="sm" />
              </button>
            </span>
          )}
        </div>
        {(search || estadoFilter || onlyFavs || tagFilter || sortBy !== 'reciente') && (
          <button onClick={onResetFilters} className="pacientes-reset-btn">
            <Icon name="eraser" size="sm" />
            <span>Restablecer filtros</span>
          </button>
        )}
      </div>
    </>
  );
};
