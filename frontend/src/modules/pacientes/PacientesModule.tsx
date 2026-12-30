import React from 'react';
import { Paciente } from '../../shared/types/dental.types';
import { FichaPacientePage } from './FichaPacientePage';
import { EditPacienteModal } from './EditPacienteModal';
import { ModalEliminarPaciente } from './modals/ModalEliminarPaciente';
import './PacientesModule.css';
import './PacienteCard.css';

// Tipos
import { PacientesModuleProps } from './types/pacientes.types';

// Componentes y Vistas Desacopladas
import { PacientesHero } from './components/PacientesHero';
import { PacientesKpis } from './components/PacientesKpis';
import { PacientesToolbar } from './components/PacientesToolbar';
import { PacientesTableView } from './views/PacientesTableView';
import { PacientesCardsView } from './views/PacientesCardsView';
import { usePacientesList } from './hooks/usePacientesList';

export const PacientesModule: React.FC<PacientesModuleProps> = ({
  pacientes,
  doctors,
  selectedPacienteIdProp,
  initialTabProp,
  onOpenNewPaciente,
  onOpenOdontograma,
  onOpenHistoria,
  onToggleFavorite,
  onUpdatePaciente,
  onDeletePaciente,
  onConsumirInsumos,
  onScheduleCita,
}) => {
  const {
    search,
    setSearch,
    estadoFilter,
    setEstadoFilter,
    onlyFavs,
    setOnlyFavs,
    tagFilter,
    setTagFilter,
    sortBy,
    setSortBy,
    viewMode,
    setViewMode,
    currentPage,
    setCurrentPage,
    pageSize,
    setPageSize,
    fichaTab,
    setFichaTab,
    selectedPaciente,
    setSelectedPaciente,
    editingPaciente,
    setEditingPaciente,
    deletingPaciente,
    setDeletingPaciente,
    countActivos,
    countMorosos,
    countInactivos,
    countFavs,
    sortedPacientes,
    paginatedPacientes,
    exportPacientesToCSV,
    handleResetFilters,
    handleConfirmDelete,
  } = usePacientesList({
    pacientes,
    selectedPacienteIdProp,
    initialTabProp,
    onDeletePaciente,
  });

  // VISTA DE PÁGINA COMPLETA PARA EL EXPEDIENTE DEL PACIENTE
  if (selectedPaciente) {
    return (
      <section className="pacientes-module">
        <FichaPacientePage
          paciente={selectedPaciente}
          doctors={doctors}
          initialTab={fichaTab}
          onConsumirInsumos={onConsumirInsumos}
          onBack={() => {
            setSelectedPaciente(null);
            setFichaTab('citas');
          }}
          onOpenHistoria={onOpenHistoria}
          onOpenOdontograma={onOpenOdontograma}
          onEditPaciente={(p: Paciente) => setEditingPaciente(p)}
          onScheduleCita={onScheduleCita}
        />

        {/* Modal de Edición de Paciente si se activa desde la ficha */}
        <EditPacienteModal
          paciente={editingPaciente}
          isOpen={!!editingPaciente}
          onClose={() => setEditingPaciente(null)}
          onSubmit={(updated) => {
            if (onUpdatePaciente) {
              onUpdatePaciente(updated);
            }
            setSelectedPaciente(updated);
          }}
        />
      </section>
    );
  }

  return (
    <section className="pacientes-module">
      {/* 1. Cabecera Ejecutiva */}
      <PacientesHero
        totalPacientes={pacientes.length}
        onExportCSV={exportPacientesToCSV}
        onOpenNewPaciente={onOpenNewPaciente}
      />

      {/* 2. KPIs Ejecutivos */}
      <PacientesKpis
        totalPacientes={pacientes.length}
        countActivos={countActivos}
        countMorosos={countMorosos}
        onFilterAll={() => {
          setEstadoFilter('');
          setOnlyFavs(false);
        }}
        onFilterActivos={() => {
          setEstadoFilter('Activo');
          setOnlyFavs(false);
        }}
        onFilterMorosos={() => {
          setEstadoFilter('Moroso');
          setOnlyFavs(false);
        }}
      />

      {/* 3. Barra de Búsqueda y Filtros */}
      <PacientesToolbar
        search={search}
        setSearch={setSearch}
        estadoFilter={estadoFilter}
        setEstadoFilter={setEstadoFilter}
        onlyFavs={onlyFavs}
        setOnlyFavs={setOnlyFavs}
        countActivos={countActivos}
        countMorosos={countMorosos}
        countInactivos={countInactivos}
        countFavs={countFavs}
        totalPacientes={pacientes.length}
        sortBy={sortBy}
        setSortBy={setSortBy}
        viewMode={viewMode}
        setViewMode={setViewMode}
        totalFiltered={sortedPacientes.length}
        tagFilter={tagFilter}
        setTagFilter={setTagFilter}
        onResetFilters={handleResetFilters}
      />

      {/* 4. Vista Condicional: Listado en Tabla o Cuadrícula de Tarjetas */}
      {viewMode === 'list' ? (
        <PacientesTableView
          sortedPacientes={sortedPacientes}
          paginatedPacientes={paginatedPacientes}
          tagFilter={tagFilter}
          setTagFilter={setTagFilter}
          onToggleFavorite={onToggleFavorite}
          onSelectPacienteFicha={(p) => {
            setFichaTab('citas');
            setSelectedPaciente(p);
          }}
          onSelectPacienteOdonto={(p) => {
            setFichaTab('odonto');
            setSelectedPaciente(p);
          }}
          onEditPaciente={(p) => setEditingPaciente(p)}
          onDeletePaciente={(p) => setDeletingPaciente(p)}
          onResetFilters={handleResetFilters}
          currentPage={currentPage}
          pageSize={pageSize}
          setCurrentPage={setCurrentPage}
          setPageSize={setPageSize}
        />
      ) : (
        <PacientesCardsView
          sortedPacientes={sortedPacientes}
          paginatedPacientes={paginatedPacientes}
          tagFilter={tagFilter}
          setTagFilter={setTagFilter}
          onToggleFavorite={onToggleFavorite}
          onSelectPacienteFicha={(p) => {
            setFichaTab('citas');
            setSelectedPaciente(p);
          }}
          onSelectPacienteOdonto={(p) => {
            setFichaTab('odonto');
            setSelectedPaciente(p);
          }}
          onEditPaciente={(p) => setEditingPaciente(p)}
          onDeletePaciente={(p) => setDeletingPaciente(p)}
          onResetFilters={handleResetFilters}
          currentPage={currentPage}
          pageSize={pageSize}
          setCurrentPage={setCurrentPage}
          setPageSize={setPageSize}
        />
      )}

      {/* 5. Modales: Edición y Confirmación de Archivado */}
      <EditPacienteModal
        paciente={editingPaciente}
        isOpen={!!editingPaciente}
        onClose={() => setEditingPaciente(null)}
        onSubmit={(updated) => {
          if (onUpdatePaciente) {
            onUpdatePaciente(updated);
          }
        }}
      />

      <ModalEliminarPaciente
        paciente={deletingPaciente}
        onClose={() => setDeletingPaciente(null)}
        onConfirm={handleConfirmDelete}
      />
    </section>
  );
};
