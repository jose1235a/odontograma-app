import React from 'react';
import { Icon } from '../../../shared/components/Icon';
import { Doctor } from '../../../shared/types/dental.types';
import { AgendaViewMode } from '../types/agenda.types';

export interface AgendaToolbarProps {
  fechaAgenda: string;
  setFechaAgenda: (val: string) => void;
  formattedDateDisplay: string;
  changeDateByDays: (days: number) => void;
  setToday: () => void;
  viewMode: AgendaViewMode;
  setViewMode: (mode: AgendaViewMode) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  showAllSedes: boolean;
  setShowAllSedes: (show: boolean) => void;
  activeTenant: { id: string; nombre: string; nombreCorto?: string };
  selectedDoc: string;
  setSelectedDoc: (docId: string) => void;
  doctors: Doctor[];
  selectedEstado: string;
  setSelectedEstado: (estado: string) => void;
}

export const AgendaToolbar: React.FC<AgendaToolbarProps> = ({
  fechaAgenda,
  setFechaAgenda,
  formattedDateDisplay,
  changeDateByDays,
  setToday,
  viewMode,
  setViewMode,
  searchQuery,
  setSearchQuery,
  showAllSedes,
  setShowAllSedes,
  activeTenant,
  selectedDoc,
  setSelectedDoc,
  doctors,
  selectedEstado,
  setSelectedEstado,
}) => {
  return (
    <div className="agenda-toolbar card">
      <div className="agenda-toolbar-top-row">
        {/* Navegación Rápida de Fecha */}
        <div className="agenda-nav-date">
          <button
            type="button"
            className="date-nav-btn"
            title="Día anterior"
            onClick={() => changeDateByDays(-1)}
          >
            <Icon name="chevron-l" size="sm" />
          </button>

          <button
            type="button"
            className="btn btn-secondary btn-sm date-today-btn"
            onClick={setToday}
            title="Ir al día de hoy"
          >
            Hoy
          </button>

          <span className="agenda-date-display">{formattedDateDisplay}</span>

          <button
            type="button"
            className="date-nav-btn"
            title="Día siguiente"
            onClick={() => changeDateByDays(1)}
          >
            <Icon name="chevron-r" size="sm" />
          </button>

          <input
            type="date"
            className="input agenda-date-input"
            value={fechaAgenda}
            onChange={(e) => setFechaAgenda(e.target.value)}
            title="Seleccionar fecha específica"
          />
        </div>

        {/* Selector de Modo de Vista */}
        <div className="seg agenda-view-seg">
          <button
            type="button"
            className={viewMode === 'matriz' ? 'on' : ''}
            onClick={() => setViewMode('matriz')}
            title="Vista en matriz de sillones y consultorios"
          >
            <Icon name="grid" size="sm" />
            <span>Matriz de Consultorios</span>
          </button>
          <button
            type="button"
            className={viewMode === 'lista' ? 'on' : ''}
            onClick={() => setViewMode('lista')}
            title="Vista en lista cronológica"
          >
            <Icon name="list" size="sm" />
            <span>Lista Cronológica</span>
          </button>
          <button
            type="button"
            className={viewMode === 'ocupacion' ? 'on' : ''}
            onClick={() => setViewMode('ocupacion')}
            title="Métricas de ocupación y consultorios"
          >
            <Icon name="activity" size="sm" />
            <span>Ocupación</span>
          </button>
        </div>
      </div>

      {/* Fila Inferior: Buscador en tiempo real y Filtros Rápidos */}
      <div className="agenda-toolbar-bottom-row">
        <div className="agenda-search-box">
          <Icon name="search" size="sm" className="search-icon" />
          <input
            type="text"
            className="input input-sm agenda-search-input"
            placeholder="Buscar cita por paciente, HC, tratamiento o box..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          {searchQuery && (
            <button
              type="button"
              className="search-clear-btn"
              onClick={() => setSearchQuery('')}
              title="Limpiar búsqueda"
            >
              <Icon name="x" size="sm" />
            </button>
          )}
        </div>

        <div className="agenda-filters-cluster">
          {/* Filtro Multi-Sede / Clínica */}
          <div className="agenda-filter-select-wrapper">
            <Icon name="building" size="sm" className="filter-select-ic" />
            <select
              className="select select-sm agenda-filter-select"
              value={showAllSedes ? 'todas' : activeTenant.id}
              onChange={(e) => setShowAllSedes(e.target.value === 'todas')}
              title="Filtrar agenda por sede física"
            >
              <option value={activeTenant.id}>
                Sede: {activeTenant.nombreCorto || activeTenant.nombre}
              </option>
              <option value="todas">Todas las Sedes (Consolidado)</option>
            </select>
          </div>

          {/* Filtro por Profesional */}
          <div className="agenda-filter-select-wrapper">
            <Icon name="user" size="sm" className="filter-select-ic" />
            <select
              className="select select-sm agenda-filter-select"
              value={selectedDoc}
              onChange={(e) => setSelectedDoc(e.target.value)}
            >
              <option value="todos">Todos los profesionales ({doctors.length})</option>
              {doctors.map((d) => (
                <option key={d.id} value={d.id}>
                  {d.nombre} — {d.esp}
                </option>
              ))}
            </select>
          </div>

          {/* Filtro por Estado */}
          <div className="agenda-filter-select-wrapper">
            <Icon name="check" size="sm" className="filter-select-ic" />
            <select
              className="select select-sm agenda-filter-select"
              value={selectedEstado}
              onChange={(e) => setSelectedEstado(e.target.value)}
            >
              <option value="todos">Todos los estados</option>
              <option value="Realizada">Realizadas</option>
              <option value="Confirmada">Confirmadas</option>
              <option value="Por confirmar">Por confirmar</option>
              <option value="Cancelada">Canceladas</option>
            </select>
          </div>
        </div>
      </div>
    </div>
  );
};

