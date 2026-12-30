import React, { useState, useMemo } from 'react';
import { HistoriaModuleProps, HistoriaTabType, EvolucionClinica, RecetaMedica, INITIAL_EVOLUCIONES, INITIAL_RECETAS, INITIAL_DIAGNOSTICOS } from './types/historia.types';
import { HistoriaHero } from './components/HistoriaHero';
import { HistoriaPatientSelector } from './components/HistoriaPatientSelector';
import { TabHistoriaOdontograma } from './tabs/TabHistoriaOdontograma';
import { TabHistoriaEvoluciones } from './tabs/TabHistoriaEvoluciones';
import { TabHistoriaRecetas } from './tabs/TabHistoriaRecetas';
import { TabHistoriaDiagnosticos } from './tabs/TabHistoriaDiagnosticos';
import { TabHistoriaAntecedentes } from './tabs/TabHistoriaAntecedentes';
import { ModalHistoriaNuevaEvo } from './modals/ModalHistoriaNuevaEvo';
import { ModalHistoriaNuevaReceta } from './modals/ModalHistoriaNuevaReceta';

// Re-exportar tipos y datos para compatibilidad de importaciones
export * from './types/historia.types';

export const HistoriaModule: React.FC<HistoriaModuleProps> = ({
  pacientes,
  selectedPacienteId: propSelectedPacienteId,
  selectedPacienteIdProp,
  doctors,
  initialOdontoData,
  onSaveOdontograma,
  onShowToast,
}) => {
  // Estado del Paciente Seleccionado
  const [selectedPacienteId, setSelectedPacienteId] = useState<number>(
    propSelectedPacienteId || selectedPacienteIdProp || (pacientes[0] ? pacientes[0].id : 1)
  );

  // Pestaña Activa
  const [activeTab, setActiveTab] = useState<HistoriaTabType>('evoluciones');

  // Filtro de búsqueda en evoluciones
  const [searchEvolucion, setSearchEvolucion] = useState('');

  // Estados de datos
  const [evoluciones, setEvoluciones] = useState<EvolucionClinica[]>(INITIAL_EVOLUCIONES);
  const [recetas, setRecetas] = useState<RecetaMedica[]>(INITIAL_RECETAS);
  const [diagnosticos] = useState(INITIAL_DIAGNOSTICOS);

  // Modales
  const [isNewEvoOpen, setIsNewEvoOpen] = useState(false);
  const [isNewRecetaOpen, setIsNewRecetaOpen] = useState(false);

  // Formulario Nueva Evolución SOAP
  const [newEvoDoctor, setNewEvoDoctor] = useState(doctors[0]?.nombre || 'Dra. Valeria Ríos');
  const [newEvoMotivo, setNewEvoMotivo] = useState('');
  const [newEvoSubjetivo, setNewEvoSubjetivo] = useState('');
  const [newEvoObjetivo, setNewEvoObjetivo] = useState('');
  const [newEvoApreciacion, setNewEvoApreciacion] = useState('');
  const [newEvoPlan, setNewEvoPlan] = useState('');

  // Formulario Nueva Receta
  const [newRecetaDoctor, setNewRecetaDoctor] = useState(doctors[0]?.nombre || 'Dra. Valeria Ríos');
  const [newMedNombre, setNewMedNombre] = useState('');
  const [newMedDosis, setNewMedDosis] = useState('');
  const [newMedFrecuencia, setNewMedFrecuencia] = useState('');
  const [newMedDuracion, setNewMedDuracion] = useState('');
  const [newMedIndicacion, setNewMedIndicacion] = useState('');

  const currentPaciente = useMemo(() => {
    return pacientes.find((p) => p.id === selectedPacienteId) || pacientes[0];
  }, [pacientes, selectedPacienteId]);

  const currentEvoluciones = useMemo(() => {
    let list = evoluciones.filter((e) => e.pacienteId === selectedPacienteId);
    if (searchEvolucion.trim()) {
      const q = searchEvolucion.toLowerCase();
      list = list.filter(
        (e) =>
          e.motivo.toLowerCase().includes(q) ||
          e.subjetivo.toLowerCase().includes(q) ||
          e.plan.toLowerCase().includes(q) ||
          e.doctor.toLowerCase().includes(q)
      );
    }
    return list;
  }, [evoluciones, selectedPacienteId, searchEvolucion]);

  const currentRecetas = useMemo(() => {
    return recetas.filter((r) => r.pacienteId === selectedPacienteId);
  }, [recetas, selectedPacienteId]);

  const currentDiagnosticos = useMemo(() => {
    return diagnosticos.filter((d) => d.pacienteId === selectedPacienteId);
  }, [diagnosticos, selectedPacienteId]);

  const handleExportPdf = () => {
    onShowToast?.(`Generando expediente clínico oficial de ${currentPaciente?.nom} en formato PDF...`, 'ok');
  };

  const handleCreateEvolucion = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newEvoMotivo.trim()) return;

    const docObj = doctors.find((d) => d.nombre === newEvoDoctor);
    const now = new Date();
    const nuevaEvo: EvolucionClinica = {
      id: `EVO-${Date.now().toString().slice(-4)}`,
      pacienteId: selectedPacienteId,
      fecha: now.toLocaleDateString('es-PE'),
      hora: now.toLocaleTimeString('es-PE', { hour: '2-digit', minute: '2-digit' }),
      doctor: newEvoDoctor,
      cop: docObj?.cop || 'COP-33620',
      motivo: newEvoMotivo,
      subjetivo: newEvoSubjetivo,
      objetivo: newEvoObjetivo,
      apreciacion: newEvoApreciacion,
      plan: newEvoPlan,
    };

    setEvoluciones([nuevaEvo, ...evoluciones]);
    setIsNewEvoOpen(false);
    setNewEvoMotivo('');
    setNewEvoSubjetivo('');
    setNewEvoObjetivo('');
    setNewEvoApreciacion('');
    setNewEvoPlan('');
    onShowToast?.(`Evolución SOAP guardada para ${currentPaciente?.nom}`, 'ok');
  };

  const handleCreateReceta = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMedNombre.trim()) return;

    const docObj = doctors.find((d) => d.nombre === newRecetaDoctor);
    const now = new Date();
    const nuevaReceta: RecetaMedica = {
      id: `REC-${Date.now().toString().slice(-4)}`,
      pacienteId: selectedPacienteId,
      fecha: now.toLocaleDateString('es-PE'),
      doctor: newRecetaDoctor,
      cop: docObj?.cop || 'COP-33620',
      items: [
        {
          nombre: newMedNombre,
          dosis: newMedDosis || '1 unidad',
          frecuencia: newMedFrecuencia || 'Cada 8 horas',
          duracion: newMedDuracion || 'Por 5 días',
          indicacion: newMedIndicacion,
        },
      ],
    };

    setRecetas([nuevaReceta, ...recetas]);
    setIsNewRecetaOpen(false);
    setNewMedNombre('');
    setNewMedDosis('');
    setNewMedFrecuencia('');
    setNewMedDuracion('');
    setNewMedIndicacion('');
    onShowToast?.(`Prescripción médica emitida con éxito`, 'ok');
  };

  const handleShareWhatsAppReceta = (rec: RecetaMedica) => {
    const medList = rec.items
      .map((i) => `• ${i.nombre} (${i.dosis}, ${i.frecuencia}, ${i.duracion})${i.indicacion ? ` - Nota: ${i.indicacion}` : ''}`)
      .join('\n');
    const msg = `*CLÍNICA DENTAL FJL - RECETA MÉDICA*\nPaciente: ${currentPaciente?.nom}\nFecha: ${rec.fecha}\nDr(a): ${rec.doctor} (${rec.cop})\n\n*Medicamentos prescritos:*\n${medList}\n\n_Por favor siga estrictamente las indicaciones de su odontólogo._`;
    const cleanPhone = currentPaciente?.tel.replace(/\D/g, '') || '';
    window.open(`https://wa.me/51${cleanPhone}?text=${encodeURIComponent(msg)}`, '_blank');
  };

  return (
    <section className="hc-module">
      <HistoriaHero
        evolucionesCount={currentEvoluciones.length}
        onExportPdf={handleExportPdf}
        onOpenNewEvo={() => setIsNewEvoOpen(true)}
      />

      <HistoriaPatientSelector
        pacientes={pacientes}
        selectedPacienteId={selectedPacienteId}
        onSelectPaciente={setSelectedPacienteId}
        currentPaciente={currentPaciente}
        activeTab={activeTab}
        onSetActiveTab={setActiveTab}
      />

      {activeTab === 'odontograma' && (
        <TabHistoriaOdontograma
          pacientes={pacientes}
          selectedPacienteId={selectedPacienteId}
          initialOdontoData={initialOdontoData}
          currentPaciente={currentPaciente}
          onSaveOdontograma={onSaveOdontograma}
          onShowToast={onShowToast}
        />
      )}

      {activeTab === 'evoluciones' && (
        <TabHistoriaEvoluciones
          evoluciones={currentEvoluciones}
          searchEvolucion={searchEvolucion}
          onSearchChange={setSearchEvolucion}
          onOpenNewEvoModal={() => setIsNewEvoOpen(true)}
        />
      )}

      {activeTab === 'recetas' && (
        <TabHistoriaRecetas
          recetas={currentRecetas}
          onOpenNewRecetaModal={() => setIsNewRecetaOpen(true)}
          onShareWhatsApp={handleShareWhatsAppReceta}
          onExportPdf={(rec) => onShowToast?.(`Descargando receta digital ${rec.id} en formato PDF...`, 'ok')}
        />
      )}

      {activeTab === 'diagnosticos' && (
        <TabHistoriaDiagnosticos diagnosticos={currentDiagnosticos} />
      )}

      {activeTab === 'antecedentes' && (
        <TabHistoriaAntecedentes onShowToast={onShowToast} />
      )}

      <ModalHistoriaNuevaEvo
        isOpen={isNewEvoOpen}
        onClose={() => setIsNewEvoOpen(false)}
        paciente={currentPaciente || null}
        doctors={doctors}
        doctor={newEvoDoctor}
        setDoctor={setNewEvoDoctor}
        motivo={newEvoMotivo}
        setMotivo={setNewEvoMotivo}
        subjetivo={newEvoSubjetivo}
        setSubjetivo={setNewEvoSubjetivo}
        objetivo={newEvoObjetivo}
        setObjetivo={setNewEvoObjetivo}
        apreciacion={newEvoApreciacion}
        setApreciacion={setNewEvoApreciacion}
        plan={newEvoPlan}
        setPlan={setNewEvoPlan}
        onSubmit={handleCreateEvolucion}
      />

      <ModalHistoriaNuevaReceta
        isOpen={isNewRecetaOpen}
        onClose={() => setIsNewRecetaOpen(false)}
        paciente={currentPaciente || null}
        doctors={doctors}
        doctor={newRecetaDoctor}
        setDoctor={setNewRecetaDoctor}
        medNombre={newMedNombre}
        setMedNombre={setNewMedNombre}
        medDosis={newMedDosis}
        setMedDosis={setNewMedDosis}
        medFrecuencia={newMedFrecuencia}
        setMedFrecuencia={setNewMedFrecuencia}
        medDuracion={newMedDuracion}
        setMedDuracion={setNewMedDuracion}
        medIndicacion={newMedIndicacion}
        setMedIndicacion={setNewMedIndicacion}
        onSubmit={handleCreateReceta}
      />
    </section>
  );
};
