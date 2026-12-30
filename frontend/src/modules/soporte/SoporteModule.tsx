import React, { useState, useEffect } from 'react';
import './SoporteModule.css';

import {
  TicketSoporte,
  SoporteModuleProps,
  INITIAL_TICKETS,
} from './types/soporte.types';

import { SoporteClinicaView } from './views/SoporteClinicaView';
import { ModalNuevoTicketTI } from './modals/ModalNuevoTicketTI';
import { LibroReclamacionesModal } from '../../shared/components/modals/LibroReclamacionesModal';

export const SoporteModule: React.FC<SoporteModuleProps> = ({ onShowToast }) => {
  // Lista de tickets de soporte TI (con persistencia en localStorage)
  const [tickets, setTickets] = useState<TicketSoporte[]>(() => {
    try {
      const saved = localStorage.getItem('dentalfc_tickets_ti');
      if (saved) return JSON.parse(saved);
    } catch { }
    return INITIAL_TICKETS;
  });

  // Guardar tickets en localStorage
  useEffect(() => {
    try {
      localStorage.setItem('dentalfc_tickets_ti', JSON.stringify(tickets));
    } catch { }
  }, [tickets]);

  // Filtros
  const [filterEstado, setFilterEstado] = useState<string>('todos');
  const [filterCategoria, setFilterCategoria] = useState<string>('todas');
  const [search, setSearch] = useState('');

  // Modales
  const [isModalTiOpen, setIsModalTiOpen] = useState(false);
  const [isLibroOpen, setIsLibroOpen] = useState(false);

  // Formulario nuevo ticket interno TI
  const [formTiData, setFormTiData] = useState({
    asunto: '',
    categoria: 'Sistema / Software' as TicketSoporte['categoria'],
    prioridad: 'Media' as TicketSoporte['prioridad'],
    detalle: '',
  });

  // Métricas de Tickets B2B
  const abiertosCount = tickets.filter((t) => t.estado === 'Abierto' || t.estado === 'En Proceso').length;
  const resueltosCount = tickets.filter((t) => t.estado === 'Resuelto').length;

  // Filtrado de Tickets TI
  const filteredTickets = tickets.filter((t) => {
    const matchesEstado = filterEstado === 'todos' || t.estado === filterEstado;
    const matchesCategoria = filterCategoria === 'todas' || t.categoria === filterCategoria;
    const q = search.toLowerCase().trim();
    const matchesSearch =
      !q ||
      t.asunto.toLowerCase().includes(q) ||
      t.solicitante.toLowerCase().includes(q) ||
      t.categoria.toLowerCase().includes(q) ||
      t.id.toLowerCase().includes(q);
    return matchesEstado && matchesCategoria && matchesSearch;
  });

  // Registro de nuevo Ticket de Soporte TI
  const handleSubmitTicketTI = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formTiData.asunto.trim() || !formTiData.detalle.trim()) {
      onShowToast?.('Por favor completa el asunto y detalle de la incidencia.', 'warn');
      return;
    }

    const now = new Date();
    const newId = `TCK-${Math.floor(1000 + Math.random() * 9000)}`;
    const newTicket: TicketSoporte = {
      id: newId,
      asunto: formTiData.asunto.trim(),
      categoria: formTiData.categoria,
      prioridad: formTiData.prioridad,
      estado: 'Abierto',
      fecha: now.toLocaleDateString('es-PE'),
      hora: now.toLocaleTimeString('es-PE', { hour: '2-digit', minute: '2-digit' }),
      solicitante: 'Usuario de Clínica',
      detalle: formTiData.detalle.trim(),
    };

    setTickets((prev) => [newTicket, ...prev]);
    setIsModalTiOpen(false);
    setFormTiData({
      asunto: '',
      categoria: 'Sistema / Software',
      prioridad: 'Media',
      detalle: '',
    });
    onShowToast?.(`Ticket ${newId} generado con éxito. Notificado al equipo de ingeniería.`, 'ok');
  };

  return (
    <section className="soporte-module">
      <SoporteClinicaView
        onOpenModalTi={() => setIsModalTiOpen(true)}
        onOpenLibroReclamaciones={() => setIsLibroOpen(true)}
        abiertosCount={abiertosCount}
        resueltosCount={resueltosCount}
        search={search}
        setSearch={setSearch}
        filterEstado={filterEstado}
        setFilterEstado={setFilterEstado}
        filterCategoria={filterCategoria}
        setFilterCategoria={setFilterCategoria}
        filteredTickets={filteredTickets}
        totalTicketsCount={tickets.length}
      />

      {/* Modal Nuevo Ticket de TI */}
      <ModalNuevoTicketTI
        isOpen={isModalTiOpen}
        onClose={() => setIsModalTiOpen(false)}
        formTiData={formTiData}
        setFormTiData={setFormTiData}
        onSubmitTicketTI={handleSubmitTicketTI}
      />

      {/* Libro de Reclamaciones Virtual B2B */}
      <LibroReclamacionesModal
        isOpen={isLibroOpen}
        onClose={() => setIsLibroOpen(false)}
        onShowToast={onShowToast}
      />
    </section>
  );
};
