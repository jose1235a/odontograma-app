import { useState } from 'react';
import { Paciente, Doctor } from '../../../shared/types/dental.types';
import {
  EvolucionClinica,
  RecetaMedica,
  INITIAL_EVOLUCIONES,
  INITIAL_RECETAS,
} from '../types/fichaPaciente.types';

export const usePacienteEvolucionesRecetas = (
  paciente: Paciente,
  docList: Doctor[],
  onShowToast?: (msg: string, type?: 'ok' | 'warn' | 'err' | 'info') => void
) => {
  // Evoluciones SOAP
  const [evoluciones, setEvoluciones] = useState<EvolucionClinica[]>(() =>
    INITIAL_EVOLUCIONES.filter((e) => e.pacienteId === paciente.id || e.pacienteId === 1)
  );
  const [searchEvolucion, setSearchEvolucion] = useState('');
  const [isNewEvoOpen, setIsNewEvoOpen] = useState(false);
  const [newEvoDoctor, setNewEvoDoctor] = useState(docList[0]?.nombre || 'Dr. Diego Mendoza');
  const [newEvoMotivo, setNewEvoMotivo] = useState('');
  const [newEvoSubjetivo, setNewEvoSubjetivo] = useState('');
  const [newEvoObjetivo, setNewEvoObjetivo] = useState('');
  const [newEvoApreciacion, setNewEvoApreciacion] = useState('');
  const [newEvoPlan, setNewEvoPlan] = useState('');

  const currentEvoluciones = evoluciones.filter((e) => {
    if (searchEvolucion.trim()) {
      const q = searchEvolucion.toLowerCase();
      return (
        e.motivo.toLowerCase().includes(q) ||
        e.doctor.toLowerCase().includes(q) ||
        e.subjetivo.toLowerCase().includes(q) ||
        e.plan.toLowerCase().includes(q)
      );
    }
    return true;
  });

  const handleCreateEvolucion = (e: React.FormEvent) => {
    e.preventDefault();
    const docObj = docList.find((d) => d.nombre === newEvoDoctor);
    const newEntry: EvolucionClinica = {
      id: `EVO-${Date.now().toString().slice(-4)}`,
      pacienteId: paciente.id,
      fecha: new Date().toISOString().slice(0, 10),
      hora: new Date().toLocaleTimeString('es-PE', { hour: '2-digit', minute: '2-digit' }),
      doctor: newEvoDoctor,
      cop: docObj?.cop || 'COP 24510',
      motivo: newEvoMotivo || 'Control odontológico programado',
      subjetivo: newEvoSubjetivo,
      objetivo: newEvoObjetivo,
      apreciacion: newEvoApreciacion,
      plan: newEvoPlan,
    };

    setEvoluciones([newEntry, ...evoluciones]);
    setIsNewEvoOpen(false);
    onShowToast?.(`Nota de evolución SOAP registrada para ${paciente.nom}`);
    setNewEvoMotivo('');
    setNewEvoSubjetivo('');
    setNewEvoObjetivo('');
    setNewEvoApreciacion('');
    setNewEvoPlan('');
  };

  // Recetas Médicas
  const [recetas, setRecetas] = useState<RecetaMedica[]>(() =>
    INITIAL_RECETAS.filter((r) => r.pacienteId === paciente.id || r.pacienteId === 1)
  );
  const [isNewRecetaOpen, setIsNewRecetaOpen] = useState(false);
  const [newRecetaDoctor, setNewRecetaDoctor] = useState(docList[0]?.nombre || 'Dr. Diego Mendoza');
  const [newMedNombre, setNewMedNombre] = useState('');
  const [newMedDosis, setNewMedDosis] = useState('');
  const [newMedFrecuencia, setNewMedFrecuencia] = useState('');
  const [newMedDuracion, setNewMedDuracion] = useState('');
  const [newMedIndicacion, setNewMedIndicacion] = useState('');

  const cleanPhone = paciente.tel.replace(/\D/g, '');

  const handleCreateReceta = (e: React.FormEvent) => {
    e.preventDefault();
    const docObj = docList.find((d) => d.nombre === newRecetaDoctor);
    const newEntry: RecetaMedica = {
      id: `REC-${Date.now().toString().slice(-4)}`,
      pacienteId: paciente.id,
      fecha: new Date().toISOString().slice(0, 10),
      doctor: newRecetaDoctor,
      cop: docObj?.cop || 'COP 24510',
      items: [
        {
          nombre: newMedNombre,
          dosis: newMedDosis,
          frecuencia: newMedFrecuencia,
          duracion: newMedDuracion,
          indicacion: newMedIndicacion,
        },
      ],
    };

    setRecetas([newEntry, ...recetas]);
    setIsNewRecetaOpen(false);
    onShowToast?.(`Receta médica generada para ${paciente.nom}`);
    setNewMedNombre('');
    setNewMedDosis('');
    setNewMedFrecuencia('');
    setNewMedDuracion('');
    setNewMedIndicacion('');
  };

  const handleShareWhatsAppReceta = (receta: RecetaMedica) => {
    let msg = `*RECETA MÉDICA*\n`;
    msg += `Paciente: ${paciente.nom}\n`;
    msg += `Fecha: ${receta.fecha} | Prescribe: ${receta.doctor} (${receta.cop})\n\n`;
    receta.items.forEach((item, idx) => {
      msg += `*${idx + 1}. ${item.nombre}*\n`;
      msg += `  Dosis: ${item.dosis}\n`;
      msg += `  Frecuencia: ${item.frecuencia}\n`;
      msg += `  Duración: ${item.duracion}\n`;
      if (item.indicacion) msg += `  Indicación: ${item.indicacion}\n`;
      msg += `\n`;
    });
    msg += `Emitido digitalmente por Dental FC. Validez oficial para farmacias.`;
    const url = `https://wa.me/51${cleanPhone}?text=${encodeURIComponent(msg)}`;
    window.open(url, '_blank');
    onShowToast?.(`Receta enviada por WhatsApp a ${paciente.nom}`);
  };

  return {
    // Evoluciones
    evoluciones,
    currentEvoluciones,
    searchEvolucion,
    setSearchEvolucion,
    isNewEvoOpen,
    setIsNewEvoOpen,
    newEvoDoctor,
    setNewEvoDoctor,
    newEvoMotivo,
    setNewEvoMotivo,
    newEvoSubjetivo,
    setNewEvoSubjetivo,
    newEvoObjetivo,
    setNewEvoObjetivo,
    newEvoApreciacion,
    setNewEvoApreciacion,
    newEvoPlan,
    setNewEvoPlan,
    handleCreateEvolucion,
    // Recetas
    recetas,
    isNewRecetaOpen,
    setIsNewRecetaOpen,
    newRecetaDoctor,
    setNewRecetaDoctor,
    newMedNombre,
    setNewMedNombre,
    newMedDosis,
    setNewMedDosis,
    newMedFrecuencia,
    setNewMedFrecuencia,
    newMedDuracion,
    setNewMedDuracion,
    newMedIndicacion,
    setNewMedIndicacion,
    handleCreateReceta,
    handleShareWhatsAppReceta,
  };
};

