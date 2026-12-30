import React from 'react';
import { Icon } from '../../../shared/components/Icon';

interface AuditoriaFiltersProps {
  search: string;
  setSearch: (val: string) => void;
  modFilter: string;
  setModFilter: (val: string) => void;
  accFilter: string;
  setAccFilter: (val: string) => void;
}

export const AuditoriaFilters: React.FC<AuditoriaFiltersProps> = ({
  search,
  setSearch,
  modFilter,
  setModFilter,
  accFilter,
  setAccFilter,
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
          placeholder="Buscar por usuario, paciente o detalle del registro..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
        <span style={{ fontSize: '13px', color: 'var(--text-muted)' }}>Módulo:</span>
        <select
          className="select"
          style={{ width: 'auto', minWidth: '150px' }}
          value={modFilter}
          onChange={(e) => setModFilter(e.target.value)}
        >
          <option value="todos">Todos los módulos</option>
          <option value="Tratamiento">Tratamiento</option>
          <option value="Pagos">Pagos</option>
          <option value="Seguridad">Seguridad</option>
          <option value="Citas">Citas</option>
          <option value="Inventario">Inventario</option>
        </select>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
        <span style={{ fontSize: '13px', color: 'var(--text-muted)' }}>Acción:</span>
        <select
          className="select"
          style={{ width: 'auto', minWidth: '140px' }}
          value={accFilter}
          onChange={(e) => setAccFilter(e.target.value)}
        >
          <option value="todos">Todas las acciones</option>
          <option value="Creó">Creó</option>
          <option value="Modificó">Modificó</option>
          <option value="Anuló">Anuló</option>
          <option value="Acceso">Acceso</option>
        </select>
      </div>
    </div>
  );
};

