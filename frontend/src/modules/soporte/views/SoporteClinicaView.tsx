import React from 'react';
import { Icon } from '../../../shared/components/Icon';
import { TicketSoporte } from '../types/soporte.types';
import { SoporteClinicaHero } from '../components/SoporteClinicaHero';
import { SoporteTicketsTIView } from '../components/SoporteTicketsTIView';

interface SoporteClinicaViewProps {
  onOpenModalTi: () => void;
  abiertosCount: number;
  resueltosCount: number;
  search: string;
  setSearch: (s: string) => void;
  filterEstado: string;
  setFilterEstado: (f: string) => void;
  filterCategoria: string;
  setFilterCategoria: (c: string) => void;
  filteredTickets: TicketSoporte[];
  totalTicketsCount: number;
  onOpenLibroReclamaciones?: () => void;
}

export const SoporteClinicaView: React.FC<SoporteClinicaViewProps> = ({
  onOpenModalTi,
  onOpenLibroReclamaciones,
  abiertosCount,
  resueltosCount,
  search,
  setSearch,
  filterEstado,
  setFilterEstado,
  filterCategoria,
  setFilterCategoria,
  filteredTickets,
  totalTicketsCount,
}) => {
  return (
    <>
      {/* Banner Principal & KPIs de Soporte TI */}
      <SoporteClinicaHero
        onOpenModalTi={onOpenModalTi}
        onOpenLibroReclamaciones={onOpenLibroReclamaciones}
        abiertosCount={abiertosCount}
        resueltosCount={resueltosCount}
      />

      {/* Barra de Filtros y Búsqueda de Tickets de la Empresa */}
      <div className="soporte-filter-bar" style={{ marginTop: '16px' }}>
        <div className="soporte-filter-info">
          <Icon name="clipboard" size="sm" style={{ color: 'var(--primary)' }} />
          <span className="soporte-filter-title">Tickets de Soporte TI:</span>
          <span className="badge badge-info">{totalTicketsCount} total</span>
        </div>

        {/* Buscador y Filtros */}
        <div className="soporte-filters-cluster">
          <div className="soporte-search-box">
            <Icon name="search" size="sm" />
            <input
              type="text"
              placeholder="Buscar por asunto, solicitante o código..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            {search && (
              <button
                type="button"
                className="soporte-search-clear"
                onClick={() => setSearch('')}
                title="Limpiar búsqueda"
              >
                <Icon name="x" size="xs" />
              </button>
            )}
          </div>

          <select
            className="select select-sm soporte-select"
            value={filterCategoria}
            onChange={(e) => setFilterCategoria(e.target.value)}
          >
            <option value="todas">Todas las Categorías</option>
            <option value="Sistema / Software">Sistema / Software</option>
            <option value="Agenda">Agenda</option>
            <option value="Odontograma">Odontograma</option>
            <option value="Caja y Facturación">Caja y Facturación</option>
            <option value="Hardware / Impresoras">Hardware / Impresoras</option>
            <option value="Acceso y Cuentas">Acceso y Cuentas</option>
            <option value="Base de Datos">Base de Datos</option>
          </select>

          <select
            className="select select-sm soporte-select"
            value={filterEstado}
            onChange={(e) => setFilterEstado(e.target.value)}
          >
            <option value="todos">Todos los Estados</option>
            <option value="Abierto">Abierto</option>
            <option value="En Proceso">En Proceso</option>
            <option value="Resuelto">Resuelto</option>
            <option value="Cerrado">Cerrado</option>
          </select>
        </div>
      </div>

      {/* Lista de Tickets TI y Canales Oficiales B2B */}
      <div style={{ marginTop: '12px' }}>
        <SoporteTicketsTIView filteredTickets={filteredTickets} />
      </div>
    </>
  );
};
