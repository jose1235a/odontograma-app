import React from 'react';
import { Icon } from '../../../shared/components/Icon';
import { Doctor } from '../../../shared/types/dental.types';
import { useTenant } from '../../../shared/context/TenantContext';
import { CitaRangoFecha } from '../types/citas.types';

export interface CitasToolbarProps {
  search: string;
  onSearchChange: (val: string) => void;
  sedeFilter: string;
  onSedeFilterChange: (val: string) => void;
  rangoFecha: CitaRangoFecha;
  onRangoFechaChange: (val: CitaRangoFecha) => void;
  doctorFilter: string;
  onDoctorFilterChange: (val: string) => void;
  doctors: Doctor[];
  estadoFilter: string;
  onEstadoFilterChange: (val: string) => void;
}

export const CitasToolbar: React.FC<CitasToolbarProps> = ({
  search,
  onSearchChange,
  sedeFilter,
  onSedeFilterChange,
  rangoFecha,
  onRangoFechaChange,
  doctorFilter,
  onDoctorFilterChange,
  doctors,
  estadoFilter,
  onEstadoFilterChange,
}) => {
  const { activeTenant } = useTenant();

  return (
    <div className="citas-toolbar-card">
      <div className="citas-toolbar-top">
        <div className="citas-search-box">
          <Icon name="search" size="sm" className="search-icon" />
          <input
            type="text"
            className="input citas-search-input"
            placeholder="Buscar por paciente, HC, tratamiento o box..."
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
          />
        </div>

        <div className="citas-toolbar-filters">
          {/* Filtro Sede */}
          <div className="citas-filter-wrap">
            <Icon name="building" size="sm" style={{ color: 'var(--brand)' }} />
            <select value={sedeFilter} onChange={(e) => onSedeFilterChange(e.target.value)}>
              <option value="activa">Sede: {activeTenant.nombreCorto || activeTenant.nombre}</option>
              <option value="todas">Todas las Sedes</option>
            </select>
          </div>

          {/* Filtro Fecha */}
          <div className="citas-filter-wrap">
            <Icon name="calendar" size="sm" style={{ color: 'var(--brand)' }} />
            <select value={rangoFecha} onChange={(e) => onRangoFechaChange(e.target.value as CitaRangoFecha)}>
              <option value="todas">Cualquier Fecha</option>
              <option value="hoy">Citas de Hoy</option>
              <option value="semana">Esta Semana</option>
            </select>
          </div>

          {/* Filtro Doctor */}
          <div className="citas-filter-wrap">
            <Icon name="user" size="sm" style={{ color: 'var(--brand)' }} />
            <select value={doctorFilter} onChange={(e) => onDoctorFilterChange(e.target.value)}>
              <option value="todos">Todos los Odontólogos ({doctors.length})</option>
              {doctors.map((d) => (
                <option key={d.id} value={d.id}>
                  {d.nombre} ({d.esp})
                </option>
              ))}
            </select>
          </div>

          {/* Filtro Estado */}
          <div className="citas-filter-wrap">
            <Icon name="check" size="sm" style={{ color: 'var(--brand)' }} />
            <select value={estadoFilter} onChange={(e) => onEstadoFilterChange(e.target.value)}>
              <option value="todos">Todos los Estados</option>
              <option value="Programada">Programadas</option>
              <option value="Confirmada">Confirmadas</option>
              <option value="Por confirmar">Por confirmar</option>
              <option value="Realizada">Realizadas</option>
              <option value="Cancelada">Canceladas</option>
            </select>
          </div>
        </div>
      </div>
    </div>
  );
};

