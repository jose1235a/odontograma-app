import React, { useState } from 'react';
import { Icon } from '../Icon';
import { Select2, Select2Option } from '../Select2';
import { Doctor, EstadoPaciente, Paciente, Sexo, TipoDocumento } from '../../types/dental.types';
import { useTenant } from '../../context/TenantContext';

export interface NewCitaData {
  doctor: string;
  fecha: string;
  hora: string;
  duracion: number;
  box: string;
  tratamiento: string;
  costo: number;
  metodo: string;
  notas?: string;
  tenantId?: string;
  sedeNombre?: string;
}

interface NewPacienteModalProps {
  isOpen: boolean;
  onClose: () => void;
  doctors?: Doctor[];
  onSubmit: (paciente: Omit<Paciente, 'id'>, citaData?: NewCitaData) => void;
}

const DEFAULT_DOCTORS: Doctor[] = [
  { id: 'D1', nombre: 'Dr. Diego Mendoza', esp: 'Ortodoncia', cop: 'COP 24510', box: 'Consultorio 01 (Principal)', pac: 140, citas: 18, años: 10 },
  { id: 'D2', nombre: 'Dra. Valeria Ríos', esp: 'Rehabilitación Oral', cop: 'COP 28145', box: 'Consultorio 02 (Cirugía)', pac: 110, citas: 12, años: 8 },
  { id: 'D3', nombre: 'Dr. Carlos Benítez', esp: 'Endodoncia', cop: 'COP 19430', box: 'Consultorio 03 (Estética)', pac: 95, citas: 10, años: 7 },
  { id: 'D4', nombre: 'Dra. Patricia Lima', esp: 'Odontopediatría', cop: 'COP 31200', box: 'Consultorio 04 (Ortodoncia)', pac: 130, citas: 16, años: 9 },
];

const ALERGIAS_SELECT2_OPTIONS: Select2Option[] = [
  { value: 'Penicilina', label: 'Penicilina y derivados', sublabel: 'Antibiótico betalactámico' },
  { value: 'Amoxicilina', label: 'Amoxicilina / Ampicilina', sublabel: 'Riesgo de anafilaxia' },
  { value: 'Anestésicos locales', label: 'Anestésicos locales (Lidocaína / Mepivacaína)', sublabel: 'Usar anestésico sin vasoconstrictor' },
  { value: 'AINEs / Ibuprofeno', label: 'AINEs (Ibuprofeno, Ketorolaco, Naproxeno)', sublabel: 'Antiinflamatorios no esteroideos' },
  { value: 'Látex', label: 'Látex (Guantes / Diques de goma)', sublabel: 'Requiere instrumental y guantes de nitrilo' },
  { value: 'Metales (Níquel / Cromo)', label: 'Metales (Níquel / Cromo)', sublabel: 'Aparatología de ortodoncia' },
  { value: 'Aspirina', label: 'Aspirina (Ácido acetilsalicílico)', sublabel: 'Contraindicado en analgesia dental' },
  { value: 'Sulfamidas', label: 'Sulfamidas / Sulfas', sublabel: 'Riesgo cutáneo/alérgico' },
  { value: 'Yodo / Yodopovidona', label: 'Yodo / Yodopovidona', sublabel: 'Antiséptico dental (Usar clorhexidina)' },
  { value: 'Eritromicina / Macrólidos', label: 'Eritromicina y Macrólidos', sublabel: 'Antibiótico alternativo' },
  { value: 'Ninguna alergia conocida', label: 'Ninguna alergia conocida (Niega alergias)', sublabel: 'Paciente clínicamente sano' },
];

const ENFERMEDADES_SELECT2_OPTIONS: Select2Option[] = [
  { value: 'Hipertensión arterial', label: 'Hipertensión arterial (HTA)', sublabel: 'Control de presión previo a consulta/cirugía' },
  { value: 'Diabetes Mellitus', label: 'Diabetes Mellitus (Tipo I / Tipo II)', sublabel: 'Cicatrización lenta y riesgo periodontal' },
  { value: 'Asma bronquial', label: 'Asma bronquial crónica', sublabel: 'Portar inhalador de rescate' },
  { value: 'Cardiopatía', label: 'Cardiopatía / Arritmia cardíaca', sublabel: 'Evaluación rigurosa de vasoconstrictores' },
  { value: 'Coagulopatía / Anticoagulado', label: 'Coagulopatía / Anticoagulado', sublabel: 'Manejo de hemostasia y riesgo hemorrágico' },
  { value: 'Hepatitis vírica', label: 'Hepatitis vírica (B / C)', sublabel: 'Protocolo de bioseguridad reforzado' },
  { value: 'Insuficiencia renal', label: 'Insuficiencia renal crónica', sublabel: 'Ajuste de dosis farmacológica' },
  { value: 'Gastritis / Úlcera péptica', label: 'Gastritis / Úlcera péptica', sublabel: 'Contraindicación de AINEs gastrolesivos' },
  { value: 'Osteoporosis (Bisfosfonatos)', label: 'Osteoporosis (Tratamiento con bisfosfonatos)', sublabel: 'Alerta riesgo osteonecrosis maxilar' },
  { value: 'Epilepsia', label: 'Epilepsia / Síndrome convulsivo', sublabel: 'Control de estrés y lumínico en sillón' },
  { value: 'VIH / Inmunodeficiencia', label: 'VIH / Paciente inmunocomprometido', sublabel: 'Profilaxis antibiótica preoperatoria' },
  { value: 'Sin antecedentes patológicos', label: 'Sin antecedentes patológicos relevantes', sublabel: 'Paciente clínicamente sano' },
];

const TIPO_DOC_OPTIONS: Select2Option[] = [
  { value: 'DNI', label: 'DNI (Documento Nacional de Identidad - Perú)', sublabel: '8 dígitos numéricos' },
  { value: 'CEX', label: 'Carné de Extranjería (CEX)', sublabel: '9 a 12 caracteres' },
  { value: 'PAS', label: 'Pasaporte', sublabel: 'Documento internacional' },
];

const SEXO_OPTIONS: Select2Option[] = [
  { value: 'F', label: 'Femenino', sublabel: 'Mujer' },
  { value: 'M', label: 'Masculino', sublabel: 'Hombre' },
];

const CONSULTORIOS_CLINICA: Select2Option[] = [
  { value: 'Consultorio 01 (Principal - General)', label: 'Consultorio 01 (Principal - General)' },
  { value: 'Consultorio 02 (Cirugía & Periodoncia)', label: 'Consultorio 02 (Cirugía & Periodoncia)' },
  { value: 'Consultorio 03 (Estética & Prótesis)', label: 'Consultorio 03 (Estética & Prótesis)' },
  { value: 'Consultorio 04 (Ortodoncia)', label: 'Consultorio 04 (Ortodoncia)' },
  { value: 'Consultorio 05 (Odontopediatría)', label: 'Consultorio 05 (Odontopediatría)' },
  { value: 'Consultorio Quirúrgico 1', label: 'Consultorio Quirúrgico 1' },
];

const PROCEDIMIENTOS_CONSULTA: Select2Option[] = [
  { value: 'Consulta y diagnóstico inicial', label: 'Consulta y diagnóstico inicial', sublabel: 'Evaluación general + Odontograma' },
  { value: 'Limpieza dental y profilaxis ultrasónica', label: 'Limpieza dental y profilaxis', sublabel: 'Destartraje y pulido' },
  { value: 'Curación con resina compuesta (1 cara)', label: 'Curación con resina (1 cara)', sublabel: 'Restauración estética' },
  { value: 'Control mensual de ortodoncia (Brackets)', label: 'Control mensual de ortodoncia', sublabel: 'Ajuste de arcos' },
  { value: 'Evaluación para implante dental', label: 'Evaluación de implantes', sublabel: 'Diagnóstico tomográfico' },
  { value: 'Urgencia por dolor agudo', label: 'Urgencia por dolor agudo', sublabel: 'Atención prioritaria inmediata' },
];

const METODOS_PAGO_OPTIONS: Select2Option[] = [
  { value: 'Efectivo', label: 'Efectivo en Caja', sublabel: 'Moneda nacional' },
  { value: 'Yape / Plin', label: 'Billetera Digital (Yape / Plin)', sublabel: 'Pago QR inmediato' },
  { value: 'Tarjeta Débito / Crédito', label: 'Tarjeta Débito / Crédito', sublabel: 'POS Izipay / Niubiz' },
  { value: 'Transferencia BCP / BBVA', label: 'Transferencia Bancaria', sublabel: 'Validación por comprobante' },
];

export const NewPacienteModal: React.FC<NewPacienteModalProps> = ({
  isOpen,
  onClose,
  doctors = DEFAULT_DOCTORS,
  onSubmit,
}) => {
  const { tenants, activeTenant } = useTenant();
  const [selectedTenantId, setSelectedTenantId] = useState(activeTenant.id);
  const [activeTab, setActiveTab] = useState<'filiacion' | 'alertas' | 'seguro' | 'consulta'>('filiacion');

  // Tab 1: Filiación & Contacto
  const [nombres, setNombres] = useState('');
  const [apellidos, setApellidos] = useState('');
  const [tipo, setTipo] = useState<TipoDocumento>('DNI');
  const [doc, setDoc] = useState('');
  const [fechaNac, setFechaNac] = useState('1996-05-15');
  const [edad, setEdad] = useState<number>(30);
  const [sex, setSex] = useState<Sexo>('F');
  const [tel, setTel] = useState('');
  const [mail, setMail] = useState('');
  const [dir, setDir] = useState('');

  // Tab 2: Alertas Médicas & Antecedentes (Base de Datos SQL)
  const [alergias, setAlergias] = useState('');
  const [enfermedades, setEnfermedades] = useState('');
  const [medicamentos, setMedicamentos] = useState('');
  const [motivoConsulta, setMotivoConsulta] = useState('');

  // Tab 3: Apoderado, Seguro & Clasificación
  const [contactoEmergenciaNom, setContactoEmergenciaNom] = useState('');
  const [contactoEmergenciaTel, setContactoEmergenciaTel] = useState('');
  const [contactoEmergenciaParentesco, setContactoEmergenciaParentesco] = useState('Familiar');
  const [apoderadoNom, setApoderadoNom] = useState('');
  const [apoderadoDoc, setApoderadoDoc] = useState('');
  const [apoderadoTel, setApoderadoTel] = useState('');
  const [aseguradora, setAseguradora] = useState('Particular (Sin seguro)');
  const [polizaSeguro, setPolizaSeguro] = useState('');
  const [tagsStr, setTagsStr] = useState('Nuevo');
  const [est, setEst] = useState<EstadoPaciente>('Activo');
  const [isFav, setIsFav] = useState(false);

  // Tab 4: Agendamiento de Primera Consulta (Cita)
  const [agendarCita, setAgendarCita] = useState(false);
  const [citaDoctor, setCitaDoctor] = useState(doctors[0]?.id || 'D1');
  const [citaBox, setCitaBox] = useState('Consultorio 01 (Principal - General)');
  const [citaFecha, setCitaFecha] = useState(() => new Date().toISOString().split('T')[0]);
  const [citaHora, setCitaHora] = useState('10:00');
  const [citaDuracion, setCitaDuracion] = useState<number>(45);
  const [citaTratamiento, setCitaTratamiento] = useState('Consulta y diagnóstico inicial');
  const [citaCosto, setCitaCosto] = useState<number>(80);
  const [citaMetodo, setCitaMetodo] = useState('Efectivo');
  const [citaNotas, setCitaNotas] = useState('');

  if (!isOpen) return null;

  // Lista de doctores formateada para Select2
  const doctorSelect2Options: Select2Option[] = doctors.map((d) => ({
    value: d.id,
    label: `${d.nombre} — ${d.esp}`,
    sublabel: `COP: ${d.cop} · Consultorio habitual: ${d.box?.replace(/box/i, 'Consultorio') || 'Consultorio 01'}`,
  }));

  // Cálculo automático de edad según fecha de nacimiento
  const handleFechaNacChange = (dateStr: string) => {
    setFechaNac(dateStr);
    if (dateStr) {
      const birth = new Date(dateStr);
      const today = new Date();
      let calculatedAge = today.getFullYear() - birth.getFullYear();
      const m = today.getMonth() - birth.getMonth();
      if (m < 0 || (m === 0 && today.getDate() < birth.getDate())) {
        calculatedAge--;
      }
      if (calculatedAge >= 0 && calculatedAge <= 120) {
        setEdad(calculatedAge);
      }
    }
  };

  const addAlergiaPreset = (tag: string) => {
    if (tag.includes('Ninguna')) {
      setAlergias('Ninguna');
      return;
    }
    if (!alergias || alergias.toLowerCase().includes('ningun')) {
      setAlergias(tag);
      return;
    }
    if (!alergias.toLowerCase().includes(tag.toLowerCase())) {
      setAlergias((prev) => `${prev}, ${tag}`);
    }
  };

  const addEnfermedadPreset = (tag: string) => {
    if (tag.includes('Ninguna') || tag.includes('Sin antecedentes')) {
      setEnfermedades('Sin antecedentes patológicos');
      return;
    }
    if (!enfermedades || enfermedades.toLowerCase().includes('sin antecedentes')) {
      setEnfermedades(tag);
      return;
    }
    if (!enfermedades.toLowerCase().includes(tag.toLowerCase())) {
      setEnfermedades((prev) => `${prev}, ${tag}`);
    }
  };

  const handleDoctorChange = (docId: string) => {
    setCitaDoctor(docId);
    const docObj = doctors.find((d) => d.id === docId);
    if (docObj?.box) {
      const match = CONSULTORIOS_CLINICA.find((b) => b.value.toLowerCase().includes(docObj.box!.toLowerCase()));
      if (match) setCitaBox(match.value);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const fullName = `${nombres.trim()} ${apellidos.trim()}`.trim();
    if (!fullName) {
      setActiveTab('filiacion');
      return;
    }

    const tags = tagsStr
      .split(',')
      .map((t) => t.trim())
      .filter(Boolean);

    const targetTenant = tenants.find((t) => t.id === selectedTenantId) || activeTenant;

    const pacienteData: Omit<Paciente, 'id'> = {
      nom: fullName,
      tipo,
      doc,
      fecha_nacimiento: fechaNac,
      edad: Number(edad),
      sex,
      tel,
      mail,
      dir,
      alergias: alergias.trim() || undefined,
      enfermedades: enfermedades.trim() || undefined,
      medicamentos: medicamentos.trim() || undefined,
      motivo_consulta: motivoConsulta.trim() || undefined,
      contacto_emergencia_nombre: contactoEmergenciaNom.trim() || undefined,
      contacto_emergencia_telefono: contactoEmergenciaTel.trim() || undefined,
      contacto_emergencia_parentesco: contactoEmergenciaParentesco.trim() || undefined,
      apoderado_nombre: apoderadoNom.trim() || undefined,
      apoderado_documento: apoderadoDoc.trim() || undefined,
      apoderado_telefono: apoderadoTel.trim() || undefined,
      aseguradora: aseguradora.trim() || undefined,
      poliza_seguro: polizaSeguro.trim() || undefined,
      tags,
      est,
      fav: isFav,
      tenantId: selectedTenantId,
      sedeNombre: targetTenant.nombre,
    };

    const citaDataPayload: NewCitaData | undefined = agendarCita
      ? {
          doctor: citaDoctor,
          fecha: citaFecha,
          hora: citaHora,
          duracion: citaDuracion,
          box: citaBox,
          tratamiento: citaTratamiento || motivoConsulta || 'Consulta y diagnóstico inicial',
          costo: Number(citaCosto) || 0,
          metodo: citaMetodo,
          notas: citaNotas.trim() || motivoConsulta || undefined,
          tenantId: selectedTenantId,
          sedeNombre: targetTenant.nombre,
        }
      : undefined;

    onSubmit(pacienteData, citaDataPayload);
    onClose();
  };

  return (
    <div className="modal-overlay">
      <div className="modal" style={{ maxWidth: '820px', width: '95%', minHeight: '620px', display: 'flex', flexDirection: 'column' }}>
        {/* Cabecera del Modal */}
        <div className="modal-head">
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div
              style={{
                width: '38px',
                height: '38px',
                borderRadius: '8px',
                background: 'rgba(59, 130, 246, 0.12)',
                color: 'var(--primary)',
                display: 'grid',
                placeItems: 'center',
              }}
            >
              <Icon name="users" size="md" />
            </div>
            <div>
              <h3 style={{ margin: 0, fontSize: '16px', fontWeight: 700, color: 'var(--text)' }}>
                Ficha de Registro de Nuevo Paciente
              </h3>
              <p style={{ margin: 0, fontSize: '12px', color: 'var(--text-muted)' }}>
                Filiación, antecedentes clínicos y opción de agendar primera consulta en un solo paso
              </p>
            </div>
          </div>
          <button className="icon-btn" onClick={onClose} aria-label="Cerrar modal">
            <Icon name="x" />
          </button>
        </div>

        {/* Barra de pestañas segmentadas */}
        <div
          style={{
            display: 'flex',
            borderBottom: '1px solid var(--border)',
            background: 'var(--surface-2)',
            padding: '4px 16px',
            gap: '6px',
            overflowX: 'auto',
          }}
        >
          <button
            type="button"
            onClick={() => setActiveTab('filiacion')}
            className={`btn btn-sm ${activeTab === 'filiacion' ? 'btn-primary' : 'btn-ghost'}`}
            style={{ borderRadius: '6px' }}
          >
            <Icon name="user" size="sm" />
            <span>1. Filiación</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('alertas')}
            className={`btn btn-sm ${activeTab === 'alertas' ? 'btn-primary' : 'btn-ghost'}`}
            style={{ borderRadius: '6px' }}
          >
            <Icon name="alert" size="sm" />
            <span>2. Alertas &amp; Médica</span>
            {(alergias || enfermedades) && (
              <span
                style={{
                  width: '6px',
                  height: '6px',
                  borderRadius: '50%',
                  background: 'var(--danger)',
                }}
              />
            )}
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('seguro')}
            className={`btn btn-sm ${activeTab === 'seguro' ? 'btn-primary' : 'btn-ghost'}`}
            style={{ borderRadius: '6px' }}
          >
            <Icon name="shield" size="sm" />
            <span>3. Seguro &amp; Tutor</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setAgendarCita(true);
              setActiveTab('consulta');
            }}
            className={`btn btn-sm ${activeTab === 'consulta' ? 'btn-primary' : 'btn-ghost'}`}
            style={{ borderRadius: '6px' }}
          >
            <Icon name="calendar" size="sm" />
            <span>4. Primera Consulta</span>
            <span className="badge-opcional">{agendarCita ? 'Activa' : 'Opcional'}</span>
          </button>
        </div>

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', flex: 1, minHeight: 0 }}>
          <div className="modal-body" style={{ minHeight: '460px', maxHeight: '68vh', overflowY: 'auto' }}>
            {/* TAB 1: FILIACIÓN & CONTACTO */}
            {activeTab === 'filiacion' && (
              <div className="form-grid">
                {/* Selector de Sede de Registro */}
                <div className="field full" style={{ background: 'var(--surface-2)', padding: '10px 14px', borderRadius: '8px', border: '1px solid var(--border)', marginBottom: '4px' }}>
                  <label style={{ display: 'flex', alignItems: 'center', gap: '6px', fontWeight: 700, color: 'var(--primary)', marginBottom: '4px' }}>
                    <Icon name="building" size="sm" />
                    <span>Sede / Clínica de Registro del Paciente *</span>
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
                    El expediente clínico y sus citas quedarán adscritos a esta sede.
                  </span>
                </div>

                <div className="field">
                  <label>Nombres del Paciente *</label>
                  <input
                    className="input"
                    value={nombres}
                    onChange={(e) => setNombres(e.target.value)}
                    placeholder="Ej: Sofía Valentina"
                    required
                    autoFocus
                  />
                </div>

                <div className="field">
                  <label>Apellidos Completos *</label>
                  <input
                    className="input"
                    value={apellidos}
                    onChange={(e) => setApellidos(e.target.value)}
                    placeholder="Ej: Mendoza Alarcón"
                    required
                  />
                </div>

                <div className="field">
                  <label>Tipo de Documento *</label>
                  <Select2
                    options={TIPO_DOC_OPTIONS}
                    value={tipo}
                    onChange={(val) => setTipo(val as TipoDocumento)}
                    searchPlaceholder="Buscar documento..."
                  />
                </div>

                <div className="field">
                  <label>N° Documento ({tipo}) *</label>
                  <input
                    className="input"
                    value={doc}
                    onChange={(e) => setDoc(e.target.value)}
                    placeholder={tipo === 'DNI' ? '8 dígitos (ej: 75789012)' : 'Ej: 001928374'}
                    required
                  />
                </div>

                <div className="field">
                  <label>Fecha de Nacimiento</label>
                  <input
                    type="date"
                    className="input"
                    value={fechaNac}
                    onChange={(e) => handleFechaNacChange(e.target.value)}
                  />
                </div>

                <div className="field">
                  <label>Edad Calculada</label>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <input
                      type="number"
                      className="input"
                      value={edad}
                      onChange={(e) => setEdad(Number(e.target.value))}
                      min={0}
                      max={120}
                      style={{ width: '90px' }}
                    />
                    <span style={{ fontSize: '13px', color: 'var(--text-muted)' }}>
                      años cumplidos {edad < 18 ? '(Menor de edad)' : ''}
                    </span>
                  </div>
                </div>

                <div className="field">
                  <label>Sexo Biológico *</label>
                  <Select2
                    options={SEXO_OPTIONS}
                    value={sex}
                    onChange={(val) => setSex(val as Sexo)}
                    searchPlaceholder="Buscar sexo..."
                  />
                </div>

                <div className="field">
                  <label>Teléfono Móvil / WhatsApp *</label>
                  <input
                    className="input"
                    value={tel}
                    onChange={(e) => setTel(e.target.value)}
                    placeholder="Ej: 987 654 321"
                    required
                  />
                </div>

                <div className="field">
                  <label>Correo Electrónico</label>
                  <input
                    type="email"
                    className="input"
                    value={mail}
                    onChange={(e) => setMail(e.target.value)}
                    placeholder="ejemplo@paciente.pe"
                  />
                </div>

                <div className="field">
                  <label>Dirección de Residencia</label>
                  <input
                    className="input"
                    value={dir}
                    onChange={(e) => setDir(e.target.value)}
                    placeholder="Ej: Av. Javier Prado Este 4500, Surco"
                  />
                </div>
              </div>
            )}

            {/* TAB 2: ALERTAS MÉDICAS & ANTECEDENTES */}
            {activeTab === 'alertas' && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                {/* Bloque 1: Alertas Críticas & Catálogo de Riesgos */}
                <div style={{ border: '1px solid var(--border)', borderRadius: '8px', padding: '14px', background: 'var(--surface-2)' }}>
                  <h4 style={{ margin: '0 0 12px 0', fontSize: '13px', color: 'var(--text)', display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <Icon name="alert" size="sm" style={{ color: 'var(--danger)' }} />
                    <span>Alertas Clínicas Críticas &amp; Catálogo Odontológico</span>
                  </h4>
                  <div className="form-grid">
                    {/* Columna 1: Alergias */}
                    <div className="field">
                      <label style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <span>Alergias Conocidas</span>
                        <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                          {alergias && (
                            <button
                              type="button"
                              onClick={() => setAlergias('')}
                              style={{
                                background: 'none',
                                border: 'none',
                                color: 'var(--danger)',
                                fontSize: '11.5px',
                                cursor: 'pointer',
                                padding: 0,
                                textDecoration: 'underline',
                              }}
                            >
                              Limpiar
                            </button>
                          )}
                          <span style={{ color: 'var(--text-muted)', fontSize: '11px' }}>Fármacos / Insumos</span>
                        </div>
                      </label>
                      <div style={{ marginBottom: '8px' }}>
                        <Select2
                          options={ALERGIAS_SELECT2_OPTIONS}
                          value=""
                          onChange={(val) => {
                            if (val) addAlergiaPreset(val);
                          }}
                          placeholder="Seleccionar o buscar alergia..."
                          searchPlaceholder="Buscar por medicamento o material..."
                        />
                      </div>
                      <input
                        className="input"
                        value={alergias}
                        onChange={(e) => setAlergias(e.target.value)}
                        placeholder="Ej: Penicilina, Látex (o escribe 'Ninguna')"
                      />
                    </div>

                    {/* Columna 2: Enfermedades Sistémicas */}
                    <div className="field">
                      <label style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <span>Enfermedades Sistémicas</span>
                        <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                          {enfermedades && (
                            <button
                              type="button"
                              onClick={() => setEnfermedades('')}
                              style={{
                                background: 'none',
                                border: 'none',
                                color: 'var(--text-muted)',
                                fontSize: '11.5px',
                                cursor: 'pointer',
                                padding: 0,
                                textDecoration: 'underline',
                              }}
                            >
                              Limpiar
                            </button>
                          )}
                          <span style={{ color: 'var(--text-muted)', fontSize: '11px' }}>Preexistentes</span>
                        </div>
                      </label>
                      <div style={{ marginBottom: '8px' }}>
                        <Select2
                          options={ENFERMEDADES_SELECT2_OPTIONS}
                          value=""
                          onChange={(val) => {
                            if (val) addEnfermedadPreset(val);
                          }}
                          placeholder="Seleccionar o buscar comorbilidad..."
                          searchPlaceholder="Buscar por patología o condición..."
                        />
                      </div>
                      <input
                        className="input"
                        value={enfermedades}
                        onChange={(e) => setEnfermedades(e.target.value)}
                        placeholder="Ej: Hipertensión, Diabetes (o 'Sin antecedentes')"
                      />
                    </div>
                  </div>
                </div>

                {/* Bloque 2: Medicación Habitual y Motivo */}
                <div style={{ border: '1px solid var(--border)', borderRadius: '8px', padding: '14px', background: 'var(--surface)' }}>
                  <h4 style={{ margin: '0 0 12px 0', fontSize: '13px', color: 'var(--text)', display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <Icon name="file" size="sm" style={{ color: 'var(--primary)' }} />
                    <span>Medicación Habitual &amp; Motivo Inicial de Consulta</span>
                  </h4>
                  <div className="form-grid">
                    <div className="field">
                      <label>Medicación Habitual Actual</label>
                      <input
                        className="input"
                        value={medicamentos}
                        onChange={(e) => setMedicamentos(e.target.value)}
                        placeholder="Ej: Losartán 50mg/día, Aspirina 100mg, Levotiroxina"
                      />
                    </div>

                    <div className="field">
                      <label>Motivo Inicial de Consulta</label>
                      <textarea
                        className="input"
                        rows={1}
                        style={{ minHeight: '38px', resize: 'vertical' }}
                        value={motivoConsulta}
                        onChange={(e) => {
                          setMotivoConsulta(e.target.value);
                          if (!citaTratamiento || citaTratamiento === 'Consulta y diagnóstico inicial') {
                            setCitaTratamiento(e.target.value || 'Consulta y diagnóstico inicial');
                          }
                        }}
                        placeholder="Ej: Dolor agudo al masticar, sensibilidad térmica..."
                      />
                    </div>
                  </div>
                </div>

                {/* Banner de Sincronización Clínica */}
                <div
                  style={{
                    border: '1px solid rgba(59, 130, 246, 0.25)',
                    borderRadius: '8px',
                    padding: '10px 14px',
                    background: 'rgba(59, 130, 246, 0.05)',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '10px',
                    fontSize: '12px',
                    color: 'var(--text-soft)',
                  }}
                >
                  <Icon name="shield" size="sm" style={{ color: 'var(--primary)', flexShrink: 0 }} />
                  <div>
                    <strong>Sincronización Clínica:</strong> Las alertas de alergias o patologías sistémicas se reflejarán automáticamente en el historial clínico, alertas de anestesia y el odontograma.
                  </div>
                </div>
              </div>
            )}

            {/* TAB 3: SEGURO, APODERADO & CLASIFICACIÓN */}
            {activeTab === 'seguro' && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                {/* Contacto de Emergencia */}
                <div style={{ border: '1px solid var(--border)', borderRadius: '8px', padding: '14px', background: 'var(--surface-2)' }}>
                  <h4 style={{ margin: '0 0 10px 0', fontSize: '13px', color: 'var(--text)', display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <Icon name="phone" size="sm" style={{ color: 'var(--ok)' }} />
                    <span>Contacto de Emergencia</span>
                  </h4>
                  <div className="form-grid">
                    <div className="field">
                      <label>Nombre del Contacto</label>
                      <input
                        className="input"
                        value={contactoEmergenciaNom}
                        onChange={(e) => setContactoEmergenciaNom(e.target.value)}
                        placeholder="Ej: Carlos Mendoza"
                      />
                    </div>
                    <div className="field">
                      <label>Teléfono de Emergencia</label>
                      <input
                        className="input"
                        value={contactoEmergenciaTel}
                        onChange={(e) => setContactoEmergenciaTel(e.target.value)}
                        placeholder="Ej: 981 234 567"
                      />
                    </div>
                    <div className="field full">
                      <label>Parentesco</label>
                      <select
                        className="select"
                        value={contactoEmergenciaParentesco}
                        onChange={(e) => setContactoEmergenciaParentesco(e.target.value)}
                      >
                        <option value="Cónyuge / Pareja">Cónyuge / Pareja</option>
                        <option value="Padre / Madre">Padre / Madre</option>
                        <option value="Hermano/a">Hermano/a</option>
                        <option value="Hijo/a">Hijo/a</option>
                        <option value="Otro Familiar">Otro Familiar</option>
                        <option value="Tutor Legal">Tutor Legal</option>
                        <option value="Amigo / Conocido">Amigo / Conocido</option>
                      </select>
                    </div>
                  </div>
                </div>

                {/* Apoderado / Menor de edad */}
                {edad < 18 && (
                  <div style={{ border: '1px solid var(--border)', borderRadius: '8px', padding: '14px', background: 'rgba(59, 130, 246, 0.05)' }}>
                    <h4 style={{ margin: '0 0 10px 0', fontSize: '13px', color: 'var(--primary)', display: 'flex', alignItems: 'center', gap: '6px' }}>
                      <Icon name="users" size="sm" />
                      <span>Apoderado o Representante Legal (Paciente menor de edad: {edad} años)</span>
                    </h4>
                    <div className="form-grid">
                      <div className="field">
                        <label>Nombre del Apoderado</label>
                        <input
                          className="input"
                          value={apoderadoNom}
                          onChange={(e) => setApoderadoNom(e.target.value)}
                          placeholder="Ej: Patricia Alarcón R."
                        />
                      </div>
                      <div className="field">
                        <label>DNI / Documento del Apoderado</label>
                        <input
                          className="input"
                          value={apoderadoDoc}
                          onChange={(e) => setApoderadoDoc(e.target.value)}
                          placeholder="Ej: 09847123"
                        />
                      </div>
                      <div className="field full">
                        <label>Teléfono del Apoderado</label>
                        <input
                          className="input"
                          value={apoderadoTel}
                          onChange={(e) => setApoderadoTel(e.target.value)}
                          placeholder="Ej: 994 555 123"
                        />
                      </div>
                    </div>
                  </div>
                )}

                {/* Aseguradora y Póliza */}
                <div style={{ border: '1px solid var(--border)', borderRadius: '8px', padding: '14px', background: 'var(--surface)' }}>
                  <h4 style={{ margin: '0 0 10px 0', fontSize: '13px', color: 'var(--text)', display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <Icon name="shield" size="sm" style={{ color: 'var(--primary)' }} />
                    <span>Convenio o Cobertura de Seguro Dental</span>
                  </h4>
                  <div className="form-grid">
                    <div className="field">
                      <label>Aseguradora / Entidad</label>
                      <select
                        className="select"
                        value={aseguradora}
                        onChange={(e) => setAseguradora(e.target.value)}
                      >
                        <option value="Particular (Sin seguro)">Particular (Sin seguro) (Tarifa estándar clínica)</option>
                        <option value="Pacífico Seguros">Pacífico Seguros Dental (Convenio EPS)</option>
                        <option value="Rímac Seguros">Rímac EPS / Dental (Copago preferencial)</option>
                        <option value="Sanitas Perú">Sanitas EPS Odontología</option>
                        <option value="Mapfre">Mapfre Dental (Póliza dental activa)</option>
                        <option value="La Positiva">La Positiva Seguros</option>
                        <option value="Plan Corporativo FJL">Plan Corporativo FJL Dental</option>
                      </select>
                    </div>
                    <div className="field">
                      <label>N° Póliza / Afiliación</label>
                      <input
                        className="input"
                        value={polizaSeguro}
                        onChange={(e) => setPolizaSeguro(e.target.value)}
                        placeholder="Ej: POL-992384-01"
                      />
                    </div>
                  </div>
                </div>

                {/* Clasificación y Estado */}
                <div className="form-grid">
                  <div className="field">
                    <label>Etiquetas Clínicas (separadas por coma)</label>
                    <input
                      className="input"
                      value={tagsStr}
                      onChange={(e) => setTagsStr(e.target.value)}
                      placeholder="VIP, Ortodoncia, Sensibilidad"
                    />
                  </div>

                  <div className="field">
                    <label>Estado Inicial en el Sistema</label>
                    <select
                      className="select"
                      value={est}
                      onChange={(e) => setEst(e.target.value as EstadoPaciente)}
                    >
                      <option value="Activo">Activo (Habilitado para citas)</option>
                      <option value="Inactivo">Inactivo (Temporalmente sin citas)</option>
                      <option value="Moroso">Moroso (Deuda pendiente)</option>
                    </select>
                  </div>

                  <div className="field full">
                    <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', marginTop: '4px' }}>
                      <input
                        type="checkbox"
                        checked={isFav}
                        onChange={(e) => setIsFav(e.target.checked)}
                        style={{ width: '16px', height: '16px', cursor: 'pointer' }}
                      />
                      <span style={{ fontSize: '13px', fontWeight: 600, color: 'var(--text)' }}>
                        Marcar como Paciente Destacado / VIP (Atención Preferencial)
                      </span>
                    </label>
                  </div>
                </div>

                {/* Declaración de Confidencialidad y Ley 29733 */}
                <div
                  style={{
                    background: 'var(--surface-2)',
                    border: '1px solid var(--border)',
                    borderRadius: '8px',
                    padding: '10px 14px',
                    fontSize: '11.5px',
                    color: 'var(--text-muted)',
                    lineHeight: '1.45',
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: '10px',
                  }}
                >
                  <Icon name="shield" size="sm" style={{ color: 'var(--primary)', flexShrink: 0, marginTop: '2px' }} />
                  <div>
                    <span style={{ fontWeight: 600, color: 'var(--text)' }}>
                      Conformidad de Tratamiento de Datos (Ley N° 29733):
                    </span>{' '}
                    Al registrar este expediente, la clínica certifica actuar como Titular del Banco de Datos y haber recabado el consentimiento del paciente (o apoderado) para el tratamiento y custodia de su historial clínico.
                  </div>
                </div>

                {/* TARJETA DESTACADA: AGENDAR PRIMERA CONSULTA AHORA */}
                <div className="agendar-cita-prompt-box">
                  <div className="prompt-content">
                    <div className="prompt-icon">
                      <Icon name="calendar" size="md" />
                    </div>
                    <div>
                      <b className="prompt-title">¿Deseas programar su primera consulta médica ahora?</b>
                      <p className="prompt-desc">
                        Asigna odontólogo, consultorio y horario para insertar automáticamente la cita en la agenda.
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    className="btn btn-primary btn-sm prompt-btn"
                    onClick={() => {
                      setAgendarCita(true);
                      setActiveTab('consulta');
                    }}
                  >
                    <Icon name="calendar" size="sm" />
                    <span>+ Agendar Consulta</span>
                  </button>
                </div>
              </div>
            )}

            {/* TAB 4: AGENDAR PRIMERA CONSULTA / CITA */}
            {activeTab === 'consulta' && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                <div className="cita-section-banner">
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <div
                      style={{
                        width: '32px',
                        height: '32px',
                        borderRadius: '6px',
                        background: 'var(--primary-soft)',
                        color: 'var(--primary)',
                        display: 'grid',
                        placeItems: 'center',
                      }}
                    >
                      <Icon name="calendar" size="sm" />
                    </div>
                    <div>
                      <b style={{ fontSize: '13.5px', color: 'var(--text)' }}>
                        Programación de Primera Cita para {nombres || 'el nuevo paciente'}
                      </b>
                      <p style={{ margin: 0, fontSize: '11.5px', color: 'var(--text-muted)' }}>
                        Esta cita quedará registrada en la Agenda General y el Odontograma al guardar el paciente.
                      </p>
                    </div>
                  </div>
                  <span className="badge ok">
                    <span className="dot ok" /> Cita Lista para Agenda
                  </span>
                </div>

                <div className="form-grid">
                  {/* Profesional / Odontólogo Tratante con Select2 */}
                  <div className="field full">
                    <label>Odontólogo Tratante Asignado *</label>
                    <Select2
                      options={doctorSelect2Options}
                      value={citaDoctor}
                      onChange={handleDoctorChange}
                      searchPlaceholder="Buscar por nombre o especialidad del odontólogo..."
                    />
                  </div>

                  {/* Consultorio / Sillón Físico con Select2 */}
                  <div className="field">
                    <label>Consultorio / Sillón Dental *</label>
                    <Select2
                      options={CONSULTORIOS_CLINICA}
                      value={citaBox}
                      onChange={(val) => setCitaBox(val)}
                      searchPlaceholder="Buscar consultorio o sillón..."
                    />
                  </div>

                  {/* Fecha de la Cita */}
                  <div className="field">
                    <label>Fecha de la Cita *</label>
                    <input
                      type="date"
                      className="input"
                      value={citaFecha}
                      onChange={(e) => setCitaFecha(e.target.value)}
                      required
                    />
                  </div>

                  {/* Hora de Inicio */}
                  <div className="field">
                    <label>Hora de Inicio *</label>
                    <input
                      type="time"
                      className="input"
                      value={citaHora}
                      onChange={(e) => setCitaHora(e.target.value)}
                      required
                    />
                  </div>

                  {/* Duración Estimada */}
                  <div className="field">
                    <label>Duración Estimada</label>
                    <select
                      className="select"
                      value={citaDuracion}
                      onChange={(e) => setCitaDuracion(Number(e.target.value))}
                    >
                      <option value={30}>30 minutos (Control rápido / Diagnóstico)</option>
                      <option value={45}>45 minutos (Evaluación estándar)</option>
                      <option value={60}>60 minutos (1 hora - Procedimiento completo)</option>
                      <option value={90}>90 minutos (1 hora y media - Cirugía/Rehabilitación)</option>
                    </select>
                  </div>

                  {/* Procedimiento o Motivo con Select2 */}
                  <div className="field full">
                    <label>Procedimiento / Motivo de Consulta *</label>
                    <Select2
                      options={PROCEDIMIENTOS_CONSULTA}
                      value={citaTratamiento}
                      onChange={(val) => setCitaTratamiento(val)}
                      searchPlaceholder="Buscar procedimiento odontológico..."
                    />
                  </div>

                  {/* Costo de Consulta */}
                  <div className="field">
                    <label>Costo Estimado de la Consulta (S/)</label>
                    <input
                      type="number"
                      className="input"
                      value={citaCosto}
                      onChange={(e) => setCitaCosto(Number(e.target.value))}
                      min={0}
                      step={5}
                      placeholder="80.00"
                    />
                  </div>

                  {/* Método de Pago con Select2 */}
                  <div className="field">
                    <label>Método de Pago Previsto</label>
                    <Select2
                      options={METODOS_PAGO_OPTIONS}
                      value={citaMetodo}
                      onChange={(val) => setCitaMetodo(val)}
                      searchPlaceholder="Buscar método de pago..."
                    />
                  </div>

                  {/* Notas o Indicaciones Clínicas */}
                  <div className="field full">
                    <label>Notas Clínicas / Indicaciones para Recepción</label>
                    <textarea
                      className="textarea"
                      rows={2}
                      value={citaNotas}
                      onChange={(e) => setCitaNotas(e.target.value)}
                      placeholder="Ej: Paciente refiere ligera inflamación. Solicitar radiografía panorámica antes de pasar al consultorio..."
                    />
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Pie del modal con navegación adaptativa */}
          <div className="modal-foot" style={{ justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              {activeTab !== 'filiacion' && (
                <button
                  type="button"
                  className="btn btn-ghost"
                  onClick={() => {
                    if (activeTab === 'consulta') setActiveTab('seguro');
                    else if (activeTab === 'seguro') setActiveTab('alertas');
                    else if (activeTab === 'alertas') setActiveTab('filiacion');
                  }}
                >
                  <Icon name="arrow-left" size="sm" />
                  <span>Anterior</span>
                </button>
              )}
            </div>

            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
              <button type="button" className="btn" onClick={onClose}>
                Cancelar
              </button>

              {activeTab === 'filiacion' && (
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={() => setActiveTab('alertas')}
                >
                  <span>Siguiente: Alertas</span>
                  <Icon name="chevron-r" size="sm" />
                </button>
              )}

              {activeTab === 'alertas' && (
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={() => setActiveTab('seguro')}
                >
                  <span>Siguiente: Seguro &amp; Tutor</span>
                  <Icon name="chevron-r" size="sm" />
                </button>
              )}

              {activeTab === 'seguro' && (
                <>
                  <button
                    type="submit"
                    className="btn btn-secondary"
                    onClick={() => setAgendarCita(false)}
                    title="Registrar paciente en el sistema sin agendar cita aún"
                  >
                    <Icon name="check" size="sm" />
                    <span>Guardar Solo Paciente</span>
                  </button>
                  <button
                    type="button"
                    className="btn btn-primary"
                    onClick={() => {
                      setAgendarCita(true);
                      setActiveTab('consulta');
                    }}
                    title="Pasar al paso 4 para agendar su cita"
                  >
                    <span>Siguiente: Agendar Consulta</span>
                    <Icon name="chevron-r" size="sm" />
                  </button>
                </>
              )}

              {activeTab === 'consulta' && (
                <button
                  type="submit"
                  className="btn btn-primary"
                  style={{ background: 'var(--primary)' }}
                >
                  <Icon name="check" size="sm" />
                  <span>Guardar Paciente y Agendar Cita</span>
                </button>
              )}
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};
