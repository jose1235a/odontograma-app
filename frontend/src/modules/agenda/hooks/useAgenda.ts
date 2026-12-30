import { useState, useMemo, useEffect } from 'react';
import { Doctor } from '../../../shared/types/dental.types';
import { Tenant } from '../../../shared/types/dental.types';
import {
  AgendaEvent,
  AgendaViewMode,
  INITIAL_AGENDA_CITAS,
  HORAS_JORNADA,
} from '../types/agenda.types';

interface UseAgendaProps {
  doctors: Doctor[];
  externalCitas?: AgendaEvent[];
  onUpdateCitas?: (citas: AgendaEvent[]) => void;
  activeTenant: Tenant;
  onShowToast?: (msg: string, type?: 'ok' | 'warn' | 'err') => void;
  initialDoctorId?: string;
}

export const useAgenda = ({
  doctors,
  externalCitas,
  onUpdateCitas,
  activeTenant,
  onShowToast,
  initialDoctorId,
}: UseAgendaProps) => {
  // Estado local sincronizado con localStorage si no se provee externo
  const [internalCitas, setInternalCitas] = useState<AgendaEvent[]>(() => {
    try {
      const saved = localStorage.getItem('dentalfc_citas_agenda');
      if (saved) return JSON.parse(saved);
    } catch {}
    return INITIAL_AGENDA_CITAS;
  });

  const citas = externalCitas || internalCitas;

  const updateCitasList = (newCitas: AgendaEvent[]) => {
    if (onUpdateCitas) {
      onUpdateCitas(newCitas);
    } else {
      setInternalCitas(newCitas);
      try {
        localStorage.setItem('dentalfc_citas_agenda', JSON.stringify(newCitas));
      } catch {}
    }
  };

  // Filtros de navegación
  const [selectedDoc, setSelectedDoc] = useState<string>(initialDoctorId || 'todos');

  useEffect(() => {
    if (initialDoctorId) {
      setSelectedDoc(initialDoctorId);
    }
  }, [initialDoctorId]);

  const [selectedEstado, setSelectedEstado] = useState<string>('todos');
  const [fechaAgenda, setFechaAgenda] = useState<string>('2026-10-24');
  const [viewMode, setViewMode] = useState<AgendaViewMode>('matriz');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [showAllSedes, setShowAllSedes] = useState<boolean>(false);

  // Modal de Detalle y Gestión Rápida de Cita
  const [selectedCita, setSelectedCita] = useState<AgendaEvent | null>(null);

  // Formato en español de la fecha seleccionada
  const formattedDateDisplay = useMemo(() => {
    try {
      const [year, month, day] = fechaAgenda.split('-').map(Number);
      const dateObj = new Date(year, month - 1, day);
      const days = ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'];
      const months = [
        'Enero',
        'Febrero',
        'Marzo',
        'Abril',
        'Mayo',
        'Junio',
        'Julio',
        'Agosto',
        'Septiembre',
        'Octubre',
        'Noviembre',
        'Diciembre',
      ];
      const dayName = days[dateObj.getDay()];
      const monthName = months[dateObj.getMonth()];
      return `${dayName}, ${day} de ${monthName} de ${year}`;
    } catch {
      return fechaAgenda;
    }
  }, [fechaAgenda]);

  // Navegación de fecha
  const changeDateByDays = (days: number) => {
    const [year, month, day] = fechaAgenda.split('-').map(Number);
    const dateObj = new Date(year, month - 1, day);
    dateObj.setDate(dateObj.getDate() + days);
    const y = dateObj.getFullYear();
    const m = String(dateObj.getMonth() + 1).padStart(2, '0');
    const d = String(dateObj.getDate()).padStart(2, '0');
    setFechaAgenda(`${y}-${m}-${d}`);
  };

  const setToday = () => {
    const today = new Date();
    const y = today.getFullYear();
    const m = String(today.getMonth() + 1).padStart(2, '0');
    const d = String(today.getDate()).padStart(2, '0');
    setFechaAgenda(`${y}-${m}-${d}`);
  };

  // Filtrado de citas del día actual seleccionado y discriminación por sede activa
  const dayCitas = useMemo(() => {
    return citas.filter((c) => {
      if (c.fecha !== fechaAgenda) return false;
      if (showAllSedes) return true;
      const citaTenant = c.tenantId || 'TENANT-001';
      return citaTenant === activeTenant.id;
    });
  }, [citas, fechaAgenda, activeTenant.id, showAllSedes]);

  // Citas filtradas por los controles (doctor, estado, búsqueda)
  const filteredCitas = useMemo(() => {
    return dayCitas.filter((c) => {
      if (selectedDoc !== 'todos' && c.doctor !== selectedDoc) return false;
      if (selectedEstado !== 'todos' && c.estado !== selectedEstado) return false;
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase().trim();
        const matchesName = c.paciente.toLowerCase().includes(q);
        const matchesTreat = c.tratamiento.toLowerCase().includes(q);
        const matchesHc = c.hc.toLowerCase().includes(q);
        const matchesBox = c.box.toLowerCase().includes(q);
        if (!matchesName && !matchesTreat && !matchesHc && !matchesBox) return false;
      }
      return true;
    });
  }, [dayCitas, selectedDoc, selectedEstado, searchQuery]);

  // Doctores a desplegar en la Matriz
  const displayDoctors = useMemo(() => {
    if (selectedDoc !== 'todos') {
      const doc = doctors.find((d) => d.id === selectedDoc);
      return doc ? [doc] : doctors.slice(0, 4);
    }
    return doctors.slice(0, 4);
  }, [doctors, selectedDoc]);

  // KPIs de la jornada actual
  const totalCitasDia = dayCitas.length;
  const totalConfirmadas = dayCitas.filter((c) => c.estado === 'Confirmada').length;
  const totalPorConfirmar = dayCitas.filter((c) => c.estado === 'Por confirmar').length;
  const totalRealizadas = dayCitas.filter(
    (c) => c.estado === 'Realizada' || c.estado === 'Atendida'
  ).length;
  const totalCanceladas = dayCitas.filter((c) => c.estado === 'Cancelada').length;
  const ingresosProyectados = dayCitas
    .filter((c) => c.estado !== 'Cancelada')
    .reduce((sum, c) => sum + c.costo, 0);

  const capacidadSlots = displayDoctors.length * HORAS_JORNADA.length;
  const ocupacionPct = Math.min(100, Math.round((dayCitas.length / (capacidadSlots || 1)) * 100));

  // Manejador para cambiar estado de cita
  const handleUpdateCitaStatus = (citaId: string, nuevoEstado: AgendaEvent['estado']) => {
    const updated = citas.map((c) => (c.id === citaId ? { ...c, estado: nuevoEstado } : c));
    updateCitasList(updated);

    if (selectedCita && selectedCita.id === citaId) {
      setSelectedCita({ ...selectedCita, estado: nuevoEstado });
    }

    onShowToast?.(`Cita actualizada a estado: ${nuevoEstado}`, 'ok');
  };

  // Enviar recordatorio por WhatsApp
  const handleSendWhatsAppReminder = (cita: AgendaEvent) => {
    const docObj = doctors.find((d) => d.id === cita.doctor);
    const docName = docObj?.nombre || 'tu especialista';
    const tel = (cita.telefono || '987654321').replace(/\D/g, '');
    const msg = `Hola ${cita.paciente}, te recordamos tu cita odontológica para ${cita.tratamiento} programada para el día ${cita.fecha} a las ${cita.hora} hrs con ${docName} en ${activeTenant.nombreCorto || activeTenant.nombre} (Box: ${cita.box}). Por favor responde SI para confirmar tu asistencia. ¡Te esperamos!`;
    const url = `https://wa.me/51${tel}?text=${encodeURIComponent(msg)}`;
    window.open(url, '_blank');
    onShowToast?.(`Recordatorio generado para ${cita.paciente}`, 'ok');
  };

  // Envío masivo de recordatorios
  const handleBulkReminders = () => {
    const pendientes = dayCitas.filter((c) => c.estado === 'Por confirmar');
    if (pendientes.length === 0) {
      onShowToast?.('No hay citas pendientes de confirmación para este día.', 'warn');
      return;
    }
    onShowToast?.(
      `Enviando recordatorios automáticos por WhatsApp a ${pendientes.length} pacientes...`,
      'ok'
    );
  };

  return {
    citas,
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
    handleSendWhatsAppReminder,
    handleBulkReminders,
  };
};

