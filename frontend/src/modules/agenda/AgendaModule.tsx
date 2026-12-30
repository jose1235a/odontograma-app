import React from 'react';
import { useTenant } from '../../shared/context/TenantContext';
import './AgendaModule.css';
import './AgendaBoxesGrid.css';
import './AgendaCronologicaList.css';
import './AgendaCitaModal.css';

// Tipos modularizados y constantes
import {
  AgendaEvent,
  AgendaModuleProps,
  AgendaViewMode,
  INITIAL_AGENDA_CITAS,
  HORAS_JORNADA,
  getBadgeType,
} from './types/agenda.types';

// Re-exportar tipos para mantener compatibilidad total en todo el codebase
export type { AgendaEvent, AgendaModuleProps, AgendaViewMode };
export { INITIAL_AGENDA_CITAS, HORAS_JORNADA, getBadgeType };

// Componentes modulares
import { AgendaHero } from './components/AgendaHero';
import { AgendaKpis } from './components/AgendaKpis';
import { AgendaToolbar } from './components/AgendaToolbar';

// Vistas modulares
import { AgendaMatrizView } from './views/AgendaMatrizView';
import { AgendaListaView } from './views/AgendaListaView';
import { AgendaOcupacionView } from './views/AgendaOcupacionView';

// Modal de detalle
import { ModalDetalleCita } from './modals/ModalDetalleCita';
import { useAgenda } from './hooks/useAgenda';

export const AgendaModule: React.FC<AgendaModuleProps> = ({
  doctors,
  citas: externalCitas,
  initialDoctorId,
  onUpdateCitas,
  onOpenNewCita,
  onEditCita,
  onOpenPatientFicha,
  onOpenHistoria,
  onOpenCitasModule,
  onShowToast,
}) => {
  const { activeTenant } = useTenant();
  const {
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
    selectedDoc,
    setSelectedDoc,
    selectedEstado,
    setSelectedEstado,
    selectedCita,
    setSelectedCita,
    dayCitas,
    filteredCitas,
    displayDoctors,
    totalCitasDia,
    totalConfirmadas,
    totalPorConfirmar,
    totalRealizadas,
    totalCanceladas,
    ingresosProyectados,
    ocupacionPct,
    handleUpdateCitaStatus,
    handleBulkReminders,
  } = useAgenda({
    doctors,
    externalCitas,
    onUpdateCitas,
    activeTenant,
    onShowToast,
    initialDoctorId,
  });

  return (
    <section className="agenda-module">
      {/* 1. Cabecera Hero */}
      <AgendaHero
        activeTenantName={activeTenant.nombre}
        consultoriosCount={displayDoctors.length}
        ocupacionPct={ocupacionPct}
        totalPorConfirmar={totalPorConfirmar}
        fechaAgenda={fechaAgenda}
        onBulkReminders={handleBulkReminders}
        onOpenCitasModule={onOpenCitasModule}
        onShowToast={onShowToast}
        onOpenNewCita={onOpenNewCita}
      />

      {/* 2. KPIs de la Jornada */}
      <AgendaKpis
        totalCitasDia={totalCitasDia}
        ocupacionPct={ocupacionPct}
        ingresosProyectados={ingresosProyectados}
        totalConfirmadas={totalConfirmadas}
        totalPorConfirmar={totalPorConfirmar}
        totalRealizadas={totalRealizadas}
        totalCanceladas={totalCanceladas}
      />

      {/* 3. Barra de Navegación, Fecha y Filtros */}
      <AgendaToolbar
        fechaAgenda={fechaAgenda}
        setFechaAgenda={setFechaAgenda}
        formattedDateDisplay={formattedDateDisplay}
        changeDateByDays={changeDateByDays}
        setToday={setToday}
        viewMode={viewMode}
        setViewMode={setViewMode}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        showAllSedes={showAllSedes}
        setShowAllSedes={setShowAllSedes}
        activeTenant={activeTenant}
        selectedDoc={selectedDoc}
        setSelectedDoc={setSelectedDoc}
        doctors={doctors}
        selectedEstado={selectedEstado}
        setSelectedEstado={setSelectedEstado}
      />

      {/* 4. Renderizado de Vistas según Modo */}
      {viewMode === 'matriz' && (
        <AgendaMatrizView
          filteredCitas={filteredCitas}
          dayCitasLength={dayCitas.length}
          showAllSedes={showAllSedes}
          activeTenantName={activeTenant.nombreCorto || activeTenant.nombre}
          displayDoctors={displayDoctors}
          horasJornada={HORAS_JORNADA}
          fechaAgenda={fechaAgenda}
          onOpenNewCita={onOpenNewCita}
          onSelectCita={setSelectedCita}
        />
      )}

      {viewMode === 'lista' && (
        <AgendaListaView
          filteredCitas={filteredCitas}
          formattedDateDisplay={formattedDateDisplay}
          fechaAgenda={fechaAgenda}
          doctors={doctors}
          showAllSedes={showAllSedes}
          onOpenNewCita={onOpenNewCita}
          onSelectCita={setSelectedCita}
        />
      )}

      {viewMode === 'ocupacion' && (
        <AgendaOcupacionView
          formattedDateDisplay={formattedDateDisplay}
          ocupacionPct={ocupacionPct}
          displayDoctors={displayDoctors}
          dayCitas={dayCitas}
          horasJornada={HORAS_JORNADA}
          ingresosProyectados={ingresosProyectados}
          totalRealizadas={totalRealizadas}
          totalConfirmadas={totalConfirmadas}
          totalPorConfirmar={totalPorConfirmar}
        />
      )}

      {/* 5. Modal de Detalle y Gestión de Cita */}
      <ModalDetalleCita
        selectedCita={selectedCita}
        onClose={() => setSelectedCita(null)}
        doctors={doctors}
        onUpdateCitaStatus={handleUpdateCitaStatus}
        onEditCita={onEditCita}
        onOpenPatientFicha={onOpenPatientFicha}
        onOpenHistoria={onOpenHistoria}
      />
    </section>
  );
};

export default AgendaModule;
