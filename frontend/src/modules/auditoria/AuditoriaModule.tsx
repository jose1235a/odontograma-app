import React, { useState } from 'react';
import './AuditoriaModule.css';
import { AuditoriaModuleProps } from './types/auditoria.types';
import { AuditoriaHero } from './components/AuditoriaHero';
import { AuditoriaKPIs } from './components/AuditoriaKPIs';
import { AuditoriaFilters } from './components/AuditoriaFilters';
import { AuditoriaTable } from './components/AuditoriaTable';

export const AuditoriaModule: React.FC<AuditoriaModuleProps> = ({ auditoria, onShowToast }) => {
  const [search, setSearch] = useState('');
  const [modFilter, setModFilter] = useState('todos');
  const [accFilter, setAccFilter] = useState('todos');
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(12);

  const filteredEvents = auditoria.filter((e) => {
    if (search.trim()) {
      const q = search.toLowerCase();
      const match =
        e.usuario.toLowerCase().includes(q) ||
        e.paciente.toLowerCase().includes(q) ||
        e.detalle.toLowerCase().includes(q);
      if (!match) return false;
    }
    if (modFilter !== 'todos' && e.modulo !== modFilter) return false;
    if (accFilter !== 'todos' && e.accion !== accFilter) return false;
    return true;
  });

  const paginatedEvents = filteredEvents.slice((currentPage - 1) * pageSize, currentPage * pageSize);

  const handleExportExcel = () => {
    if (filteredEvents.length === 0) {
      onShowToast?.('No hay eventos de auditoría para exportar.', 'warn');
      return;
    }
    const headers = ['ID', 'Fecha', 'Hora', 'Usuario', 'Rol', 'Acción', 'Módulo', 'Afectado', 'Detalle Operativo', 'IP', 'Dispositivo'];
    const rows = filteredEvents.map((ev) => [
      ev.id,
      ev.fecha,
      ev.hora,
      ev.usuario,
      ev.rol,
      ev.accion,
      ev.modulo,
      ev.paciente,
      `"${(ev.detalle || '').replace(/"/g, '""')}"`,
      ev.ip,
      ev.dispositivo,
    ]);
    const csvContent = [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `Auditoria_Dental_FJL_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    onShowToast?.(`Exportados ${filteredEvents.length} eventos de auditoría a Excel (.csv).`, 'ok');
  };

  const handleExportPDF = () => {
    onShowToast?.('Generando informe forense de auditoría en formato PDF...', 'ok');
  };

  return (
    <section className="auditoria-module">
      {/* 1. Cabecera Ejecutiva - Auditoría de Sistemas */}
      <AuditoriaHero
        totalFiltrados={filteredEvents.length}
        onExportExcel={handleExportExcel}
        onExportPDF={handleExportPDF}
      />

      {/* 2. KPIs de Auditoría y Seguridad */}
      <AuditoriaKPIs auditoria={auditoria} />

      {/* 3. Filtros de Auditoría */}
      <AuditoriaFilters
        search={search}
        setSearch={setSearch}
        modFilter={modFilter}
        setModFilter={setModFilter}
        accFilter={accFilter}
        setAccFilter={setAccFilter}
      />

      {/* 4. Tabla de Bitácora Forense */}
      <AuditoriaTable
        events={paginatedEvents}
        totalFiltered={filteredEvents.length}
        currentPage={currentPage}
        pageSize={pageSize}
        onPageChange={setCurrentPage}
        onPageSizeChange={setPageSize}
      />
    </section>
  );
};
