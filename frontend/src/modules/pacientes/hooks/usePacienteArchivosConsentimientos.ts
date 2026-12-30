import { useState, useRef } from 'react';
import { Paciente, Doctor, ConsentimientoInformado } from '../../../shared/types/dental.types';
import {
  ArchivoExpediente,
  INITIAL_ARCHIVOS,
  INITIAL_CONSENTIMIENTOS,
  PLANTILLAS_CONSENTIMIENTO,
} from '../types/fichaPaciente.types';
import { generateConsentimientoCustodiadoHTML } from '../utils/consentimientoUtils';

export const usePacienteArchivosConsentimientos = (
  paciente: Paciente,
  docList: Doctor[],
  onShowToast?: (msg: string, type?: 'ok' | 'warn' | 'err' | 'info') => void
) => {
  // 1. Avatar y Foto de Perfil
  const [pacienteFoto, setPacienteFoto] = useState<string | null>(() => {
    try {
      return localStorage.getItem(`dentalfc_foto_paciente_${paciente.id}`) || paciente.foto_url || null;
    } catch {
      return paciente.foto_url || null;
    }
  });
  const avatarFileInputRef = useRef<HTMLInputElement>(null);
  const [isPhotoModalOpen, setIsPhotoModalOpen] = useState(false);

  const handleAvatarUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 5 * 1024 * 1024) {
      alert('La foto seleccionada no debe superar los 5 MB.');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      const dataUrl = reader.result as string;
      setPacienteFoto(dataUrl);
      try {
        localStorage.setItem(`dentalfc_foto_paciente_${paciente.id}`, dataUrl);
      } catch (err) {
        console.warn('Storage limit reached', err);
      }
      onShowToast?.(`Foto del paciente ${paciente.nom} actualizada con éxito.`);
    };
    reader.readAsDataURL(file);
  };

  const handleRemoveAvatar = () => {
    setPacienteFoto(null);
    try {
      localStorage.removeItem(`dentalfc_foto_paciente_${paciente.id}`);
    } catch {}
    setIsPhotoModalOpen(false);
    onShowToast?.('Foto de perfil eliminada.');
  };

  // 2. Archivos del Expediente
  const [archivos, setArchivos] = useState<ArchivoExpediente[]>(INITIAL_ARCHIVOS);
  const [categoriaFilter, setCategoriaFilter] = useState<string>('all');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    const file = files[0];
    const isImg = file.type.startsWith('image/');
    const isPdf = file.type === 'application/pdf';
    const extension = isImg ? 'image' : isPdf ? 'pdf' : 'doc';

    let cat: ArchivoExpediente['categoria'] = 'Otros';
    if (isImg) cat = 'Fotografía Clínica';
    if (isPdf && file.name.toLowerCase().includes('consent')) cat = 'Consentimiento & Legal';
    else if (isPdf && file.name.toLowerCase().includes('lab')) cat = 'Laboratorio Dental';
    else if (isImg && file.name.toLowerCase().includes('radio')) cat = 'Radiografía';

    const sizeMb = (file.size / (1024 * 1024)).toFixed(1);
    const sizeKb = Math.round(file.size / 1024);
    const formattedSize = file.size > 1024 * 1024 ? `${sizeMb} MB` : `${sizeKb} KB`;

    const newArchivo: ArchivoExpediente = {
      id: `arch-${Date.now()}`,
      nombre: file.name,
      categoria: cat,
      tipo: extension,
      peso: formattedSize,
      fecha: new Date().toLocaleDateString('es-PE'),
      doctor: 'Dr. Diego Mendoza',
    };

    setArchivos((prev) => [newArchivo, ...prev]);
    onShowToast?.(`Archivo "${file.name}" anexado con éxito al expediente`);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handleDeleteArchivo = (id: string, nombre: string) => {
    setArchivos((prev) => prev.filter((a) => a.id !== id));
    onShowToast?.(`Archivo "${nombre}" removido del expediente`);
  };

  const filteredArchivos = archivos.filter((a) => {
    if (categoriaFilter === 'all') return true;
    return a.categoria === categoriaFilter;
  });

  // 3. Consentimientos Informados (Ley N° 26842)
  const [consentimientos, setConsentimientos] = useState<ConsentimientoInformado[]>(() =>
    INITIAL_CONSENTIMIENTOS.filter((c: ConsentimientoInformado) => c.pacienteId === paciente.id || c.pacienteId === 1)
  );
  const [isConfigConsentOpen, setIsConfigConsentOpen] = useState(false);
  const [isNewConsentimientoOpen, setIsNewConsentimientoOpen] = useState(false);
  const [newConsentTitulo, setNewConsentTitulo] = useState(PLANTILLAS_CONSENTIMIENTO[0].titulo);
  const [newConsentDesc, setNewConsentDesc] = useState(PLANTILLAS_CONSENTIMIENTO[0].desc);
  const [newConsentDoctor, setNewConsentDoctor] = useState(docList[0]?.nombre || 'Dra. Valeria Ríos');
  const [newConsentFile, setNewConsentFile] = useState<File | null>(null);
  const [newConsentFilePreview, setNewConsentFilePreview] = useState<string | null>(null);
  const [newConsentFileName, setNewConsentFileName] = useState<string>('');
  const [newConsentTipo, setNewConsentTipo] = useState<'pdf' | 'foto'>('pdf');
  const [newConsentHuella, setNewConsentHuella] = useState<boolean>(true);
  const [newConsentFecha, setNewConsentFecha] = useState<string>(() => new Date().toISOString().split('T')[0]);
  const [selectedConsentView, setSelectedConsentView] = useState<ConsentimientoInformado | null>(null);
  const consentFileInputRef = useRef<HTMLInputElement>(null);

  const handleConsentFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 15 * 1024 * 1024) {
      alert('El archivo no debe exceder los 15 MB.');
      return;
    }

    setNewConsentFile(file);
    setNewConsentFileName(file.name);
    const isImage = file.type.startsWith('image/');
    setNewConsentTipo(isImage ? 'foto' : 'pdf');

    if (isImage) {
      const reader = new FileReader();
      reader.onload = () => {
        setNewConsentFilePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    } else {
      setNewConsentFilePreview(null);
    }
  };

  const handleCreateConsentimiento = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newConsentTitulo.trim()) return;

    const nextId = `CONS-${String(consentimientos.length + 1).padStart(3, '0')}`;
    const fechaHora = newConsentFecha
      ? `${newConsentFecha.split('-').reverse().join('/')} 11:00`
      : `${new Date().toLocaleDateString('es-PE')} 11:00`;

    const fileNombreGenerado =
      newConsentFileName ||
      (newConsentTipo === 'foto'
        ? `Foto_Consentimiento_${paciente.id}_${nextId}.jpg`
        : `Escaneo_Consentimiento_${paciente.id}_${nextId}.pdf`);

    const nuevo: ConsentimientoInformado = {
      id: nextId,
      pacienteId: paciente.id,
      titulo: newConsentTitulo.trim(),
      descripcion: newConsentDesc.trim(),
      firmado: true,
      fechaFirma: fechaHora,
      doctorTestigo: newConsentDoctor,
      archivoNombre: fileNombreGenerado,
      tipoArchivo: newConsentTipo,
      fileDataUrl: newConsentFilePreview || undefined,
      archivoPath: `/docs/consentimientos/${paciente.id}_${nextId.toLowerCase()}.${newConsentTipo === 'foto' ? 'jpg' : 'pdf'}`,
      huellaVerificada: newConsentHuella,
    };

    setConsentimientos([nuevo, ...consentimientos]);
    setIsNewConsentimientoOpen(false);
    setNewConsentFile(null);
    setNewConsentFilePreview(null);
    setNewConsentFileName('');
    onShowToast?.(
      `Consentimiento escaneado "${nuevo.titulo}" archivado conforme a Ley N° 26842 y NTS N° 139-MINSA.`,
      'ok'
    );
  };

  const handleDownloadConsentimiento = (c: ConsentimientoInformado) => {
    if (c.fileDataUrl) {
      const link = document.createElement('a');
      link.href = c.fileDataUrl;
      link.download = c.archivoNombre || `Consentimiento_${c.id}.jpg`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } else {
      const docHtml = generateConsentimientoCustodiadoHTML(paciente, c);
      const blob = new Blob([docHtml], { type: 'text/html;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = c.archivoNombre || `Expediente_Consentimiento_${c.id}_${paciente.doc}.html`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
    }
    onShowToast?.(`Archivo "${c.archivoNombre || c.titulo}" descargado exitosamente.`, 'ok');
  };

  return {
    // Foto
    pacienteFoto,
    avatarFileInputRef,
    isPhotoModalOpen,
    setIsPhotoModalOpen,
    handleAvatarUpload,
    handleRemoveAvatar,
    // Archivos
    archivos,
    filteredArchivos,
    categoriaFilter,
    setCategoriaFilter,
    fileInputRef,
    handleFileUpload,
    handleDeleteArchivo,
    // Consentimientos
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
  };
};

