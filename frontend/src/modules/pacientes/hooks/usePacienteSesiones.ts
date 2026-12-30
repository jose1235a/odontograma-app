import { useState } from 'react';
import { Paciente, Doctor } from '../../../shared/types/dental.types';
import { SesionEjecucion } from '../types/fichaPaciente.types';
import { SchedulingSesionState } from '../modals/ModalProgramarSesion';

export const INITIAL_SESIONES_STATE: Record<string, SesionEjecucion[]> = {
  'T-016': [
    {
      id: 'S1',
      num: 1,
      fecha: '15/08/2026',
      hora: '10:00',
      duracionMin: 45,
      doctor: 'Dra. Valeria Ríos',
      box: 'Consultorio 04 (Ortodoncia)',
      obs: 'Cementado de brackets metálicos Roth arcada superior e inferior. Arco 0.014 NiTi.',
      estado: 'realizada',
    },
    {
      id: 'S2',
      num: 2,
      fecha: '24/10/2026',
      hora: '11:30',
      duracionMin: 30,
      doctor: 'Dra. Valeria Ríos',
      box: 'Consultorio 04 (Ortodoncia)',
      obs: 'Control mensual, cambio a arco 0.016x0.022 y colocación de elásticos intermaxilares.',
      estado: 'realizada',
    },
    {
      id: 'S3',
      num: 3,
      fecha: '20/11/2026',
      hora: '16:30',
      duracionMin: 30,
      doctor: 'Dra. Valeria Ríos',
      box: 'Consultorio 04 (Ortodoncia)',
      obs: 'Próxima sesión: Evaluación de cierre de espacios en sector canino.',
      estado: 'pendiente',
    },
  ],
  'T-005': [
    {
      id: 'S10',
      num: 1,
      fecha: '20/10/2026',
      hora: '09:00',
      duracionMin: 30,
      doctor: 'Dr. Diego Mendoza',
      box: 'Consultorio 01 (Principal - General)',
      obs: 'Apertura de cavidad oclusomesial y grabado ácido.',
      estado: 'realizada',
    },
    {
      id: 'S11',
      num: 2,
      fecha: '02/11/2026',
      hora: '15:00',
      duracionMin: 45,
      doctor: 'Dr. Diego Mendoza',
      box: 'Consultorio 01 (Principal - General)',
      obs: 'Restauración definitiva con resina nanoparticulada A2 y pulido final.',
      estado: 'pendiente',
    },
  ],
};

export const usePacienteSesiones = (
  paciente: Paciente,
  docList: Doctor[],
  onShowToast?: (msg: string, type?: 'ok' | 'warn' | 'err' | 'info') => void
) => {
  const [expandedTratId, setExpandedTratId] = useState<string | null>('T-016');
  const [sesionesState, setSesionesState] = useState<Record<string, SesionEjecucion[]>>(INITIAL_SESIONES_STATE);
  const [schedulingSesion, setSchedulingSesion] = useState<SchedulingSesionState | null>(null);

  const handleOpenScheduleSesion = (tratId: string, tratNombre: string, ses: SesionEjecucion) => {
    let dateVal = ses.fecha;
    if (dateVal.includes('/')) {
      const parts = dateVal.split('/');
      if (parts.length === 3) {
        dateVal = `${parts[2]}-${parts[1].padStart(2, '0')}-${parts[0].padStart(2, '0')}`;
      }
    }
    setSchedulingSesion({
      tratamientoId: tratId,
      tratamientoNombre: tratNombre,
      sesionId: ses.id,
      num: ses.num,
      fecha: dateVal || '2026-11-20',
      hora: ses.hora || '16:30',
      duracionMin: ses.duracionMin || 30,
      doctor: ses.doctor || docList[0]?.nombre || 'Dra. Valeria Ríos',
      box: ses.box || 'Consultorio 04 (Ortodoncia)',
      obs: ses.obs,
    });
  };

  const handleSaveScheduleSesion = () => {
    if (!schedulingSesion) return;

    let displayFecha = schedulingSesion.fecha;
    if (displayFecha.includes('-')) {
      const parts = displayFecha.split('-');
      if (parts.length === 3) {
        displayFecha = `${parts[2]}/${parts[1]}/${parts[0]}`;
      }
    }

    setSesionesState((prev) => ({
      ...prev,
      [schedulingSesion.tratamientoId]: prev[schedulingSesion.tratamientoId].map((s) =>
        s.id === schedulingSesion.sesionId
          ? {
              ...s,
              fecha: displayFecha,
              hora: schedulingSesion.hora,
              duracionMin: schedulingSesion.duracionMin,
              doctor: schedulingSesion.doctor,
              box: schedulingSesion.box,
              obs: schedulingSesion.obs,
            }
          : s
      ),
    }));

    try {
      const saved = localStorage.getItem('dentalfc_citas_agenda');
      const currentCitas = saved ? JSON.parse(saved) : [];
      const newEvent = {
        id: `c-sesion-${Date.now()}`,
        doctor: docList.find((d) => d.nombre === schedulingSesion.doctor)?.id || 'D4',
        paciente: paciente.nom,
        hc: `HC-0000${paciente.id}`,
        tratamiento: `${schedulingSesion.tratamientoNombre} — Sesión ${schedulingSesion.num}`,
        fecha: schedulingSesion.fecha,
        hora: schedulingSesion.hora,
        duracion: schedulingSesion.duracionMin,
        box: schedulingSesion.box,
        motivo: schedulingSesion.obs || 'Sesión de tratamiento clínico',
        estado: 'programada',
      };
      currentCitas.push(newEvent);
      localStorage.setItem('dentalfc_citas_agenda', JSON.stringify(currentCitas));
    } catch (e) {
      console.warn('Error al sincronizar con agenda:', e);
    }

    onShowToast?.(
      `Sesión ${schedulingSesion.num} agendada para el ${displayFecha} a las ${schedulingSesion.hora} hrs en ${schedulingSesion.box}.`,
      'ok'
    );
    setSchedulingSesion(null);
  };

  const handleAddExtraSesion = (tratId: string, tratNombre: string) => {
    const currentList = sesionesState[tratId] || [];
    const nextNum = currentList.length + 1;
    const newSesion: SesionEjecucion = {
      id: `S-${tratId}-${Date.now()}`,
      num: nextNum,
      fecha: '2026-12-15',
      hora: '16:00',
      duracionMin: 30,
      doctor: docList[0]?.nombre || 'Dra. Valeria Ríos',
      box: tratId === 'T-016' ? 'Consultorio 04 (Ortodoncia)' : 'Consultorio 01 (Principal - General)',
      obs: `Sesión ${nextNum}: Control y evaluación clínica complementaria.`,
      estado: 'pendiente',
    };
    setSesionesState((prev) => ({
      ...prev,
      [tratId]: [...(prev[tratId] || []), newSesion],
    }));
    onShowToast?.(`Sesión ${nextNum} añadida al tratamiento ${tratNombre}`);
  };

  return {
    expandedTratId,
    setExpandedTratId,
    sesionesState,
    setSesionesState,
    schedulingSesion,
    setSchedulingSesion,
    handleOpenScheduleSesion,
    handleSaveScheduleSesion,
    handleAddExtraSesion,
  };
};

