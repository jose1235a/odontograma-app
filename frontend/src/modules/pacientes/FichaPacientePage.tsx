import React, { useState, useEffect, useMemo, useRef } from 'react';
import {
  DiagnosticoCIE10,
  OdontogramaData,
} from '../../shared/types/dental.types';
import {
  INITIAL_DOCS,
  INITIAL_DIAGNOSTICOS_CIE10,
} from '../../shared/data/mockData';
import './PacientesModule.css';
import './FichaPacientePage.css';
import '../historia/HistoriaModule.css';

// Tipos modularizados
import {
  EvolucionClinica,
  RecetaMedica,
  SesionEjecucion,
  OdontoAuditItem,
  FichaPacientePageProps,
  FichaTabType,
  INITIAL_ODONTO_AUDIT,
  PLANTILLAS_CONSENTIMIENTO,
  getAvatarClass,
} from './types/fichaPaciente.types';

// Re-exportar tipos para mantener retrocompatibilidad exacta
export type { EvolucionClinica, RecetaMedica, SesionEjecucion, OdontoAuditItem };

// Utilidades y cálculos del odontograma
import {
  DEFAULT_PATIENT_ODONTO_DATA,
  calculateOdontoStats,
  calculateActiveFindingsList,
} from './utils/fichaOdontoCalculations';

// Hooks desacoplados de dominio
import { usePacienteSesiones } from './hooks/usePacienteSesiones';
import { usePacienteEvolucionesRecetas } from './hooks/usePacienteEvolucionesRecetas';
import { usePacienteArchivosConsentimientos } from './hooks/usePacienteArchivosConsentimientos';

// Componentes desacoplados de presentación y barras
import { FichaOdontoFullscreenView } from './components/FichaOdontoFullscreenView';
import { FichaPacienteTopBar } from './components/FichaPacienteTopBar';
import { PacienteHeroCard } from './components/PacienteHeroCard';
import { PacienteNavTabs } from './components/PacienteNavTabs';
import { FichaPacienteModals } from './components/FichaPacienteModals';

// Componentes de pestañas
import { TabCitasPaciente } from './tabs/TabCitasPaciente';
import { TabTratamientosPaciente } from './tabs/TabTratamientosPaciente';
import { TabEvolucionesSOAP } from './tabs/TabEvolucionesSOAP';
import { TabRecetasPaciente } from './tabs/TabRecetasPaciente';
import { TabPagosPaciente } from './tabs/TabPagosPaciente';
import { TabOdontogramaHistoria } from './tabs/TabOdontogramaHistoria';
import { TabArchivosPaciente } from './tabs/TabArchivosPaciente';
import { TabConsentimientosPaciente } from './tabs/TabConsentimientosPaciente';
import { TabDiagnosticosCIE10 } from './tabs/TabDiagnosticosCIE10';

export const FichaPacientePage: React.FC<FichaPacientePageProps> = ({
  paciente,
  doctors,
  initialTab,
  onBack,
  onEditPaciente,
  onScheduleCita,
  onShowToast,
  onConsumirInsumos,
}) => {
  const [isOdontoViewOnly, setIsOdontoViewOnly] = useState<boolean>(initialTab === 'odonto');
  const [activeTab, setActiveTab] = useState<FichaTabType>(
    initialTab === 'datos' || initialTab === 'odonto' ? 'historia' : (initialTab as any) || 'citas'
  );

  useEffect(() => {
    if (initialTab) {
      if (initialTab === 'odonto') {
        setIsOdontoViewOnly(true);
      } else {
        setIsOdontoViewOnly(false);
        setActiveTab(initialTab === 'datos' ? 'citas' : (initialTab as any));
      }
    }
  }, [initialTab]);

  const docList = doctors && doctors.length > 0 ? doctors : INITIAL_DOCS;

  // 1. Hook de Foto, Archivos y Consentimientos
  const {
    pacienteFoto,
    avatarFileInputRef,
    isPhotoModalOpen,
    setIsPhotoModalOpen,
    handleAvatarUpload,
    handleRemoveAvatar,
    archivos,
    filteredArchivos,
    categoriaFilter,
    setCategoriaFilter,
    fileInputRef,
    handleFileUpload,
    handleDeleteArchivo,
    consentimientos,
    isConfigConsentOpen,
    setIsConfigConsentOpen,
    isNewConsentimientoOpen,
    setIsNewConsentimientoOpen,
    newConsentTitulo,
    setNewConsentTitulo,
    newConsentDesc,
    setNewConsentDesc,
    newConsentDoctor,
    setNewConsentDoctor,
    newConsentFile,
    newConsentFilePreview,
    newConsentFileName,
    setNewConsentFileName,
    newConsentTipo,
    setNewConsentTipo,
    newConsentHuella,
    setNewConsentHuella,
    newConsentFecha,
    setNewConsentFecha,
    selectedConsentView,
    setSelectedConsentView,
    consentFileInputRef,
    handleConsentFileUpload,
    handleCreateConsentimiento,
    handleDownloadConsentimiento,
  } = usePacienteArchivosConsentimientos(paciente, docList, onShowToast);

  // 2. Hook de Evoluciones SOAP y Recetas Médicas
  const {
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
  } = usePacienteEvolucionesRecetas(paciente, docList, onShowToast);

  // 3. Hook de Sesiones de Tratamiento
  const {
    expandedTratId,
    setExpandedTratId,
    sesionesState,
    setSesionesState,
    schedulingSesion,
    setSchedulingSesion,
    handleOpenScheduleSesion,
    handleSaveScheduleSesion,
    handleAddExtraSesion,
  } = usePacienteSesiones(paciente, docList, onShowToast);

  // 4. Diagnósticos CIE-10
  const [diagnosticos] = useState<DiagnosticoCIE10[]>(() =>
    INITIAL_DIAGNOSTICOS_CIE10.filter((d) => d.pacienteId === paciente.id || d.pacienteId === 1)
  );

  // 5. Odontograma y Hallazgos
  const [patientOdontoData, setPatientOdontoData] = useState<OdontogramaData>(() => {
    try {
      const saved = localStorage.getItem('dentalfc_odonto_updated');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed.pacienteId === paciente.id && parsed.data) {
          return parsed.data;
        }
      }
    } catch {}
    return DEFAULT_PATIENT_ODONTO_DATA;
  });

  const [odontoAuditLog, setOdontoAuditLog] = useState<OdontoAuditItem[]>(INITIAL_ODONTO_AUDIT);
  const [historiaViewMode, setHistoriaViewMode] = useState<'estado' | 'cronologico'>('estado');
  const [auditFilter, setAuditFilter] = useState<string>('all');

  const odontoStats = useMemo(() => calculateOdontoStats(patientOdontoData), [patientOdontoData]);
  const activeFindingsList = useMemo(() => calculateActiveFindingsList(patientOdontoData), [patientOdontoData]);

  const handleSaveOdontograma = (newData: OdontogramaData) => {
    setPatientOdontoData(newData);
    try {
      localStorage.setItem(
        'dentalfc_odonto_updated',
        JSON.stringify({
          pacienteId: paciente.id,
          data: newData,
          timestamp: Date.now(),
        })
      );
    } catch {}
    const docObj = docList[0];
    const newEntry: OdontoAuditItem = {
      id: `OD-LOG-${Date.now().toString().slice(-4)}`,
      fecha: new Date().toLocaleDateString('es-PE'),
      hora: new Date().toLocaleTimeString('es-PE', { hour: '2-digit', minute: '2-digit' }),
      doctor: docObj?.nombre || 'Dr. Diego Mendoza',
      cop: docObj?.cop || 'COP 24510',
      pieza: 16,
      tipo: 'caries',
      detalle: 'Modificación del Odontograma FDI guardada y sincronizada con el expediente.',
      accion: 'Tratamiento Realizado',
    };
    setOdontoAuditLog((prev) => [newEntry, ...prev]);
    onShowToast?.(`Odontograma de ${paciente.nom} guardado correctamente`);
  };

  // Menú '+ Más'
  const [isMoreOpen, setIsMoreOpen] = useState(false);
  const moreDropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (moreDropdownRef.current && !moreDropdownRef.current.contains(event.target as Node)) {
        setIsMoreOpen(false);
      }
    };
    if (isMoreOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isMoreOpen]);

  const avatarColorClass = getAvatarClass(paciente.id);
  const initials = paciente.nom
    .split(' ')
    .map((n) => n[0])
    .slice(0, 2)
    .join('');
  const isMoroso = paciente.est === 'Moroso';
  const cleanPhone = paciente.tel.replace(/\D/g, '');
  const waUrl = `https://wa.me/51${cleanPhone}?text=Hola%20${encodeURIComponent(paciente.nom)},%20te%20saludamos%20de%20la%20cl%C3%ADnica%20Dental%20FC.`;

  // Si está en modo odontograma exclusivo
  if (isOdontoViewOnly) {
    return (
      <FichaOdontoFullscreenView
        paciente={paciente}
        patientOdontoData={patientOdontoData}
        odontoAuditLog={odontoAuditLog}
        onBackToExpediente={() => {
          setIsOdontoViewOnly(false);
          setActiveTab('historia');
        }}
        onSaveOdontograma={handleSaveOdontograma}
        onShowToast={onShowToast}
      />
    );
  }

  return (
    <div className="ficha-paciente-page" style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
      {/* 1. Barra de Retorno y Acciones */}
      <FichaPacienteTopBar
        paciente={paciente}
        onBack={onBack}
        onEditPaciente={onEditPaciente}
        onGoToOdontograma={() => setIsOdontoViewOnly(true)}
        onScheduleCita={onScheduleCita}
        onShowToast={onShowToast}
      />

      {/* 2. Cabecera Hero del Paciente */}
      <PacienteHeroCard
        paciente={paciente}
        pacienteFoto={pacienteFoto}
        avatarFileInputRef={avatarFileInputRef}
        onAvatarUpload={handleAvatarUpload}
        onOpenPhotoModal={() => setIsPhotoModalOpen(true)}
        avatarColorClass={avatarColorClass}
        initials={initials}
        isMoroso={isMoroso}
        cleanPhone={cleanPhone}
        waUrl={waUrl}
      />

      {/* 3. Navegación de Pestañas */}
      <PacienteNavTabs
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        isMoreOpen={isMoreOpen}
        setIsMoreOpen={setIsMoreOpen}
        moreDropdownRef={moreDropdownRef}
        evolucionesCount={currentEvoluciones.length}
        recetasCount={recetas.length}
        archivosCount={archivos.length}
        consentimientosCount={consentimientos.length}
        diagnosticosCount={diagnosticos.length}
      />

      {/* 4. Renderizado Dinámico de Pestañas */}
      {activeTab === 'citas' && (
        <TabCitasPaciente
          paciente={paciente}
          onScheduleCita={onScheduleCita}
          onShowToast={onShowToast}
        />
      )}

      {activeTab === 'trat' && (
        <TabTratamientosPaciente
          expandedTratId={expandedTratId}
          setExpandedTratId={setExpandedTratId}
          sesionesState={sesionesState}
          setSesionesState={setSesionesState}
          handleAddExtraSesion={handleAddExtraSesion}
          handleOpenScheduleSesion={handleOpenScheduleSesion}
          onConsumirInsumos={onConsumirInsumos}
          onOpenConfigConsent={() => setIsConfigConsentOpen(true)}
          onShowToast={onShowToast}
        />
      )}

      {activeTab === 'evoluciones' && (
        <TabEvolucionesSOAP
          currentEvoluciones={currentEvoluciones}
          searchEvolucion={searchEvolucion}
          setSearchEvolucion={setSearchEvolucion}
          onOpenNewEvo={() => setIsNewEvoOpen(true)}
        />
      )}

      {activeTab === 'recetas' && (
        <TabRecetasPaciente
          recetas={recetas}
          onOpenNewReceta={() => setIsNewRecetaOpen(true)}
          onShareWhatsApp={handleShareWhatsAppReceta}
          onShowToast={onShowToast}
        />
      )}

      {activeTab === 'pagos' && (
        <TabPagosPaciente
          paciente={paciente}
          pacienteNom={paciente.nom}
          isMoroso={isMoroso}
          onShowToast={onShowToast}
        />
      )}

      {activeTab === 'historia' && (
        <TabOdontogramaHistoria
          paciente={paciente}
          historiaViewMode={historiaViewMode}
          setHistoriaViewMode={setHistoriaViewMode}
          auditFilter={auditFilter}
          setAuditFilter={setAuditFilter}
          activeFindingsList={activeFindingsList}
          odontoStats={odontoStats}
          odontoAuditLog={odontoAuditLog}
          onGoToOdontograma={() => setIsOdontoViewOnly(true)}
          onShowToast={onShowToast}
        />
      )}

      {activeTab === 'archivos' && (
        <TabArchivosPaciente
          filteredArchivos={filteredArchivos}
          archivos={archivos}
          categoriaFilter={categoriaFilter}
          setCategoriaFilter={setCategoriaFilter}
          fileInputRef={fileInputRef}
          onFileUpload={handleFileUpload}
          onDeleteArchivo={handleDeleteArchivo}
          onShowToast={onShowToast}
        />
      )}

      {activeTab === 'consentimientos' && (
        <TabConsentimientosPaciente
          consentimientos={consentimientos}
          onDescargarFormatoBlanco={() => setIsConfigConsentOpen(true)}
          onOpenUploadModal={() => {
            setNewConsentTitulo(PLANTILLAS_CONSENTIMIENTO[0].titulo);
            setNewConsentDesc(PLANTILLAS_CONSENTIMIENTO[0].desc);
            setNewConsentFileName('');
            setNewConsentTipo('pdf');
            setNewConsentHuella(true);
            setIsNewConsentimientoOpen(true);
          }}
          onSelectConsentView={setSelectedConsentView}
          onDownloadConsentimiento={handleDownloadConsentimiento}
        />
      )}

      {activeTab === 'diagnosticos' && (
        <TabDiagnosticosCIE10 diagnosticos={diagnosticos} onShowToast={onShowToast} />
      )}

      {/* 5. Modales Agrupados y Desacoplados */}
      <FichaPacienteModals
        paciente={paciente}
        docList={docList}
        isNewEvoOpen={isNewEvoOpen}
        onCloseNewEvo={() => setIsNewEvoOpen(false)}
        newEvoDoctor={newEvoDoctor}
        setNewEvoDoctor={setNewEvoDoctor}
        newEvoMotivo={newEvoMotivo}
        setNewEvoMotivo={setNewEvoMotivo}
        newEvoSubjetivo={newEvoSubjetivo}
        setNewEvoSubjetivo={setNewEvoSubjetivo}
        newEvoObjetivo={newEvoObjetivo}
        setNewEvoObjetivo={setNewEvoObjetivo}
        newEvoApreciacion={newEvoApreciacion}
        setNewEvoApreciacion={setNewEvoApreciacion}
        newEvoPlan={newEvoPlan}
        setNewEvoPlan={setNewEvoPlan}
        onCreateEvolucion={handleCreateEvolucion}
        isNewRecetaOpen={isNewRecetaOpen}
        onCloseNewReceta={() => setIsNewRecetaOpen(false)}
        newRecetaDoctor={newRecetaDoctor}
        setNewRecetaDoctor={setNewRecetaDoctor}
        newMedNombre={newMedNombre}
        setNewMedNombre={setNewMedNombre}
        newMedDosis={newMedDosis}
        setNewMedDosis={setNewMedDosis}
        newMedFrecuencia={newMedFrecuencia}
        setNewMedFrecuencia={setNewMedFrecuencia}
        newMedDuracion={newMedDuracion}
        setNewMedDuracion={setNewMedDuracion}
        newMedIndicacion={newMedIndicacion}
        setNewMedIndicacion={setNewMedIndicacion}
        onCreateReceta={handleCreateReceta}
        schedulingSesion={schedulingSesion}
        setSchedulingSesion={setSchedulingSesion}
        onSaveScheduleSesion={handleSaveScheduleSesion}
        isPhotoModalOpen={isPhotoModalOpen}
        onClosePhotoModal={() => setIsPhotoModalOpen(false)}
        pacienteFoto={pacienteFoto}
        onRemovePhoto={handleRemoveAvatar}
        onTriggerAvatarUpload={() => {
          avatarFileInputRef.current?.click();
          setIsPhotoModalOpen(false);
        }}
        isNewConsentimientoOpen={isNewConsentimientoOpen}
        onCloseNewConsentimiento={() => setIsNewConsentimientoOpen(false)}
        newConsentTitulo={newConsentTitulo}
        setNewConsentTitulo={setNewConsentTitulo}
        newConsentDesc={newConsentDesc}
        setNewConsentDesc={setNewConsentDesc}
        newConsentDoctor={newConsentDoctor}
        setNewConsentDoctor={setNewConsentDoctor}
        newConsentFecha={newConsentFecha}
        setNewConsentFecha={setNewConsentFecha}
        newConsentFile={newConsentFile}
        newConsentFilePreview={newConsentFilePreview}
        newConsentFileName={newConsentFileName}
        newConsentTipo={newConsentTipo}
        newConsentHuella={newConsentHuella}
        setNewConsentHuella={setNewConsentHuella}
        consentFileInputRef={consentFileInputRef}
        onConsentFileUpload={handleConsentFileUpload}
        onCreateConsentimiento={handleCreateConsentimiento}
        selectedConsentView={selectedConsentView}
        onCloseConsentView={() => setSelectedConsentView(null)}
        onDownloadConsentimiento={handleDownloadConsentimiento}
        isConfigConsentOpen={isConfigConsentOpen}
        onCloseConfigConsent={() => setIsConfigConsentOpen(false)}
        onShowToast={onShowToast}
      />

      {/* Pie Institucional de la Ficha */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          fontSize: '11.5px',
          color: 'var(--text-muted)',
          padding: '8px 4px',
        }}
      >
        <span>
          Expediente Clínico Digital · Conforme a Ley de Protección de Datos Personales N° 29733
        </span>
        <span>
          Última actualización: Hoy a las 09:12 AM por Dra. Valeria Ríos
        </span>
      </div>
    </div>
  );
};
