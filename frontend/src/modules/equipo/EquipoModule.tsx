import React, { useState, useEffect } from 'react';
import { Doctor } from '../../shared/types/dental.types';
import { useTenant } from '../../shared/context/TenantContext';
import { Pagination } from '../../shared/components/Pagination';
import { Icon } from '../../shared/components/Icon';
import { EquipoModuleProps, EquipoViewMode } from './types/equipo.types';
import { EquipoHero } from './components/EquipoHero';
import { EquipoKpis } from './components/EquipoKpis';
import { EquipoToolbar } from './components/EquipoToolbar';
import { EquipoTableView } from './views/EquipoTableView';
import { EquipoCardsView } from './views/EquipoCardsView';
import { ModalDoctorFicha } from './modals/ModalDoctorFicha';
import './EquipoModule.css';
import './DoctorCard.css';

export * from './types/equipo.types';
export * from './utils/equipoUtils';

export const EquipoModule: React.FC<EquipoModuleProps> = ({
  doctors,
  onOpenNewDoctor,
  onEditDoctor,
  onDeleteDoctor,
  onNavigateAgenda,
  onShowToast,
}) => {
  const { tenants, activeTenant } = useTenant();
  const [search, setSearch] = useState('');
  const [selectedEsp, setSelectedEsp] = useState<string>('all');
  const [selectedSede, setSelectedSede] = useState<string>('all');
  const [selectedDoctor, setSelectedDoctor] = useState<Doctor | null>(null);
  const [viewMode, setViewMode] = useState<EquipoViewMode>(
    activeTenant?.vistaPredeterminada === 'tablas' ? 'list' : 'cards'
  );
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(12);

  useEffect(() => {
    if (activeTenant?.vistaPredeterminada) {
      setViewMode(activeTenant.vistaPredeterminada === 'tablas' ? 'list' : 'cards');
    }
  }, [activeTenant?.vistaPredeterminada]);

  // Reiniciar a página 1 al cambiar filtros o búsqueda
  useEffect(() => {
    setCurrentPage(1);
  }, [search, selectedEsp, selectedSede]);

  // Lista de especialidades únicas para los filtros rápidos
  const specialties = ['all', ...Array.from(new Set(doctors.map((d) => d.esp)))];

  const filteredDoctors = doctors.filter((d) => {
    // Filtro por sede
    if (selectedSede !== 'all' && d.tenantId && d.tenantId !== selectedSede) {
      return false;
    }
    // Filtro por especialidad
    if (selectedEsp !== 'all' && d.esp !== selectedEsp) {
      return false;
    }
    // Filtro por búsqueda
    if (search.trim()) {
      const q = search.toLowerCase();
      return (
        d.nombre.toLowerCase().includes(q) ||
        d.esp.toLowerCase().includes(q) ||
        d.cop.toLowerCase().includes(q) ||
        (d.box && d.box.toLowerCase().includes(q))
      );
    }
    return true;
  });

  const handleDelete = (doc: Doctor) => {
    if (window.confirm(`¿Estás seguro de eliminar al especialista ${doc.nombre} (${doc.cop}) del equipo médico?`)) {
      if (onDeleteDoctor) {
        onDeleteDoctor(doc.id);
      }
      onShowToast?.(`Especialista ${doc.nombre} retirado del equipo.`);
    }
  };

  return (
    <section className="equipo-module">
      {/* 1. Cabecera Ejecutiva - Estilo Dashboard */}
      <EquipoHero
        doctors={doctors}
        onOpenNewDoctor={onOpenNewDoctor}
        onShowToast={onShowToast}
      />

      {/* 2. KPIs Ejecutivos Reestructurados */}
      <EquipoKpis
        doctors={doctors}
        specialtiesCount={specialties.length - 1}
      />

      {/* 3. Barra de Búsqueda, Filtros y Selector de Vista */}
      <EquipoToolbar
        search={search}
        onSearchChange={setSearch}
        selectedEsp={selectedEsp}
        onSelectedEspChange={setSelectedEsp}
        selectedSede={selectedSede}
        onSelectedSedeChange={setSelectedSede}
        viewMode={viewMode}
        onViewModeChange={setViewMode}
        doctors={doctors}
        specialties={specialties}
        tenants={tenants}
      />

      {/* 4. Vista de Listado Tabular vs. Tarjetas Médicas */}
      {filteredDoctors.length > 0 ? (
        <>
          {viewMode === 'list' ? (
            <EquipoTableView
              doctors={filteredDoctors}
              currentPage={currentPage}
              pageSize={pageSize}
              onSelectDoctor={setSelectedDoctor}
              onEditDoctor={onEditDoctor}
              onDeleteDoctor={handleDelete}
            />
          ) : (
            <EquipoCardsView
              doctors={filteredDoctors}
              currentPage={currentPage}
              pageSize={pageSize}
              onSelectDoctor={setSelectedDoctor}
              onEditDoctor={onEditDoctor}
              onDeleteDoctor={handleDelete}
              onNavigateAgenda={onNavigateAgenda}
              onShowToast={onShowToast}
            />
          )}

          {/* Barra de Paginación Reutilizable de Equipo */}
          <Pagination
            currentPage={currentPage}
            totalItems={filteredDoctors.length}
            pageSize={pageSize}
            onPageChange={setCurrentPage}
            onPageSizeChange={setPageSize}
            pageSizeOptions={[4, 8, 12]}
            labelSingular="colaborador"
            labelPlural="colaboradores"
          />
        </>
      ) : (
        <div className="doc-empty-state card">
          <Icon name="users" size="lg" style={{ color: 'var(--text-muted)' }} />
          <h3>No se encontraron especialistas</h3>
          <p>Intenta con otro término de búsqueda o selecciona otra especialidad.</p>
          <button
            className="btn btn-secondary btn-sm"
            onClick={() => {
              setSearch('');
              setSelectedEsp('all');
              setSelectedSede('all');
            }}
          >
            Limpiar Filtros
          </button>
        </div>
      )}

      {/* 5. Modal de Ficha Médica del Especialista */}
      <ModalDoctorFicha
        doctor={selectedDoctor}
        onClose={() => setSelectedDoctor(null)}
        onEditDoctor={onEditDoctor}
        onDeleteDoctor={handleDelete}
        onNavigateAgenda={onNavigateAgenda}
        onShowToast={onShowToast}
      />
    </section>
  );
};
export default EquipoModule;
