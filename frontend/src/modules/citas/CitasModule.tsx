import React, { useState, useMemo } from 'react';
import { useTenant } from '../../shared/context/TenantContext';
import { CitasModuleProps, CitaRangoFecha } from './types/citas.types';
import { CitasHero } from './components/CitasHero';
import { CitasKpis } from './components/CitasKpis';
import { CitasToolbar } from './components/CitasToolbar';
import { CitasTable } from './components/CitasTable';
import './CitasModule.css';

// Re-exportar tipos para mantener compatibilidad
export * from './types/citas.types';

export const CitasModule: React.FC<CitasModuleProps> = ({
  citas,
  doctors,
  pacientes: _pacientes,
  onOpenNewCita,
  onEditCita,
  onUpdateCitaStatus,
  onOpenPatientFicha,
  onOpenAgenda,
  onShowToast,
}) => {
  const { activeTenant } = useTenant();

  // Filtros y Estados
  const [search, setSearch] = useState('');
  const [estadoFilter, setEstadoFilter] = useState<string>('todos');
  const [doctorFilter, setDoctorFilter] = useState<string>('todos');
  const [rangoFecha, setRangoFecha] = useState<CitaRangoFecha>('todas');
  const [sedeFilter, setSedeFilter] = useState<string>('activa');
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(12);

  // Fecha de referencia actual
  const todayStr = useMemo(() => new Date().toISOString().slice(0, 10), []);

  // Filtrado de citas
  const filteredCitas = useMemo(() => {
    return citas.filter((c) => {
      // Filtro Sede
      if (sedeFilter === 'activa') {
        const citaTenant = c.tenantId || 'TENANT-001';
        if (citaTenant !== activeTenant.id) return false;
      }

      // Filtro Doctor
      if (doctorFilter !== 'todos' && c.doctor !== doctorFilter) return false;

      // Filtro Estado
      if (estadoFilter !== 'todos') {
        if (estadoFilter === 'Realizada') {
          if (c.estado !== 'Realizada' && c.estado !== 'Atendida') return false;
        } else if (c.estado !== estadoFilter) {
          return false;
        }
      }

      // Filtro Rango de Fechas
      if (rangoFecha === 'hoy') {
        if (c.fecha !== todayStr && c.fecha !== '2026-10-24') return false;
      } else if (rangoFecha === 'semana') {
        if (!c.fecha) return false;
      }

      // Filtro Búsqueda
      if (search.trim()) {
        const q = search.toLowerCase().trim();
        const mPac = c.paciente.toLowerCase().includes(q);
        const mHc = c.hc.toLowerCase().includes(q);
        const mTrat = c.tratamiento.toLowerCase().includes(q);
        const mBox = c.box.toLowerCase().includes(q);
        const mTel = c.telefono?.includes(q) || false;
        if (!mPac && !mHc && !mTrat && !mBox && !mTel) return false;
      }

      return true;
    });
  }, [citas, sedeFilter, activeTenant.id, doctorFilter, estadoFilter, rangoFecha, search, todayStr]);

  // Paginación a 12 items por página
  const paginatedCitas = useMemo(() => {
    const start = (currentPage - 1) * pageSize;
    return filteredCitas.slice(start, start + pageSize);
  }, [filteredCitas, currentPage, pageSize]);

  // Contadores KPIs
  const totalCitas = filteredCitas.length;
  const totalRealizadas = filteredCitas.filter((c) => c.estado === 'Realizada' || c.estado === 'Atendida').length;
  const totalConfirmadas = filteredCitas.filter((c) => c.estado === 'Confirmada').length;
  const totalPorConfirmar = filteredCitas.filter((c) => c.estado === 'Por confirmar').length;
  const totalCanceladas = filteredCitas.filter((c) => c.estado === 'Cancelada').length;

  const handleExportCSV = () => {
    const headers = ['ID', 'Fecha', 'Hora', 'Paciente', 'HC', 'Tratamiento', 'Doctor_ID', 'Consultorio_Box', 'Estado', 'Costo_Soles'];
    const rows = filteredCitas.map((c) => [
      c.id,
      c.fecha,
      c.hora,
      `"${c.paciente}"`,
      c.hc,
      `"${c.tratamiento}"`,
      c.doctor,
      `"${c.box}"`,
      c.estado,
      c.costo.toFixed(2),
    ]);

    const csvContent = 'data:text/csv;charset=utf-8,\uFEFF' + [headers.join(','), ...rows.map((e) => e.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `Registro_Citas_Dental_FC_${todayStr}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    onShowToast?.(`Exportadas ${filteredCitas.length} citas odontológicas a CSV.`);
  };

  return (
    <div className="citas-module">
      <CitasHero
        onOpenAgenda={onOpenAgenda}
        onExportCSV={handleExportCSV}
        onExportPDF={() => onShowToast?.(`Generando reporte de ${filteredCitas.length} citas en formato PDF...`)}
        onOpenNewCita={onOpenNewCita}
      />

      <CitasKpis
        totalCitas={totalCitas}
        totalRealizadas={totalRealizadas}
        totalConfirmadas={totalConfirmadas}
        totalPorConfirmar={totalPorConfirmar}
        totalCanceladas={totalCanceladas}
      />

      <CitasToolbar
        search={search}
        onSearchChange={setSearch}
        sedeFilter={sedeFilter}
        onSedeFilterChange={setSedeFilter}
        rangoFecha={rangoFecha}
        onRangoFechaChange={setRangoFecha}
        doctorFilter={doctorFilter}
        onDoctorFilterChange={setDoctorFilter}
        doctors={doctors}
        estadoFilter={estadoFilter}
        onEstadoFilterChange={setEstadoFilter}
      />

      <CitasTable
        citas={paginatedCitas}
        doctors={doctors}
        currentPage={currentPage}
        pageSize={pageSize}
        totalFilteredCitas={filteredCitas.length}
        onPageChange={setCurrentPage}
        onPageSizeChange={setPageSize}
        onOpenPatientFicha={onOpenPatientFicha}
        onUpdateCitaStatus={onUpdateCitaStatus}
        onEditCita={onEditCita}
        onShowToast={onShowToast}
      />
    </div>
  );
};
