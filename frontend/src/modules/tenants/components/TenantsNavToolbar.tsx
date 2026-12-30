import React from 'react';
import { Icon } from '../../../shared/components/Icon';
import { ActiveTab } from '../types/tenants.types';

interface TenantsNavToolbarProps {
  activeTab: ActiveTab;
  setActiveTab: (tab: ActiveTab) => void;
  tenantsCount: number;
  usersCount: number;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  filterType: string;
  setFilterType: (filter: string) => void;
}

export const TenantsNavToolbar: React.FC<TenantsNavToolbarProps> = ({
  activeTab,
  setActiveTab,
  tenantsCount,
  usersCount,
  searchQuery,
  setSearchQuery,
  filterType,
  setFilterType,
}) => {
  return (
    <div className="tenants-nav-toolbar">
      <div className="tenants-tabs-segmented">
        <button
          type="button"
          className={`tab-btn ${activeTab === 'sedes' ? 'active' : ''}`}
          onClick={() => setActiveTab('sedes')}
        >
          <Icon name="building" size="sm" />
          <span>Clínicas y Consultorios</span>
          <span className="tab-counter">{tenantsCount}</span>
        </button>

        <button
          type="button"
          className={`tab-btn ${activeTab === 'matriz' ? 'active' : ''}`}
          onClick={() => setActiveTab('matriz')}
        >
          <Icon name="lock" size="sm" />
          <span>Matriz de Módulos & Bloqueos</span>
        </button>

        <button
          type="button"
          className={`tab-btn ${activeTab === 'usuarios' ? 'active' : ''}`}
          onClick={() => setActiveTab('usuarios')}
        >
          <Icon name="users" size="sm" />
          <span>Directorio de Usuarios</span>
          <span className="tab-counter">{usersCount}</span>
        </button>
      </div>

      <div className="tenants-search-filter">
        <div className="tenants-search-box">
          <Icon name="search" size="sm" className="search-icon" />
          <input
            type="text"
            placeholder={activeTab === 'usuarios' ? 'Buscar médico, email o rol...' : 'Buscar clínica/consultorio, DNI/RUC o plan...'}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="tenants-search-input"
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

        <select
          className="select tenants-type-filter"
          value={filterType}
          onChange={(e) => setFilterType(e.target.value)}
        >
          <option value="todos">Todos los Tipos</option>
          <option value="master">Sede Principal</option>
          <option value="subordinado">Clínicas / Sucursales</option>
          <option value="franquicia">Franquicias</option>
          <option value="independiente">Odontólogos Independientes</option>
        </select>
      </div>
    </div>
  );
};

