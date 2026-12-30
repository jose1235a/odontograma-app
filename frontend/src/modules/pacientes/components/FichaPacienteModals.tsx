import React from 'react';
import { Paciente, Doctor, ConsentimientoInformado } from '../../../shared/types/dental.types';
import { PLANTILLAS_CONSENTIMIENTO } from '../types/fichaPaciente.types';
import { ModalNuevaEvolucionSOAP } from '../modals/ModalNuevaEvolucionSOAP';
import { ModalNuevaReceta } from '../modals/ModalNuevaReceta';
import { ModalProgramarSesion, SchedulingSesionState } from '../modals/ModalProgramarSesion';
import { ModalFotoPacienteAmpliada } from '../modals/ModalFotoPacienteAmpliada';
import { ModalConsentimientoUpload } from '../modals/ModalConsentimientoUpload';
import { ModalConsentimientoVisor } from '../modals/ModalConsentimientoVisor';
import { ModalConfigurarConsentimiento } from '../modals/ModalConfigurarConsentimiento';

interface FichaPacienteModalsProps {
  paciente: Paciente;
  docList: Doctor[];
  // Evolucion SOAP
  isNewEvoOpen: boolean;
  onCloseNewEvo: () => void;
  newEvoDoctor: string;
  setNewEvoDoctor: (d: string) => void;
  newEvoMotivo: string;
  setNewEvoMotivo: (m: string) => void;
  newEvoSubjetivo: string;
  setNewEvoSubjetivo: (s: string) => void;
  newEvoObjetivo: string;
  setNewEvoObjetivo: (o: string) => void;
  newEvoApreciacion: string;
  setNewEvoApreciacion: (a: string) => void;
  newEvoPlan: string;
  setNewEvoPlan: (p: string) => void;
  onCreateEvolucion: (e: React.FormEvent) => void;
  // Receta
  isNewRecetaOpen: boolean;
  onCloseNewReceta: () => void;
  newRecetaDoctor: string;
  setNewRecetaDoctor: (d: string) => void;
  newMedNombre: string;
  setNewMedNombre: (n: string) => void;
  newMedDosis: string;
  setNewMedDosis: (d: string) => void;
  newMedFrecuencia: string;
  setNewMedFrecuencia: (f: string) => void;
  newMedDuracion: string;
  setNewMedDuracion: (d: string) => void;
  newMedIndicacion: string;
  setNewMedIndicacion: (i: string) => void;
  onCreateReceta: (e: React.FormEvent) => void;
  // Programar Sesion
  schedulingSesion: SchedulingSesionState | null;
  setSchedulingSesion: React.Dispatch<React.SetStateAction<SchedulingSesionState | null>>;
  onSaveScheduleSesion: () => void;
  // Foto Paciente
  isPhotoModalOpen: boolean;
  onClosePhotoModal: () => void;
  pacienteFoto: string | null;
  onRemovePhoto: () => void;
  onTriggerAvatarUpload: () => void;
  // Upload Consentimiento
  isNewConsentimientoOpen: boolean;
  onCloseNewConsentimiento: () => void;
  newConsentTitulo: string;
  setNewConsentTitulo: (t: string) => void;
  newConsentDesc: string;
  setNewConsentDesc: (d: string) => void;
  newConsentDoctor: string;
  setNewConsentDoctor: (d: string) => void;
  newConsentFecha: string;
  setNewConsentFecha: (f: string) => void;
  newConsentFile: File | null;
  newConsentFilePreview: string | null;
  newConsentFileName: string;
  newConsentTipo: 'pdf' | 'foto';
  newConsentHuella: boolean;
  setNewConsentHuella: (h: boolean) => void;
  consentFileInputRef: React.RefObject<HTMLInputElement | null>;
  onConsentFileUpload: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onCreateConsentimiento: (e: React.FormEvent) => void;
  // Visor Consentimiento
  selectedConsentView: ConsentimientoInformado | null;
  onCloseConsentView: () => void;
  onDownloadConsentimiento: (c: ConsentimientoInformado) => void;
  // Configurar Consentimiento
  isConfigConsentOpen: boolean;
  onCloseConfigConsent: () => void;
  onShowToast?: (msg: string, type?: 'ok' | 'warn' | 'err' | 'info') => void;
}

export const FichaPacienteModals: React.FC<FichaPacienteModalsProps> = ({
  paciente,
  docList,
  isNewEvoOpen,
  onCloseNewEvo,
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
  onCreateEvolucion,
  isNewRecetaOpen,
  onCloseNewReceta,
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
  onCreateReceta,
  schedulingSesion,
  setSchedulingSesion,
  onSaveScheduleSesion,
  isPhotoModalOpen,
  onClosePhotoModal,
  pacienteFoto,
  onRemovePhoto,
  onTriggerAvatarUpload,
  isNewConsentimientoOpen,
  onCloseNewConsentimiento,
  newConsentTitulo,
  setNewConsentTitulo,
  newConsentDesc,
  setNewConsentDesc,
  newConsentDoctor,
  setNewConsentDoctor,
  newConsentFecha,
  setNewConsentFecha,
  newConsentFile,
  newConsentFilePreview,
  newConsentFileName,
  newConsentTipo,
  newConsentHuella,
  setNewConsentHuella,
  consentFileInputRef,
  onConsentFileUpload,
  onCreateConsentimiento,
  selectedConsentView,
  onCloseConsentView,
  onDownloadConsentimiento,
  isConfigConsentOpen,
  onCloseConfigConsent,
  onShowToast,
}) => {
  return (
    <>
      <ModalNuevaEvolucionSOAP
        isOpen={isNewEvoOpen}
        onClose={onCloseNewEvo}
        pacienteNom={paciente.nom}
        docList={docList}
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
        onSubmit={onCreateEvolucion}
      />

      <ModalNuevaReceta
        isOpen={isNewRecetaOpen}
        onClose={onCloseNewReceta}
        pacienteNom={paciente.nom}
        docList={docList}
        doctor={newRecetaDoctor}
        setDoctor={setNewRecetaDoctor}
        nombre={newMedNombre}
        setNombre={setNewMedNombre}
        dosis={newMedDosis}
        setDosis={setNewMedDosis}
        frecuencia={newMedFrecuencia}
        setFrecuencia={setNewMedFrecuencia}
        duracion={newMedDuracion}
        setDuracion={setNewMedDuracion}
        indicacion={newMedIndicacion}
        setIndicacion={setNewMedIndicacion}
        onSubmit={onCreateReceta}
      />

      <ModalProgramarSesion
        schedulingSesion={schedulingSesion}
        onClose={() => setSchedulingSesion(null)}
        pacienteNom={paciente.nom}
        docList={docList}
        setSchedulingSesion={setSchedulingSesion}
        onSave={onSaveScheduleSesion}
      />

      <ModalFotoPacienteAmpliada
        isOpen={isPhotoModalOpen}
        onClose={onClosePhotoModal}
        paciente={paciente}
        pacienteFoto={pacienteFoto}
        onRemovePhoto={onRemovePhoto}
        onTriggerUpload={onTriggerAvatarUpload}
      />

      <ModalConsentimientoUpload
        isOpen={isNewConsentimientoOpen}
        onClose={onCloseNewConsentimiento}
        plantillas={PLANTILLAS_CONSENTIMIENTO}
        titulo={newConsentTitulo}
        setTitulo={setNewConsentTitulo}
        desc={newConsentDesc}
        setDesc={setNewConsentDesc}
        doctor={newConsentDoctor}
        setDoctor={setNewConsentDoctor}
        docList={docList}
        fecha={newConsentFecha}
        setFecha={setNewConsentFecha}
        file={newConsentFile}
        filePreview={newConsentFilePreview}
        fileName={newConsentFileName}
        tipo={newConsentTipo}
        huella={newConsentHuella}
        setHuella={setNewConsentHuella}
        fileInputRef={consentFileInputRef}
        onFileUpload={onConsentFileUpload}
        onSubmit={onCreateConsentimiento}
      />

      <ModalConsentimientoVisor
        selectedConsentView={selectedConsentView}
        onClose={onCloseConsentView}
        paciente={paciente}
        onDownloadConsentimiento={onDownloadConsentimiento}
      />

      <ModalConfigurarConsentimiento
        isOpen={isConfigConsentOpen}
        onClose={onCloseConfigConsent}
        paciente={paciente}
        docList={docList}
        onShowToast={onShowToast}
      />
    </>
  );
};

