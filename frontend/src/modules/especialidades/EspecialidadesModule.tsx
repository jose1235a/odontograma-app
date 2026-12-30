import React, { useState, useEffect } from 'react';
import { Especialidad } from '../../shared/types/dental.types';
import { useTenant } from '../../shared/context/TenantContext';
import { NewEspecialidadModal } from '../../shared/components/modals/NewEspecialidadModal';
import { Pagination } from '../../shared/components/Pagination';
import { Icon } from '../../shared/components/Icon';
import { EspecialidadesModuleProps, FilterEstadoEspecialidad, ViewModeEspecialidad } from './types/especialidades.types';
import { EspecialidadesHero } from './components/EspecialidadesHero';
import { EspecialidadesToolbar } from './components/EspecialidadesToolbar';
import { EspecialidadesCardsView } from './views/EspecialidadesCardsView';
import { EspecialidadesTableView } from './views/EspecialidadesTableView';
import { ModalEspecialistasAsignados } from './modals/ModalEspecialistasAsignados';
import './EspecialidadesModule.css';

export * from './types/especialidades.types';

export const EspecialidadesModule: React.FC<EspecialidadesModuleProps> = ({
  especialidades,
  onUpdateEspecialidades,
  onNavigateEquipo,
  doctors,
  onShowToast,
  embedded = false,
}) => {
  const { tenants, activeTenant } = useTenant();
  const [selectedTenantFilter, setSelectedTenantFilter] = useState<string>('active');
  const [filterEstado, setFilterEstado] = useState<FilterEstadoEspecialidad>('todos');
  const [search, setSearch] = useState('');
  const [isNewModalOpen, setIsNewModalOpen] = useState(false);
  const [editingEspecialidad, setEditingEspecialidad] = useState<Especialidad | null>(null);
  const [selectedEspecialidadForDoctors, setSelectedEspecialidadForDoctors] = useState<Especialidad | null>(null);
  const [viewMode, setViewMode] = useState<ViewModeEspecialidad>(activeTenant.vistaPredeterminada || 'cards');
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(12);

  // Sincronizar automáticamente con la preferencia del tenant activo
  useEffect(() => {
    if (activeTenant?.vistaPredeterminada) {
      setViewMode(activeTenant.vistaPredeterminada);
    }
  }, [activeTenant?.vistaPredeterminada]);

  // Reiniciar página al cambiar filtros
  useEffect(() => {
    setCurrentPage(1);
  }, [selectedTenantFilter, filterEstado, search]);

  // Filtrado reactivo por sede, estado y texto
  const filteredEspecialidades = especialidades.filter((esp) => {
    // 1. Filtro por Sede
    if (selectedTenantFilter === 'active' && esp.tenantId !== activeTenant.id) {
      return false;
    }
    if (selectedTenantFilter !== 'active' && selectedTenantFilter !== 'all' && esp.tenantId !== selectedTenantFilter) {
      return false;
    }

    // 2. Filtro por Estado (Activa / Inactiva)
    if (filterEstado === 'activas' && !esp.activa) return false;
    if (filterEstado === 'inactivas' && esp.activa) return false;

    // 3. Filtro por Búsqueda
    if (search.trim()) {
      const q = search.toLowerCase();
      return (
        esp.nombre.toLowerCase().includes(q) ||
        esp.sigla.toLowerCase().includes(q) ||
        esp.descripcion.toLowerCase().includes(q) ||
        (esp.consultorioSugerido && esp.consultorioSugerido.toLowerCase().includes(q))
      );
    }

    return true;
  });

  const handleToggleEstado = (espId: string) => {
    onUpdateEspecialidades((prev) =>
      prev.map((e) => {
        if (e.id !== espId) return e;
        const nextState = !e.activa;
        onShowToast?.(
          `Especialidad "${e.nombre}" ${nextState ? 'habilitada' : 'pausada temporalmente'} para citas en esta sede.`
        );
        return { ...e, activa: nextState };
      })
    );
  };

  const handleSaveEspecialidad = (esp: Especialidad) => {
    if (editingEspecialidad) {
      onUpdateEspecialidades((prev) => prev.map((e) => (e.id === esp.id ? esp : e)));
      onShowToast?.(`Especialidad "${esp.nombre}" actualizada con éxito.`);
    } else {
      onUpdateEspecialidades((prev) => [esp, ...prev]);
      onShowToast?.(`Especialidad "${esp.nombre}" habilitada con éxito en ${esp.sedeNombre || 'la sede'}`);
    }
    setEditingEspecialidad(null);
    setIsNewModalOpen(false);
  };

  const handleDeleteEspecialidad = (id: string, nombre: string) => {
    if (window.confirm(`¿Estás seguro de eliminar la especialidad "${nombre}" del catálogo clínico de la sede?`)) {
      onUpdateEspecialidades((prev) => prev.filter((e) => e.id !== id));
      onShowToast?.(`Especialidad "${nombre}" eliminada del catálogo clínico.`);
    }
  };

  const handleOpenEdit = (esp: Especialidad) => {
    setEditingEspecialidad(esp);
    setIsNewModalOpen(true);
  };

  const handleOpenCreate = () => {
    setEditingEspecialidad(null);
    setIsNewModalOpen(true);
  };

  // Métricas del tenant actual
  const currentTenantEsps = especialidades.filter(
    (e) => selectedTenantFilter === 'all' || e.tenantId === (selectedTenantFilter === 'active' ? activeTenant.id : selectedTenantFilter)
  );
  const totalActivas = currentTenantEsps.filter((e) => e.activa).length;
  const totalDoctores = currentTenantEsps.reduce((acc, e) => acc + e.doctoresCount, 0);

  return (
    <section className="especialidades-module">
      {/* 1. Cabecera Ejecutiva / Hero */}
      <EspecialidadesHero
        embedded={embedded}
        activeTenant={activeTenant}
        totalActivas={totalActivas}
        totalDoctores={totalDoctores}
        onOpenCreate={handleOpenCreate}
      />

      {/* 2. Barra de Filtros */}
      <EspecialidadesToolbar
        search={search}
        onSearchChange={setSearch}
        selectedTenantFilter={selectedTenantFilter}
        onTenantFilterChange={setSelectedTenantFilter}
        filterEstado={filterEstado}
        onFilterEstadoChange={setFilterEstado}
        viewMode={viewMode}
        onViewModeChange={setViewMode}
        activeTenant={activeTenant}
        tenants={tenants}
        totalEsps={currentTenantEsps.length}
        totalActivas={totalActivas}
      />

      {/* 3. Visualización de Especialidades (Cards vs Tablas) */}
      {filteredEspecialidades.length > 0 ? (
        <>
          {viewMode === 'cards' ? (
            <EspecialidadesCardsView
              especialidades={filteredEspecialidades}
              currentPage={currentPage}
              pageSize={pageSize}
              onSelectEspecialidadForDoctors={setSelectedEspecialidadForDoctors}
              onToggleEstado={handleToggleEstado}
              onOpenEdit={handleOpenEdit}
              onDelete={handleDeleteEspecialidad}
            />
          ) : (
            <EspecialidadesTableView
              especialidades={filteredEspecialidades}
              currentPage={currentPage}
              pageSize={pageSize}
              onSelectEspecialidadForDoctors={setSelectedEspecialidadForDoctors}
              onToggleEstado={handleToggleEstado}
              onOpenEdit={handleOpenEdit}
              onDelete={handleDeleteEspecialidad}
            />
          )}

          {/* Barra de Paginación */}
          <Pagination
            currentPage={currentPage}
            totalItems={filteredEspecialidades.length}
            pageSize={pageSize}
            onPageChange={setCurrentPage}
            onPageSizeChange={setPageSize}
            pageSizeOptions={[6, 12]}
            labelSingular="especialidad"
            labelPlural="especialidades"
          />
        </>
      ) : (
        <div className="card card-pad" style={{ textAlign: 'center', padding: '48px 24px' }}>
          <div style={{ color: 'var(--text-muted)', marginBottom: '12px' }}>
            <Icon name="tag" size="lg" />
          </div>
          <h3 style={{ margin: '0 0 6px 0', fontSize: '16px', color: 'var(--text)' }}>
            No se encontraron especialidades para esta sede
          </h3>
          <p style={{ margin: 0, fontSize: '13px', color: 'var(--text-muted)' }}>
            Prueba cambiando los filtros o presiona <b>"+ Nueva Especialidad"</b> para habilitar un nuevo servicio odontológico en esta sede.
          </p>
        </div>
      )}

      {/* Modal de Creación / Edición */}
      <NewEspecialidadModal
        isOpen={isNewModalOpen}
        onClose={() => {
          setIsNewModalOpen(false);
          setEditingEspecialidad(null);
        }}
        onSubmit={handleSaveEspecialidad}
        initialData={editingEspecialidad}
      />

      {/* Modal de Especialistas Asignados */}
      <ModalEspecialistasAsignados
        especialidad={selectedEspecialidadForDoctors}
        onClose={() => setSelectedEspecialidadForDoctors(null)}
        doctors={doctors}
        activeTenant={activeTenant}
        onNavigateEquipo={onNavigateEquipo}
      />
    </section>
  );
};
export default EspecialidadesModule;
