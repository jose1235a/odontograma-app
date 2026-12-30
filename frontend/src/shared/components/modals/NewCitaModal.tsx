import React, { useState, useEffect } from 'react';
import { Icon } from '../Icon';
import { Doctor, Paciente } from '../../types/dental.types';
import { useTenant } from '../../context/TenantContext';
import { AgendaEvent } from '../../../modules/agenda/AgendaModule';
import './Modals.css';

interface NewCitaModalProps {
  isOpen: boolean;
  onClose: () => void;
  doctors: Doctor[];
  pacientes: Paciente[];
  initialData?: AgendaEvent | null;
  onSubmit: (cita: {
    id?: string;
    paciente: string;
    doctor: string;
    fecha: string;
    hora: string;
    duracion?: number;
    box?: string;
    estado?: string;
    tipo?: string;
    tratamiento: string;
    costo: number;
    metodo: string;
    notas?: string;
    tenantId?: string;
    sedeNombre?: string;
  }) => void;
}

const CONSULTORIOS_CLINICA = [
  'Consultorio 01 (Principal - General)',
  'Consultorio 02 (Cirugía & Periodoncia)',
  'Consultorio 03 (Estética & Prótesis)',
  'Consultorio 04 (Ortodoncia)',
  'Consultorio 05 (Odontopediatría)',
  'Consultorio Quirúrgico 1',
];

export interface ProcedimientoItem {
  id: string;
  nombre: string;
  duracionMin: number;
  precioRef: number;
  categoria: string;
}

const CATALOGO_PROCEDIMIENTOS: ProcedimientoItem[] = [
  { id: 'p1', nombre: 'Consulta y diagnóstico clínico', duracionMin: 30, precioRef: 80, categoria: 'Diagnóstico' },
  { id: 'p2', nombre: 'Limpieza dental y profilaxis ultrasónica', duracionMin: 30, precioRef: 120, categoria: 'Prevención' },
  { id: 'p3', nombre: 'Curación con resina compuesta (1 cara)', duracionMin: 30, precioRef: 150, categoria: 'Operatoria' },
  { id: 'p4', nombre: 'Curación con resina compuesta (2+ caras)', duracionMin: 45, precioRef: 200, categoria: 'Operatoria' },
  { id: 'p5', nombre: 'Control mensual de ortodoncia (Brackets)', duracionMin: 30, precioRef: 120, categoria: 'Ortodoncia' },
  { id: 'p6', nombre: 'Endodoncia unirradicular mecanizada', duracionMin: 60, precioRef: 350, categoria: 'Endodoncia' },
  { id: 'p7', nombre: 'Endodoncia multirradicular (Molares)', duracionMin: 90, precioRef: 480, categoria: 'Endodoncia' },
  { id: 'p8', nombre: 'Exodoncia simple', duracionMin: 30, precioRef: 130, categoria: 'Cirugía' },
  { id: 'p9', nombre: 'Exodoncia compleja / Tercera molar', duracionMin: 60, precioRef: 400, categoria: 'Cirugía' },
  { id: 'p10', nombre: 'Blanqueamiento dental LED en consultorio', duracionMin: 45, precioRef: 380, categoria: 'Estética' },
  { id: 'p11', nombre: 'Toma de impresiones para prótesis / Modelos', duracionMin: 30, precioRef: 100, categoria: 'Rehabilitación' },
  { id: 'p12', nombre: 'Corona estética o incrustación', duracionMin: 60, precioRef: 650, categoria: 'Rehabilitación' },
  { id: 'p13', nombre: 'Instalación de implante dental unitario', duracionMin: 60, precioRef: 1200, categoria: 'Implantología' },
  { id: 'p14', nombre: 'Fluorización tópica y sellantes (Pediátrico)', duracionMin: 30, precioRef: 90, categoria: 'Odontopediatría' },
];

export const NewCitaModal: React.FC<NewCitaModalProps> = ({
  isOpen,
  onClose,
  doctors,
  pacientes,
  initialData,
  onSubmit,
}) => {
  const { tenants, activeTenant } = useTenant();
  const [selectedTenantId, setSelectedTenantId] = useState(activeTenant.id);
  const [paciente, setPaciente] = useState(pacientes[0]?.nom || '');
  const [doctor, setDoctor] = useState(doctors[0]?.id || 'D1');
  const [box, setBox] = useState('Consultorio 01 (Principal - General)');
  const [fecha, setFecha] = useState('2026-10-24');
  const [hora, setHora] = useState('10:00');
  const [duracion, setDuracion] = useState<number>(30);
  const [selectedProcs, setSelectedProcs] = useState<ProcedimientoItem[]>([
    CATALOGO_PROCEDIMIENTOS[0], // Por defecto: Consulta y diagnóstico clínico
  ]);
  const [isAddingCustom, setIsAddingCustom] = useState(false);
  const [customNombre, setCustomNombre] = useState('');
  const [customDuracion, setCustomDuracion] = useState(30);
  const [customPrecio, setCustomPrecio] = useState(100);
  const [costo, setCosto] = useState<number>(80);
  const [metodo, setMetodo] = useState('Efectivo');
  const [estado, setEstado] = useState('Programada');
  const [tipoCita, setTipoCita] = useState('Consulta');
  const [notas, setNotas] = useState('');

  const isEditing = Boolean(initialData && initialData.hc);

  useEffect(() => {
    if (initialData) {
      setSelectedTenantId(initialData.tenantId || activeTenant.id);
      setPaciente(initialData.paciente || pacientes[0]?.nom || '');
      setDoctor(initialData.doctor || doctors[0]?.id || 'D1');
      setBox(initialData.box || 'Consultorio 01 (Principal - General)');
      setFecha(initialData.fecha || '2026-10-24');
      setHora(initialData.hora || '10:00');
      setDuracion(initialData.duracionMin || 30);
      setCosto(initialData.costo || 0);
      setEstado(initialData.estado || 'Programada');
      setTipoCita(initialData.tipo || 'Consulta');
      setNotas(initialData.notas || '');

      // Parsear tratamiento hacia selectedProcs
      const partes = initialData.tratamiento ? initialData.tratamiento.split(' + ') : [];
      const procsMatched: ProcedimientoItem[] = [];
      partes.forEach((parte: string, idx: number) => {
        const found = CATALOGO_PROCEDIMIENTOS.find(
          (cp) => cp.nombre.toLowerCase().trim() === parte.toLowerCase().trim()
        );
        if (found) {
          procsMatched.push(found);
        } else if (parte.trim()) {
          procsMatched.push({
            id: `custom-init-${idx}`,
            nombre: parte.trim(),
            duracionMin: Math.round((initialData.duracionMin || 30) / Math.max(1, partes.length)),
            precioRef: Math.round((initialData.costo || 100) / Math.max(1, partes.length)),
            categoria: 'Personalizado',
          });
        }
      });
      if (procsMatched.length > 0) {
        setSelectedProcs(procsMatched);
      } else {
        setSelectedProcs([
          {
            id: `custom-init-0`,
            nombre: initialData.tratamiento || 'Consulta y evaluación clínica',
            duracionMin: initialData.duracionMin || 30,
            precioRef: initialData.costo || 80,
            categoria: 'Personalizado',
          },
        ]);
      }
    } else {
      setSelectedTenantId(activeTenant.id);
      setPaciente(pacientes[0]?.nom || '');
      setDoctor(doctors[0]?.id || 'D1');
      setBox('Consultorio 01 (Principal - General)');
      setFecha('2026-10-24');
      setHora('10:00');
      setDuracion(30);
      setSelectedProcs([CATALOGO_PROCEDIMIENTOS[0]]);
      setCosto(80);
      setMetodo('Efectivo');
      setEstado('Programada');
      setTipoCita('Consulta');
      setNotas('');
    }
  }, [initialData, isOpen, activeTenant.id]);

  if (!isOpen) return null;

  // Añadir procedimiento del catálogo al Select2
  const handleAddProc = (procId: string) => {
    if (!procId) return;
    if (procId === 'OTRO') {
      setIsAddingCustom(true);
      return;
    }
    const proc = CATALOGO_PROCEDIMIENTOS.find((p) => p.id === procId);
    if (!proc) return;

    // Evitar duplicados idénticos en la misma cita
    if (selectedProcs.some((p) => p.id === proc.id)) return;

    const newList = [...selectedProcs, proc];
    setSelectedProcs(newList);

    // Sumar duración y presupuesto automáticamente
    const totalMin = newList.reduce((acc, p) => acc + p.duracionMin, 0);
    const totalPrecio = newList.reduce((acc, p) => acc + p.precioRef, 0);
    setDuracion(totalMin);
    setCosto(totalPrecio);
  };

  // Quitar procedimiento del Select2
  const handleRemoveProc = (index: number) => {
    const newList = selectedProcs.filter((_, i) => i !== index);
    setSelectedProcs(newList);

    if (newList.length > 0) {
      const totalMin = newList.reduce((acc, p) => acc + p.duracionMin, 0);
      const totalPrecio = newList.reduce((acc, p) => acc + p.precioRef, 0);
      setDuracion(totalMin);
      setCosto(totalPrecio);
    } else {
      setDuracion(30);
      setCosto(0);
    }
  };

  // Guardar procedimiento personalizado ("Otro")
  const handleSaveCustomProc = () => {
    if (!customNombre.trim()) return;
    const customItem: ProcedimientoItem = {
      id: `custom-${Date.now()}`,
      nombre: customNombre.trim(),
      duracionMin: Number(customDuracion) || 30,
      precioRef: Number(customPrecio) || 100,
      categoria: 'Personalizado',
    };
    const newList = [...selectedProcs, customItem];
    setSelectedProcs(newList);

    const totalMin = newList.reduce((acc, p) => acc + p.duracionMin, 0);
    const totalPrecio = newList.reduce((acc, p) => acc + p.precioRef, 0);
    setDuracion(totalMin);
    setCosto(totalPrecio);

    setCustomNombre('');
    setIsAddingCustom(false);
  };

  // Cálculo de hora fin estimada
  const calculateHoraFin = (inicioStr: string, duracionMinutos: number) => {
    const [h, m] = inicioStr.split(':').map(Number);
    if (isNaN(h) || isNaN(m)) return '';
    const totalMin = h * 60 + m + duracionMinutos;
    const endH = Math.floor(totalMin / 60) % 24;
    const endM = totalMin % 60;
    return `${endH.toString().padStart(2, '0')}:${endM.toString().padStart(2, '0')}`;
  };

  const horaFin = calculateHoraFin(hora, duracion);

  // Al cambiar doctor, sugerir su box habitual
  const handleDoctorChange = (docId: string) => {
    setDoctor(docId);
    const docObj = doctors.find((d) => d.id === docId);
    if (docObj?.box) {
      const match = CONSULTORIOS_CLINICA.find((b) => b.toLowerCase().includes(docObj.box!.toLowerCase()));
      if (match) setBox(match);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const tratamientoFinal =
      selectedProcs.length > 0
        ? selectedProcs.map((p) => p.nombre).join(' + ')
        : 'Consulta / Evaluación clínica';

    onSubmit({
      id: initialData ? initialData.id : undefined,
      paciente,
      doctor,
      fecha,
      hora,
      duracion,
      box,
      estado,
      tipo: tipoCita,
      tratamiento: tratamientoFinal,
      costo: Number(costo),
      metodo,
      notas: notas.trim() || undefined,
      tenantId: selectedTenantId,
      sedeNombre: tenants.find((t) => t.id === selectedTenantId)?.nombre || activeTenant.nombre,
    });
    onClose();
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div
        className="modal"
        style={{
          maxWidth: '680px',
          width: '95%',
          maxHeight: '90vh',
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="modal-head">
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div
              style={{
                width: '36px',
                height: '36px',
                borderRadius: '8px',
                background: 'rgba(59, 130, 246, 0.12)',
                color: 'var(--primary)',
                display: 'grid',
                placeItems: 'center',
              }}
            >
              <Icon name={isEditing ? "edit" : "calendar"} size="md" />
            </div>
            <div>
              <h3 style={{ margin: 0, fontSize: '16px', fontWeight: 700, color: 'var(--text)' }}>
                {isEditing ? 'Editar Cita Odontológica' : 'Agendar Cita Odontológica'}
              </h3>
              <p style={{ margin: 0, fontSize: '12px', color: 'var(--text-muted)' }}>
                {isEditing
                  ? `Modificando cita de ${initialData?.paciente} (HC: ${initialData?.hc})`
                  : 'Asignación de consultorio, horario de atención y profesional tratante'}
              </p>
            </div>
          </div>
          <button className="icon-btn" onClick={onClose} aria-label="Cerrar modal">
            <Icon name="x" />
          </button>
        </div>

        <form
          onSubmit={handleSubmit}
          style={{ display: 'flex', flexDirection: 'column', flex: 1, minHeight: 0, overflow: 'hidden' }}
        >
          <div className="modal-body" style={{ flex: 1, overflowY: 'auto', padding: '20px 24px' }}>
            <div className="form-grid">
              {/* Selector de Sede de Atención */}
              <div className="field full" style={{ background: 'var(--surface-2)', padding: '10px 14px', borderRadius: '8px', border: '1px solid var(--border)' }}>
                <label style={{ display: 'flex', alignItems: 'center', gap: '6px', fontWeight: 700, color: 'var(--primary)', marginBottom: '4px' }}>
                  <Icon name="building" size="sm" />
                  <span>Sede de Atención Odontológica *</span>
                </label>
                <select
                  className="select"
                  value={selectedTenantId}
                  onChange={(e) => setSelectedTenantId(e.target.value)}
                  required
                >
                  {tenants.map((t) => (
                    <option key={t.id} value={t.id}>
                      {t.nombre} {t.id === activeTenant.id ? '(Sede Activa)' : ''}
                    </option>
                  ))}
                </select>
                <span style={{ fontSize: '11px', color: 'var(--text-muted)', marginTop: '4px', display: 'block' }}>
                  La cita quedará aislada y registrada en el cronograma de esta sede específica.
                </span>
              </div>

              {/* Paciente */}
              <div className="field full">
                <label>Paciente Citado *</label>
                <select
                  className="select"
                  value={paciente}
                  onChange={(e) => setPaciente(e.target.value)}
                  required
                >
                  {pacientes.map((p) => (
                    <option key={p.id} value={p.nom}>
                      {p.nom} — {p.tipo}: {p.doc} {p.alergias ? `[Alergia: ${p.alergias}]` : ''}
                    </option>
                  ))}
                </select>
              </div>

              {/* Profesional */}
              <div className="field">
                <label>Profesional Asignado *</label>
                <select
                  className="select"
                  value={doctor}
                  onChange={(e) => handleDoctorChange(e.target.value)}
                  required
                >
                  {doctors.map((d) => (
                    <option key={d.id} value={d.id}>
                      {d.nombre} — {d.esp} ({d.cop})
                    </option>
                  ))}
                </select>
              </div>

              {/* Consultorio / Sillón Físico */}
              <div className="field">
                <label>Consultorio / Sillón Dental *</label>
                <select
                  className="select"
                  value={box}
                  onChange={(e) => setBox(e.target.value)}
                  required
                >
                  {CONSULTORIOS_CLINICA.map((b) => (
                    <option key={b} value={b}>
                      {b}
                    </option>
                  ))}
                </select>
              </div>

              {/* Fecha */}
              <div className="field">
                <label>Fecha de la Cita *</label>
                <input
                  type="date"
                  className="input"
                  value={fecha}
                  onChange={(e) => setFecha(e.target.value)}
                  required
                />
              </div>

              {/* Horario de inicio */}
              <div className="field">
                <label>Hora de Inicio *</label>
                <select
                  className="select"
                  value={hora}
                  onChange={(e) => setHora(e.target.value)}
                  required
                >
                  <option value="08:30">08:30 hrs</option>
                  <option value="09:00">09:00 hrs</option>
                  <option value="09:30">09:30 hrs</option>
                  <option value="10:00">10:00 hrs</option>
                  <option value="10:30">10:30 hrs</option>
                  <option value="11:00">11:00 hrs</option>
                  <option value="11:30">11:30 hrs</option>
                  <option value="12:00">12:00 hrs</option>
                  <option value="14:00">14:00 hrs</option>
                  <option value="14:30">14:30 hrs</option>
                  <option value="15:00">15:00 hrs</option>
                  <option value="15:30">15:30 hrs</option>
                  <option value="16:00">16:00 hrs</option>
                  <option value="16:30">16:30 hrs</option>
                  <option value="17:00">17:00 hrs</option>
                  <option value="17:30">17:30 hrs</option>
                  <option value="18:00">18:00 hrs</option>
                  <option value="18:30">18:30 hrs</option>
                  <option value="19:00">19:00 hrs</option>
                </select>
              </div>

              {/* Duración estimada */}
              <div className="field">
                <label>Duración Estimada</label>
                <select
                  className="select"
                  value={duracion}
                  onChange={(e) => setDuracion(Number(e.target.value))}
                >
                  {![15, 30, 45, 60, 75, 90, 105, 120, 150, 180].includes(duracion) && (
                    <option value={duracion}>{duracion} min (Calculado según tratamientos)</option>
                  )}
                  <option value={15}>15 min (Control / Revisión exprés)</option>
                  <option value={30}>30 min (Profilaxis / Curación simple)</option>
                  <option value={45}>45 min (Consulta clínica estándar)</option>
                  <option value={60}>60 min (Endodoncia / Corona unitaria)</option>
                  <option value={75}>75 min (Tratamientos combinados)</option>
                  <option value={90}>90 min (Cirugía / Implante unitario)</option>
                  <option value={105}>105 min (Sesión clínica combinada)</option>
                  <option value={120}>120 min (Rehabilitación compleja)</option>
                  <option value={150}>150 min (Cirugía extendida)</option>
                  <option value={180}>180 min (Intervención mayor)</option>
                </select>
              </div>

              {/* Hora de fin estimada visual */}
              <div className="field">
                <label>Hora de Finalización Estimada</label>
                <div
                  style={{
                    height: '38px',
                    display: 'flex',
                    alignItems: 'center',
                    padding: '0 12px',
                    borderRadius: '6px',
                    background: 'var(--surface-2)',
                    border: '1px solid var(--border)',
                    fontSize: '13px',
                    fontWeight: 700,
                    color: 'var(--primary)',
                    gap: '6px',
                  }}
                >
                  <Icon name="clock" size="sm" />
                  <span>Finaliza: {horaFin} hrs ({duracion} min)</span>
                </div>
              </div>

              {/* Procedimientos Odontológicos (Selector Multi-Procedimiento tipo Select2) */}
              <div className="field full">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
                  <label style={{ margin: 0, fontWeight: 700, display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <Icon name="tooth" size="sm" />
                    <span>Procedimiento(s) Odontológico(s) a Realizar *</span>
                  </label>
                  <span style={{ fontSize: '11px', color: 'var(--text-muted)' }}>
                    (Puedes seleccionar varios para una misma cita)
                  </span>
                </div>

                {/* Contenedor tipo Select2 con Tags y Selector */}
                <div
                  style={{
                    background: 'var(--surface-2)',
                    border: '1px solid var(--border)',
                    borderRadius: '8px',
                    padding: '8px 10px',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '8px',
                  }}
                >
                  {/* Lista de Procedimientos Seleccionados (Chips/Tags con opción de eliminar) */}
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', minHeight: '30px', alignItems: 'center' }}>
                    {selectedProcs.length === 0 ? (
                      <span style={{ fontSize: '12px', color: 'var(--text-muted)', fontStyle: 'italic' }}>
                        Ningún procedimiento seleccionado. Selecciona al menos uno abajo.
                      </span>
                    ) : (
                      selectedProcs.map((proc, idx) => (
                        <span
                          key={`${proc.id}-${idx}`}
                          style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '6px',
                            padding: '4px 10px',
                            borderRadius: '16px',
                            background: 'var(--surface)',
                            color: 'var(--text)',
                            border: '1px solid var(--border)',
                            fontSize: '12px',
                            fontWeight: 600,
                            boxShadow: '0 1px 2px rgba(0,0,0,0.04)',
                          }}
                        >
                          <Icon name="tooth" size="xs" style={{ color: 'var(--primary)' }} />
                          <span>{proc.nombre}</span>
                          <span
                            style={{
                              fontSize: '11px',
                              fontWeight: 500,
                              color: 'var(--text-muted)',
                              background: 'var(--surface-2)',
                              padding: '1px 6px',
                              borderRadius: '8px',
                            }}
                          >
                            {proc.duracionMin}m · S/{proc.precioRef}
                          </span>
                          <button
                            type="button"
                            onClick={() => handleRemoveProc(idx)}
                            style={{
                              background: 'transparent',
                              border: 'none',
                              color: 'var(--text-muted)',
                              cursor: 'pointer',
                              fontWeight: 700,
                              fontSize: '14px',
                              lineHeight: 1,
                              padding: '0 2px',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                            }}
                            title="Quitar este procedimiento"
                          >
                            ×
                          </button>
                        </span>
                      ))
                    )}
                  </div>

                  {/* Selector Select2 para sumar otro procedimiento o elegir "Otro" */}
                  {!isAddingCustom ? (
                    <div>
                      <select
                        className="select"
                        value=""
                        onChange={(e) => handleAddProc(e.target.value)}
                        style={{ height: '36px', fontSize: '12.5px', background: 'var(--surface)' }}
                      >
                        <option value="" disabled>
                          + Añadir otro procedimiento a esta cita...
                        </option>
                        {CATALOGO_PROCEDIMIENTOS.map((proc) => {
                          const isSelected = selectedProcs.some((p) => p.id === proc.id);
                          return (
                            <option key={proc.id} value={proc.id} disabled={isSelected}>
                              {proc.nombre} — ({proc.duracionMin} min · S/ {proc.precioRef}) {isSelected ? '(Ya agregado)' : ''}
                            </option>
                          );
                        })}
                        <option value="OTRO">Otro / Procedimiento personalizado no catalogado...</option>
                      </select>
                    </div>
                  ) : (
                    /* Formulario inline para agregar procedimiento personalizado */
                    <div
                      style={{
                        padding: '10px 12px',
                        background: 'var(--surface)',
                        borderRadius: '6px',
                        border: '1px dashed var(--primary)',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '8px',
                      }}
                    >
                      <div style={{ fontSize: '12px', fontWeight: 700, color: 'var(--primary)' }}>
                        Registrar Procedimiento Personalizado
                      </div>
                      <input
                        className="input"
                        placeholder="Nombre o descripción del procedimiento personalizado..."
                        value={customNombre}
                        onChange={(e) => setCustomNombre(e.target.value)}
                        autoFocus
                      />
                      <div style={{ display: 'flex', gap: '8px', alignItems: 'center', flexWrap: 'wrap' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                          <span style={{ fontSize: '11.5px', color: 'var(--text-muted)' }}>Duración (min):</span>
                          <input
                            type="number"
                            min="5"
                            step="5"
                            className="input"
                            style={{ width: '70px', height: '32px', fontSize: '12px' }}
                            value={customDuracion}
                            onChange={(e) => setCustomDuracion(Number(e.target.value))}
                          />
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                          <span style={{ fontSize: '11.5px', color: 'var(--text-muted)' }}>Precio ref (S/):</span>
                          <input
                            type="number"
                            min="0"
                            step="10"
                            className="input"
                            style={{ width: '80px', height: '32px', fontSize: '12px' }}
                            value={customPrecio}
                            onChange={(e) => setCustomPrecio(Number(e.target.value))}
                          />
                        </div>
                        <div style={{ marginLeft: 'auto', display: 'flex', gap: '6px' }}>
                          <button
                            type="button"
                            className="btn btn-primary btn-sm"
                            onClick={handleSaveCustomProc}
                            disabled={!customNombre.trim()}
                          >
                            <Icon name="check" size="sm" />
                            <span>Agregar</span>
                          </button>
                          <button
                            type="button"
                            className="btn btn-secondary btn-sm"
                            onClick={() => {
                              setIsAddingCustom(false);
                              setCustomNombre('');
                            }}
                          >
                            Cancelar
                          </button>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Barra de totales sumados en tiempo y costo */}
                  {selectedProcs.length > 0 && (
                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        fontSize: '11.5px',
                        color: 'var(--text-muted)',
                        paddingTop: '6px',
                        borderTop: '1px solid var(--border)',
                      }}
                    >
                      <span>
                        Total procedimientos: <strong>{selectedProcs.length}</strong>
                      </span>
                      <span>
                        Tiempo acumulado: <strong style={{ color: 'var(--primary)' }}>{duracion} min</strong>
                        &nbsp;&nbsp;|&nbsp;&nbsp;
                        Presupuesto sugerido: <strong style={{ color: '#10b981' }}>S/ {costo.toFixed(2)}</strong>
                      </span>
                    </div>
                  )}
                </div>
              </div>

              {/* Costo Estimado */}
              <div className="field">
                <label>Presupuesto Estimado (S/)</label>
                <input
                  type="number"
                  step="0.01"
                  min="0"
                  className="input"
                  value={costo}
                  onChange={(e) => setCosto(Number(e.target.value))}
                  required
                />
              </div>

              {/* Medio de Pago Previsto */}
              <div className="field">
                <label>Medio de Pago Previsto</label>
                <select
                  className="select"
                  value={metodo}
                  onChange={(e) => setMetodo(e.target.value)}
                >
                  <option value="Efectivo">Efectivo en Recepción</option>
                  <option value="Tarjeta">Tarjeta Débito / Crédito (POS)</option>
                  <option value="Yape / Plin">Billetera Móvil (Yape / Plin)</option>
                  <option value="Transferencia">Transferencia Bancaria</option>
                </select>
              </div>

              {/* Estado de la Cita */}
              <div className="field">
                <label>Estado de la Cita *</label>
                <select
                  className="select"
                  value={estado}
                  onChange={(e) => setEstado(e.target.value)}
                >
                  <option value="Programada">Programada</option>
                  <option value="Confirmada">Confirmada (Asistencia verificada)</option>
                  <option value="Por confirmar">Por confirmar</option>
                  <option value="Realizada">Realizada / Atendida</option>
                  <option value="Cancelada">Cancelada</option>
                </select>
              </div>

              {/* Tipo de Atención Clínica */}
              <div className="field">
                <label>Tipo de Atención Clínica</label>
                <select
                  className="select"
                  value={tipoCita}
                  onChange={(e) => setTipoCita(e.target.value)}
                >
                  <option value="Consulta">Consulta / Evaluación diagnóstica</option>
                  <option value="Tratamiento">Cita de Tratamiento Clínico</option>
                  <option value="Control">Control / Seguimiento de evolución</option>
                  <option value="Urgencia">Urgencia Odontológica</option>
                </select>
              </div>

              {/* Notas u Observaciones */}
              <div className="field full">
                <label>Notas de Preparación Clínica o Indicaciones Especiales</label>
                <input
                  className="input"
                  value={notas}
                  onChange={(e) => setNotas(e.target.value)}
                  placeholder="Ej: Paciente hipertenso, usar anestesia sin vasoconstrictor; solicitar radiografía periapical previa."
                />
              </div>
            </div>
          </div>

          <div className="modal-foot">
            <button type="button" className="btn" onClick={onClose}>
              Cancelar
            </button>
            <button type="submit" className="btn btn-primary">
              <Icon name="check" size="sm" />
              <span>{isEditing ? 'Guardar Cambios de la Cita' : 'Confirmar y Bloquear Horario en Agenda'}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
