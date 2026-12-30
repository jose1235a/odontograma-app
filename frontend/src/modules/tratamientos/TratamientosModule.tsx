import React from 'react';
import { Icon } from '../../shared/components/Icon';
import { Pagination } from '../../shared/components/Pagination';
import { TratamientosModuleProps } from './types/tratamientos.types';
import { TratamientosHero } from './components/TratamientosHero';
import { TratamientosToolbar } from './components/TratamientosToolbar';
import { TratamientosCardsView } from './views/TratamientosCardsView';
import { TratamientosTableView } from './views/TratamientosTableView';
import { ModalTratamientoForm } from './modals/ModalTratamientoForm';
import { useTratamientos } from './hooks/useTratamientos';
import './TratamientosModule.css';
import './TratamientoCard.css';

// Re-exportar tipos para mantener compatibilidad absoluta
export * from './types/tratamientos.types';

export const TratamientosModule: React.FC<TratamientosModuleProps> = ({
  initialTratamientos = [],
  tratamientos: externalTratamientos,
  onUpdateTratamientos,
  onShowToast,
}) => {
  const {
    search,
    setSearch,
    categoriaFilter,
    setCategoriaFilter,
    sortBy,
    setSortBy,
    viewMode,
    setViewMode,
    currentPage,
    setCurrentPage,
    pageSize,
    setPageSize,
    isModalOpen,
    setIsModalOpen,
    editingItem,
    formData,
    setFormData,
    categorias,
    categoryCounts,
    totalProcedimientos,
    precioPromedio,
    duracionPromedio,
    filteredTratamientos,
    paginatedTratamientos,
    handleToggleEstado,
    handleOpenCreateModal,
    handleOpenEditModal,
    handleSubmit,
    handleDelete,
  } = useTratamientos({
    initialTratamientos,
    externalTratamientos,
    onUpdateTratamientos,
    onShowToast,
  });

  return (
    <section className="tratamientos-module">
      <TratamientosHero
        totalProcedimientos={totalProcedimientos}
        totalEspecialidades={categorias.length}
        precioPromedio={precioPromedio}
        duracionPromedio={duracionPromedio}
        onExportExcel={() => onShowToast?.('Exportando catálogo de tratamientos a Excel...', 'ok')}
        onExportPdf={() => onShowToast?.('Generando tarifario oficial de tratamientos en PDF...', 'ok')}
        onOpenCreateModal={handleOpenCreateModal}
      />

      <TratamientosToolbar
        search={search}
        onSearchChange={setSearch}
        onClearSearch={() => setSearch('')}
        categoriaFilter={categoriaFilter}
        onCategoriaFilterChange={setCategoriaFilter}
        categorias={categorias}
        categoryCounts={categoryCounts}
        totalProcedimientos={totalProcedimientos}
        sortBy={sortBy}
        onSortChange={setSortBy}
        viewMode={viewMode}
        onViewModeChange={setViewMode}
      />

      {filteredTratamientos.length === 0 ? (
        <div className="tratamientos-empty-state">
          <div className="empty-state-icon-box">
            <Icon name="search" size="lg" />
          </div>
          <h4>No se encontraron procedimientos odontológicos</h4>
          <p>
            No hay ningún tratamiento que coincida con "{search}" en la especialidad seleccionada.
          </p>
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={() => {
              setSearch('');
              setCategoriaFilter('todas');
            }}
          >
            <Icon name="eraser" size="sm" />
            <span>Restablecer Filtros</span>
          </button>
        </div>
      ) : viewMode === 'grid' ? (
        <TratamientosCardsView
          tratamientos={paginatedTratamientos}
          onEdit={handleOpenEditModal}
          onToggleEstado={handleToggleEstado}
          onDelete={handleDelete}
        />
      ) : (
        <TratamientosTableView
          tratamientos={paginatedTratamientos}
          onEdit={handleOpenEditModal}
          onToggleEstado={handleToggleEstado}
          onDelete={handleDelete}
        />
      )}

      {filteredTratamientos.length > 0 && (
        <Pagination
          currentPage={currentPage}
          totalItems={filteredTratamientos.length}
          pageSize={pageSize}
          onPageChange={setCurrentPage}
          onPageSizeChange={setPageSize}
          pageSizeOptions={[6, 12]}
          labelSingular="tratamiento"
          labelPlural="tratamientos"
        />
      )}

      <ModalTratamientoForm
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        editingItem={editingItem}
        formData={formData}
        setFormData={setFormData}
        onSubmit={handleSubmit}
      />
    </section>
  );
};

export default TratamientosModule;
