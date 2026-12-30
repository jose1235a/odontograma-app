import React, { useState, useEffect } from 'react';
import { Icon } from '../Icon';
import { Doctor } from '../../types/dental.types';
import { useTenant } from '../../context/TenantContext';
import './Modals.css';

interface NewDoctorModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (doctor: Doctor) => void;
  initialData?: Doctor | null;
}

const ESPECIALIDADES_ODONTO = [
  'Rehabilitación Oral',
  'Ortodoncia',
  'Endodoncia',
  'Periodoncia',
  'Implantología',
  'Cirugía Maxilofacial',
  'Odontopediatría',
  'Odontología General',
  'Estética Dental',
];

const CONSULTORIOS_CLINICA = [
  'Consultorio 01 (Principal - General)',
  'Consultorio 02 (Cirugía & Periodoncia)',
  'Consultorio 03 (Estética & Prótesis)',
  'Consultorio 04 (Ortodoncia)',
  'Consultorio Pediátrico',
  'Consultorio Quirúrgico 1',
  'Consultorio Quirúrgico 2',
];

const getAvatarForSpecialty = (especialidad: string): string => {
  switch (especialidad) {
    case 'Rehabilitación Oral':
      return 'grad-blue';
    case 'Odontología General':
      return 'grad-teal';
    case 'Endodoncia':
      return 'grad-indigo';
    case 'Ortodoncia':
      return 'grad-purple';
    case 'Implantología':
      return 'grad-amber';
    case 'Odontopediatría':
      return 'grad-rose';
    case 'Cirugía Maxilofacial':
      return 'grad-cyan';
    case 'Periodoncia':
      return 'grad-emerald';
    default:
      return 'grad-blue';
  }
};

const TURNOS_PREDEFINIDOS = [
  '08:00 - 14:00',
  '09:00 - 16:00',
  '14:00 - 20:00',
  '08:00 - 20:00',
];

export const NewDoctorModal: React.FC<NewDoctorModalProps> = ({
  isOpen,
  onClose,
  onSubmit,
  initialData,
}) => {
  const { tenants, activeTenant } = useTenant();
  const [selectedTenantId, setSelectedTenantId] = useState(activeTenant.id);

  const [nombre, setNombre] = useState('');
  const [tipoDoc, setTipoDoc] = useState<'DNI' | 'CEX' | 'PAS'>('DNI');
  const [docIdentidad, setDocIdentidad] = useState('');
  const [cop, setCop] = useState('');
  const [esp, setEsp] = useState(ESPECIALIDADES_ODONTO[0]);
  const [box, setBox] = useState(CONSULTORIOS_CLINICA[0]);
  const [turnoSelect, setTurnoSelect] = useState('08:00 - 14:00');
  const [customTurno, setCustomTurno] = useState('');
  const [años, setAños] = useState<number>(5);
  const [modalidad, setModalidad] = useState<'comision' | 'fijo' | 'mixto' | 'alquiler'>('comision');
  const [sueldoBase, setSueldoBase] = useState<number>(3500);
  const [costoAlquiler, setCostoAlquiler] = useState<number>(1200);
  const [comision, setComision] = useState<number>(45.0);
  const [estado, setEstado] = useState<'Disponible' | 'En Consulta' | 'En Cirugía' | 'En Pausa'>('Disponible');
  const [tel, setTel] = useState('');
  const [mail, setMail] = useState('');

  // Estados de Credenciales de Acceso
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [exigirCambio, setExigirCambio] = useState(true);
  const [enviarInvitacion, setEnviarInvitacion] = useState(true);

  useEffect(() => {
    if (initialData) {
      setNombre(initialData.nombre);
      setTipoDoc(initialData.tipo_documento || 'DNI');
      setDocIdentidad(initialData.documento_identidad || '');
      setCop(initialData.cop);
      setEsp(initialData.esp);
      setBox(initialData.box || CONSULTORIOS_CLINICA[0]);
      const initialTurno = initialData.turno || '08:00 - 14:00';
      if (TURNOS_PREDEFINIDOS.includes(initialTurno)) {
        setTurnoSelect(initialTurno);
        setCustomTurno('');
      } else {
        setTurnoSelect('Otro');
        setCustomTurno(initialTurno);
      }
      setAños(initialData.años || 5);
      setModalidad(initialData.modalidad_remuneracion || (initialData.porcentaje_comision === 0 ? 'fijo' : 'comision'));
      setSueldoBase(initialData.sueldo_base || 3500);
      setCostoAlquiler(initialData.costo_alquiler || 1200);
      setComision(initialData.porcentaje_comision !== undefined ? initialData.porcentaje_comision : 45.0);
      setEstado(initialData.estado || 'Disponible');
      setTel(initialData.tel || '');
      setMail(initialData.mail || '');
      setSelectedTenantId(initialData.tenantId || activeTenant.id);
      setPassword(initialData.password || '');
      setExigirCambio(initialData.exigirCambioPassword ?? true);
    } else {
      setNombre('');
      setTipoDoc('DNI');
      setDocIdentidad('');
      setCop('');
      setEsp(ESPECIALIDADES_ODONTO[0]);
      setBox(CONSULTORIOS_CLINICA[0]);
      setTurnoSelect('08:00 - 14:00');
      setCustomTurno('');
      setAños(5);
      setModalidad('comision');
      setSueldoBase(3500);
      setCostoAlquiler(1200);
      setComision(45.0);
      setEstado('Disponible');
      setTel('');
      setMail('');
      setSelectedTenantId(activeTenant.id);
      setPassword('');
      setExigirCambio(true);
      setEnviarInvitacion(true);
    }
  }, [initialData, isOpen, activeTenant.id]);

  const generateTempPassword = () => {
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    let code = '';
    for (let i = 0; i < 4; i++) {
      code += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    const tempPass = `Dental${code}!2026`;
    setPassword(tempPass);
    setShowPassword(true);
  };

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!nombre.trim() || !cop.trim()) {
      return;
    }

    const targetTenant = tenants.find((t) => t.id === selectedTenantId) || activeTenant;
    const autoAvatar = initialData?.av || getAvatarForSpecialty(esp);
    const finalTurno =
      turnoSelect === 'Otro'
        ? (customTurno.trim() || 'Horario flexible / Por horas')
        : turnoSelect;

    const doctorResult: Doctor = {
      id: initialData ? initialData.id : `D${Date.now().toString().slice(-4)}`,
      nombre: nombre.trim(),
      tipo_documento: tipoDoc,
      documento_identidad: docIdentidad.trim(),
      esp,
      cop: cop.toUpperCase().startsWith('COP') ? cop.toUpperCase().trim() : `COP ${cop.trim()}`,
      box,
      turno: finalTurno,
      años: Number(años) || 1,
      modalidad_remuneracion: modalidad,
      sueldo_base: modalidad === 'fijo' || modalidad === 'mixto' ? Number(sueldoBase) : undefined,
      costo_alquiler: modalidad === 'alquiler' ? Number(costoAlquiler) : undefined,
      porcentaje_comision: modalidad === 'fijo' || modalidad === 'alquiler' ? 0 : Number(comision) || 0,
      estado,
      tel: tel.trim() || '987 654 321',
      mail: mail.trim() || `${nombre.toLowerCase().replace(/[^a-z]/g, '')}@dentalfc.pe`,
      av: autoAvatar,
      pac: initialData ? initialData.pac : 0,
      citas: initialData ? initialData.citas : 0,
      rating: initialData ? initialData.rating : 5.0,
      reviews: initialData ? initialData.reviews : 0,
      tenantId: selectedTenantId,
      sedeNombre: targetTenant.nombre,
      password: password.trim() || undefined,
      exigirCambioPassword: exigirCambio,
    };

    onSubmit(doctorResult);
    onClose();
  };

  return (
    <div className="modal-overlay">
      <div className="modal" style={{ maxWidth: '640px' }}>
        <div className="modal-head">
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div
              style={{
                width: '36px',
                height: '36px',
                borderRadius: '10px',
                background: 'var(--primary-soft)',
                color: 'var(--primary)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <Icon name="user" size="md" />
            </div>
            <div>
              <h3 style={{ margin: 0, fontSize: '16px', fontWeight: 700 }}>
                {initialData ? 'Editar Especialista de la Sede' : 'Registrar Nuevo Especialista / Personal'}
              </h3>
              <p style={{ margin: 0, fontSize: '12px', color: 'var(--text-muted)' }}>
                Ficha profesional, sucursal asignada y credenciales de acceso al sistema
              </p>
            </div>
          </div>
          <button className="act" onClick={onClose} aria-label="Cerrar modal">
            <Icon name="x" size="sm" />
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="modal-body" style={{ maxHeight: '72vh', overflowY: 'auto' }}>
            <div className="form-grid">
              {/* Sede / Sucursal de Adscripción */}
              <div
                className="field full"
                style={{
                  background: 'var(--surface-2)',
                  padding: '12px 14px',
                  borderRadius: '8px',
                  border: '1px solid var(--border)',
                  marginBottom: '4px',
                }}
              >
                <label
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px',
                    fontWeight: 700,
                    color: 'var(--primary)',
                    marginBottom: '6px',
                  }}
                >
                  <Icon name="building" size="sm" />
                  <span>Sede / Sucursal Asignada al Especialista *</span>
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
                  El colaborador atenderá en esta sede y sus citas se filtrarán automáticamente por sucursal.
                </span>
              </div>

              {/* Sección 1: Datos Personales */}
              <div className="field full" style={{ marginTop: '8px' }}>
                <span
                  className="section-subtitle"
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px',
                    fontWeight: 700,
                    fontSize: '12px',
                    color: 'var(--primary)',
                    textTransform: 'uppercase',
                    letterSpacing: '0.5px',
                  }}
                >
                  <Icon name="user" size="sm" />
                  <span>1. Identificación y Colegiatura Profesional</span>
                </span>
              </div>

              <div className="field full">
                <label>Nombres y Apellidos Completos *</label>
                <input
                  className="input"
                  placeholder="Ej: Dr. Manuel Alejandro Silva Castillo"
                  value={nombre}
                  onChange={(e) => setNombre(e.target.value)}
                  required
                />
              </div>

              <div className="field">
                <label>Tipo de Documento</label>
                <select
                  className="select"
                  value={tipoDoc}
                  onChange={(e) => setTipoDoc(e.target.value as any)}
                >
                  <option value="DNI">DNI (Documento Nacional)</option>
                  <option value="CEX">Carné de Extranjería (CEX)</option>
                  <option value="PAS">Pasaporte (PAS)</option>
                </select>
              </div>

              <div className="field">
                <label>Número de Documento</label>
                <input
                  className="input"
                  placeholder="Ej: 46892134"
                  value={docIdentidad}
                  onChange={(e) => setDocIdentidad(e.target.value)}
                  required
                />
              </div>

              <div className="field">
                <label>Registro COP (Colegio Odontológico) *</label>
                <input
                  className="input"
                  placeholder="Ej: COP 34912"
                  value={cop}
                  onChange={(e) => setCop(e.target.value)}
                  required
                />
              </div>

              <div className="field">
                <label>Especialidad Clínica Principal</label>
                <select
                  className="select"
                  value={esp}
                  onChange={(e) => setEsp(e.target.value)}
                >
                  {ESPECIALIDADES_ODONTO.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </div>

              {/* Sección 2: Asignación Operativa y Consultorio */}
              <div className="field full" style={{ marginTop: '8px' }}>
                <span
                  className="section-subtitle"
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px',
                    fontWeight: 700,
                    fontSize: '12px',
                    color: 'var(--primary)',
                    textTransform: 'uppercase',
                    letterSpacing: '0.5px',
                  }}
                >
                  <Icon name="layers" size="sm" />
                  <span>2. Asignación de Consultorio, Jornada y Rendimiento</span>
                </span>
              </div>

              <div className="field">
                <label>Consultorio Clínico Asignado</label>
                <select
                  className="select"
                  value={box}
                  onChange={(e) => setBox(e.target.value)}
                >
                  {CONSULTORIOS_CLINICA.map((b) => (
                    <option key={b} value={b}>
                      {b}
                    </option>
                  ))}
                </select>
              </div>

              <div className="field">
                <label>Turno de Atención Clínica</label>
                <select
                  className="select"
                  value={turnoSelect}
                  onChange={(e) => setTurnoSelect(e.target.value)}
                >
                  <option value="08:00 - 14:00">Mañana (08:00 - 14:00)</option>
                  <option value="09:00 - 16:00">Intermedio (09:00 - 16:00)</option>
                  <option value="14:00 - 20:00">Tarde (14:00 - 20:00)</option>
                  <option value="08:00 - 20:00">Jornada Completa (08:00 - 20:00)</option>
                  <option value="Otro">Otro (Horario libre o rotativo)...</option>
                </select>
                {turnoSelect === 'Otro' && (
                  <div style={{ marginTop: '8px' }}>
                    <input
                      type="text"
                      className="input"
                      placeholder="Ej: Lun, Mié y Vie de 15:00 a 20:00 o Sábados de 08:30 a 13:30"
                      value={customTurno}
                      onChange={(e) => setCustomTurno(e.target.value)}
                      required
                      autoFocus
                    />
                    <span className="sub" style={{ fontSize: '11.5px', color: 'var(--text-muted)' }}>
                      Ingresa el horario personalizado o días de atención del profesional.
                    </span>
                  </div>
                )}
              </div>

              <div className="field">
                <label>Años de Experiencia Quirúrgica / Profesional</label>
                <input
                  type="number"
                  min="0"
                  max="60"
                  className="input"
                  value={años}
                  onChange={(e) => setAños(parseInt(e.target.value) || 1)}
                  required
                />
              </div>

              <div className="field">
                <label>Modalidad Contractual / Remuneración</label>
                <select
                  className="select"
                  value={modalidad}
                  onChange={(e) => setModalidad(e.target.value as any)}
                >
                  <option value="comision">Comisión Pura (% sobre tratamientos)</option>
                  <option value="fijo">Sueldo Fijo Mensual (S/)</option>
                  <option value="mixto">Mixto (Sueldo Base + % Comisión)</option>
                  <option value="alquiler">Alquiler de Sillón / Box Clínico</option>
                </select>
              </div>

              {/* Campos dinámicos según modalidad */}
              {(modalidad === 'comision' || modalidad === 'mixto') && (
                <div className="field">
                  <label>Porcentaje de Comisión (%)</label>
                  <input
                    type="number"
                    min="1"
                    max="100"
                    step="0.5"
                    className="input"
                    value={comision}
                    onChange={(e) => setComision(parseFloat(e.target.value) || 0)}
                    required
                  />
                </div>
              )}

              {(modalidad === 'fijo' || modalidad === 'mixto') && (
                <div className="field">
                  <label>{modalidad === 'mixto' ? 'Sueldo Base Garantizado (S/)' : 'Sueldo Fijo Mensual (S/)'}</label>
                  <input
                    type="number"
                    min="0"
                    step="50"
                    className="input"
                    value={sueldoBase}
                    onChange={(e) => setSueldoBase(parseFloat(e.target.value) || 0)}
                    required
                  />
                </div>
              )}

              {modalidad === 'alquiler' && (
                <div className="field">
                  <label>Tarifa Alquiler de Sillón (S/ al mes)</label>
                  <input
                    type="number"
                    min="0"
                    step="50"
                    className="input"
                    value={costoAlquiler}
                    onChange={(e) => setCostoAlquiler(parseFloat(e.target.value) || 0)}
                    required
                  />
                </div>
              )}

              <div className="field">
                <label>Estado Operativo Actual</label>
                <select
                  className="select"
                  value={estado}
                  onChange={(e) => setEstado(e.target.value as any)}
                >
                  <option value="Disponible">Disponible (En clínica)</option>
                  <option value="En Consulta">En Consulta (Atendiendo paciente)</option>
                  <option value="En Cirugía">En Cirugía (Quirófano activo)</option>
                  <option value="En Pausa">En Pausa (Refrigerio / Guardia)</option>
                </select>
              </div>

              {/* Sección 3: Contacto */}
              <div className="field full" style={{ marginTop: '8px' }}>
                <span
                  className="section-subtitle"
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px',
                    fontWeight: 700,
                    fontSize: '12px',
                    color: 'var(--primary)',
                    textTransform: 'uppercase',
                    letterSpacing: '0.5px',
                  }}
                >
                  <Icon name="phone" size="sm" />
                  <span>3. Canales de Contacto Directo</span>
                </span>
              </div>

              <div className="field">
                <label>Teléfono Celular / WhatsApp</label>
                <input
                  type="tel"
                  className="input"
                  placeholder="Ej: 987 654 321"
                  value={tel}
                  onChange={(e) => setTel(e.target.value)}
                  required
                />
              </div>

              <div className="field">
                <label>Correo Electrónico (Usuario de Acceso) *</label>
                <input
                  type="email"
                  className="input"
                  placeholder="Ej: dr.silva@dentalfc.pe"
                  value={mail}
                  onChange={(e) => setMail(e.target.value)}
                  required
                />
              </div>

              {/* Sección 4: Credenciales de Acceso al Sistema */}
              <div className="field full" style={{ marginTop: '8px' }}>
                <span
                  className="section-subtitle"
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px',
                    fontWeight: 700,
                    fontSize: '12px',
                    color: 'var(--primary)',
                    textTransform: 'uppercase',
                    letterSpacing: '0.5px',
                  }}
                >
                  <Icon name="shield" size="sm" />
                  <span>4. Credenciales de Acceso a la Plataforma</span>
                </span>
              </div>

              <div
                className="field full"
                style={{
                  background: 'var(--surface-2)',
                  padding: '14px',
                  borderRadius: '8px',
                  border: '1px solid var(--border)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '12px',
                }}
              >
                <div>
                  <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, marginBottom: '6px' }}>
                    Contraseña Inicial / Temporal para el Personal
                  </label>
                  <div style={{ display: 'flex', gap: '8px' }}>
                    <input
                      type={showPassword ? 'text' : 'password'}
                      className="input"
                      style={{ flex: 1, fontFamily: showPassword ? 'var(--font-mono)' : 'inherit' }}
                      placeholder="Ej: Dental2026!#"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                    />
                    <button
                      type="button"
                      className="btn btn-secondary btn-sm"
                      onClick={() => setShowPassword(!showPassword)}
                      title={showPassword ? 'Ocultar' : 'Mostrar'}
                    >
                      <Icon name="eye" size="sm" />
                    </button>
                    <button
                      type="button"
                      className="btn btn-secondary btn-sm"
                      onClick={generateTempPassword}
                      style={{ whiteSpace: 'nowrap' }}
                    >
                      <Icon name="lock" size="sm" />
                      <span>Generar Segura</span>
                    </button>
                  </div>
                  <span style={{ fontSize: '11px', color: 'var(--text-muted)', marginTop: '4px', display: 'block' }}>
                    Esta contraseña provisional le permitirá al personal ingresar por primera vez al sistema de su sede.
                  </span>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', paddingTop: '4px' }}>
                  <label style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '12px', cursor: 'pointer' }}>
                    <input
                      type="checkbox"
                      checked={exigirCambio}
                      onChange={(e) => setExigirCambio(e.target.checked)}
                      style={{ accentColor: 'var(--primary)' }}
                    />
                    <span>Exigir cambio obligatorio de contraseña en el primer inicio de sesión (Recomendado)</span>
                  </label>

                  <label style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '12px', cursor: 'pointer' }}>
                    <input
                      type="checkbox"
                      checked={enviarInvitacion}
                      onChange={(e) => setEnviarInvitacion(e.target.checked)}
                      style={{ accentColor: 'var(--primary)' }}
                    />
                    <span>Enviar credenciales de bienvenida e instrucciones al correo <b>{mail || 'del colaborador'}</b></span>
                  </label>
                </div>
              </div>
            </div>
          </div>

          <div className="modal-foot">
            <button type="button" className="btn btn-secondary" onClick={onClose}>
              Cancelar
            </button>
            <button type="submit" className="btn btn-primary">
              <Icon name="save" size="sm" />
              <span>{initialData ? 'Guardar Cambios del Especialista' : 'Registrar Colaborador en Sede'}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
