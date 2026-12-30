import React, { useState, useEffect, useCallback } from 'react';
import { Icon } from '../Icon';
import { TenantClinic, useTenant } from '../../context/TenantContext';
import { AuthUser } from '../../types/dental.types';

export interface LibroReclamacionesModalProps {
  isOpen: boolean;
  onClose: () => void;
  onShowToast?: (msg: string, type?: 'ok' | 'warn' | 'err') => void;
  currentUser?: AuthUser | null;
  onCreated?: (record: ReclamacionData) => void;
}

export interface ReclamacionData {
  id: string;
  correlativo: string;
  fecha: string;
  hora: string;
  tenantId?: string;
  tenantNombre?: string;
  usuarioEmisor?: string;
  copOdontologo?: string;
  tipoPersona: 'juridica' | 'natural';
  nombreRazonSocial: string;
  documentoTipo: 'DNI' | 'CE' | 'RUC';
  documentoNumero: string;
  telefono: string;
  email: string;
  direccion: string;
  tipoBien: 'servicio' | 'producto';
  montoReclamado?: string;
  tipoDisconformidad: 'Reclamo' | 'Queja';
  detalle: string;
  pedidoConcreto: string;
  estado: 'Registrado' | 'En Proceso' | 'Atendido';
}

export const LibroReclamacionesModal = ({
  isOpen,
  onClose,
  onShowToast,
  currentUser,
  onCreated,
}: LibroReclamacionesModalProps): React.JSX.Element | null => {
  const { activeTenant, tenants } = useTenant();
  const [submittedData, setSubmittedData] = useState<ReclamacionData | null>(null);

  // Empresa / Consultorio seleccionado (por defecto el tenant activo)
  const [selectedTenantId, setSelectedTenantId] = useState<string>(activeTenant.id);
  const [tipoPersona, setTipoPersona] = useState<'juridica' | 'natural'>('juridica');
  const [nombreRazonSocial, setNombreRazonSocial] = useState('');
  const [documentoTipo, setDocumentoTipo] = useState<'DNI' | 'CE' | 'RUC'>('DNI');
  const [documentoNumero, setDocumentoNumero] = useState('');
  const [copOdontologo, setCopOdontologo] = useState('');
  const [telefono, setTelefono] = useState('');
  const [email, setEmail] = useState('');
  const [direccion, setDireccion] = useState('');
  const [montoReclamado, setMontoReclamado] = useState('');
  const [tipoDisconformidad, setTipoDisconformidad] = useState<'Reclamo' | 'Queja'>('Reclamo');
  const [detalle, setDetalle] = useState('');
  const [pedidoConcreto, setPedidoConcreto] = useState('');
  const [aceptoVeracidad, setAceptoVeracidad] = useState(true);

  const applyTenantOrOdontologo = useCallback(
    (tenant: TenantClinic, perfil: 'juridica' | 'natural') => {
      setSelectedTenantId(tenant.id);
      setTipoPersona(perfil);

      if (perfil === 'natural') {
        const useUserData = tenant.id === activeTenant.id && currentUser?.rol === 'Odontólogo Especialista';
        setNombreRazonSocial(
          useUserData ? currentUser.nombre : tenant.razonSocial || tenant.nombre
        );
        const docTipo = tenant.documentoTipo && tenant.documentoTipo !== 'RUC' ? tenant.documentoTipo : 'DNI';
        setDocumentoTipo(docTipo);
        setDocumentoNumero(
          (useUserData && currentUser?.dni) || tenant.documentoNumero || currentUser?.dni || ''
        );
        setCopOdontologo((useUserData && currentUser?.cop) || tenant.copTitular || currentUser?.cop || '');
      } else {
        setNombreRazonSocial(tenant.razonSocial || tenant.nombre);
        if (tenant.ruc) {
          setDocumentoTipo('RUC');
          setDocumentoNumero(tenant.ruc);
        } else if (tenant.documentoNumero) {
          setDocumentoTipo(tenant.documentoTipo || 'DNI');
          setDocumentoNumero(tenant.documentoNumero);
        } else {
          setDocumentoTipo('DNI');
          setDocumentoNumero(currentUser?.dni || '');
        }
        setCopOdontologo(tenant.copTitular || currentUser?.cop || '');
      }

      setTelefono(
        tenant.id === activeTenant.id && currentUser?.telefono
          ? currentUser.telefono
          : tenant.telefono || tenant.whatsapp || '01 445 8890'
      );
      setEmail(
        tenant.id === activeTenant.id && currentUser?.correo
          ? currentUser.correo
          : tenant.correo || 'admin@dentalfc.pe'
      );
      setDireccion(tenant.direccion || 'Av. Primavera 1050, Santiago de Surco, Lima');
    },
    [activeTenant.id, currentUser]
  );

  // Cargar automáticamente los datos del odontólogo/sede autenticado al abrir el modal
  useEffect(() => {
    if (isOpen && activeTenant) {
      const perfilInicial: 'juridica' | 'natural' =
        activeTenant.modalidad === 'independiente' || currentUser?.rol === 'Odontólogo Especialista'
          ? 'natural'
          : 'juridica';
      applyTenantOrOdontologo(activeTenant, perfilInicial);
      setAceptoVeracidad(true);
    }
  }, [isOpen, activeTenant, currentUser, applyTenantOrOdontologo]);

  if (!isOpen) return null;

  const targetTenant = tenants.find((t) => t.id === selectedTenantId) || activeTenant;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!aceptoVeracidad) {
      alert('Debe declarar la veracidad de los datos registrados conforme a ley.');
      return;
    }

    const now = new Date();
    const correlativoNum = Math.floor(1000 + Math.random() * 9000);
    const correlativo = `REC-${now.getFullYear()}-${String(correlativoNum).padStart(5, '0')}`;

    const newRecord: ReclamacionData = {
      id: `LR-${Date.now()}`,
      correlativo,
      fecha: now.toLocaleDateString('es-PE'),
      hora: now.toLocaleTimeString('es-PE', { hour: '2-digit', minute: '2-digit' }),
      tenantId: targetTenant.id,
      tenantNombre: targetTenant.nombre,
      usuarioEmisor: currentUser ? `${currentUser.nombre} (${currentUser.rol})` : 'Titular de Sede',
      copOdontologo: copOdontologo.trim() || undefined,
      tipoPersona,
      nombreRazonSocial: nombreRazonSocial.trim(),
      documentoTipo,
      documentoNumero: documentoNumero.trim(),
      telefono: telefono.trim(),
      email: email.trim(),
      direccion: direccion.trim(),
      tipoBien: 'servicio',
      montoReclamado: montoReclamado ? `S/. ${parseFloat(montoReclamado).toFixed(2)}` : undefined,
      tipoDisconformidad,
      detalle: detalle.trim(),
      pedidoConcreto: pedidoConcreto.trim(),
      estado: 'Registrado',
    };

    // Guardar en almacenamiento local
    try {
      const existing = JSON.parse(localStorage.getItem('dentalfc_libro_reclamaciones') || '[]');
      existing.unshift(newRecord);
      localStorage.setItem('dentalfc_libro_reclamaciones', JSON.stringify(existing));
    } catch {
      // Ignorar fallback
    }

    onCreated?.(newRecord);
    setSubmittedData(newRecord);
    onShowToast?.(
      `Hoja de Reclamación ${correlativo} registrada para ${nombreRazonSocial.trim()}. Se envió acuse a ${email.trim()}`,
      'ok'
    );
  };

  const handlePrint = () => {
    window.print();
  };

  const handleResetAndClose = () => {
    setSubmittedData(null);
    setMontoReclamado('');
    setDetalle('');
    setPedidoConcreto('');
    onClose();
  };

  return (
    <div className="modal-overlay" style={{ zIndex: 9999 }}>
      <div
        className="modal"
        style={{
          maxWidth: '740px',
          width: '95%',
          maxHeight: '90vh',
          display: 'flex',
          flexDirection: 'column',
          background: 'var(--surface)',
        }}
      >
        {/* Cabecera Oficial INDECOPI */}
        <div
          className="modal-head"
          style={{
            background: 'linear-gradient(135deg, rgba(37, 99, 235, 0.08) 0%, rgba(16, 185, 129, 0.05) 100%)',
            borderBottom: '1px solid var(--border)',
            padding: '16px 20px',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div
              style={{
                width: '42px',
                height: '42px',
                borderRadius: '10px',
                background: 'var(--primary-soft)',
                color: 'var(--primary)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                border: '1px solid rgba(37, 99, 235, 0.25)',
              }}
            >
              <Icon name="book" size="md" />
            </div>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <h3 style={{ margin: 0, fontSize: '16px', fontWeight: 700, color: 'var(--text)' }}>
                  Libro de Reclamaciones Virtual
                </h3>
                <span
                  className="badge"
                  style={{
                    fontSize: '10.5px',
                    fontWeight: 600,
                    background: 'var(--surface-2)',
                    color: 'var(--primary)',
                    border: '1px solid var(--border)',
                  }}
                >
                  D.S. N° 011-2011-PCM
                </span>
              </div>
              <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>
                Dental FJL / Nexora Suite Odontológica SaaS • Canal de Quejas y Reclamos B2B
              </span>
            </div>
          </div>

          <button
            type="button"
            className="icon-btn"
            onClick={handleResetAndClose}
            aria-label="Cerrar"
          >
            <Icon name="x" />
          </button>
        </div>

        {/* Cuerpo del Modal */}
        <div className="modal-body" style={{ overflowY: 'auto', padding: '20px' }}>
          {submittedData ? (
            /* Vista de Constancia / Hoja de Reclamación Emitida */
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '16px',
                animation: 'fadeIn 0.2s ease-out',
              }}
            >
              <div
                style={{
                  padding: '16px 20px',
                  borderRadius: '10px',
                  background: 'var(--ok-soft, rgba(16, 185, 129, 0.1))',
                  border: '1px solid rgba(16, 185, 129, 0.3)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                }}
              >
                <div
                  style={{
                    width: '36px',
                    height: '36px',
                    borderRadius: '50%',
                    background: 'var(--ok)',
                    color: '#fff',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                  }}
                >
                  <Icon name="check" size="sm" />
                </div>
                <div>
                  <b style={{ color: 'var(--ok)', fontSize: '14px', display: 'block' }}>
                    Reclamación Registrada Exitosamente
                  </b>
                  <span style={{ fontSize: '12.5px', color: 'var(--text)' }}>
                    Código Oficial de Atención:{' '}
                    <strong style={{ fontFamily: 'var(--font-mono)' }}>{submittedData.correlativo}</strong>
                  </span>
                </div>
              </div>

              {/* Ficha Resumen Oficial */}
              <div
                style={{
                  border: '1px solid var(--border)',
                  borderRadius: '10px',
                  padding: '18px',
                  background: 'var(--surface-2)',
                  fontSize: '12.5px',
                  lineHeight: '1.6',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--border)', paddingBottom: '10px', marginBottom: '12px' }}>
                  <div>
                    <span style={{ color: 'var(--text-muted)' }}>Fecha y Hora de Emisión:</span>
                    <b style={{ marginLeft: '6px' }}>{submittedData.fecha} • {submittedData.hora}</b>
                  </div>
                  <div>
                    <span style={{ color: 'var(--text-muted)' }}>Tipo:</span>
                    <span
                      className={`badge ${submittedData.tipoDisconformidad === 'Reclamo' ? 'err' : 'warn'}`}
                      style={{ marginLeft: '6px' }}
                    >
                      {submittedData.tipoDisconformidad.toUpperCase()}
                    </span>
                  </div>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '10px', marginBottom: '12px' }}>
                  <div>
                    <span style={{ color: 'var(--text-muted)', display: 'block' }}>
                      {submittedData.tipoPersona === 'natural' ? 'Odontólogo / Consultorio:' : 'Clínica / Empresa:'}
                    </span>
                    <b>{submittedData.nombreRazonSocial}</b>
                  </div>
                  <div>
                    <span style={{ color: 'var(--text-muted)', display: 'block' }}>
                      Documento ({submittedData.documentoTipo}):
                    </span>
                    <b style={{ fontFamily: 'var(--font-mono)' }}>{submittedData.documentoNumero}</b>
                    {submittedData.copOdontologo && (
                      <span style={{ marginLeft: '8px', color: 'var(--text-muted)', fontSize: '11.5px' }}>
                        • COP: {submittedData.copOdontologo}
                      </span>
                    )}
                  </div>
                  <div>
                    <span style={{ color: 'var(--text-muted)', display: 'block' }}>Sede / Consultorio (Tenant):</span>
                    <b>{submittedData.tenantNombre || submittedData.tenantId || 'Consultorio Principal'}</b>
                  </div>
                  <div>
                    <span style={{ color: 'var(--text-muted)', display: 'block' }}>Usuario Emisor:</span>
                    <b>{submittedData.usuarioEmisor || 'Titular'}</b>
                  </div>
                  <div>
                    <span style={{ color: 'var(--text-muted)', display: 'block' }}>Correo de Notificación:</span>
                    <b>{submittedData.email}</b>
                  </div>
                  <div>
                    <span style={{ color: 'var(--text-muted)', display: 'block' }}>Teléfono de Contacto:</span>
                    <b>{submittedData.telefono}</b>
                  </div>
                </div>

                <div style={{ borderTop: '1px solid var(--border)', paddingTop: '10px', marginBottom: '10px' }}>
                  <span style={{ color: 'var(--text-muted)', display: 'block', fontWeight: 600 }}>Detalle de la Disconformidad:</span>
                  <p style={{ margin: '4px 0 0 0', color: 'var(--text)', whiteSpace: 'pre-wrap' }}>
                    {submittedData.detalle}
                  </p>
                </div>

                <div style={{ borderTop: '1px solid var(--border)', paddingTop: '10px' }}>
                  <span style={{ color: 'var(--text-muted)', display: 'block', fontWeight: 600 }}>Pedido Concreto del Reclamante:</span>
                  <p style={{ margin: '4px 0 0 0', color: 'var(--text)', whiteSpace: 'pre-wrap' }}>
                    {submittedData.pedidoConcreto}
                  </p>
                </div>
              </div>

              {/* Advertencia Legal Obligatoria de 15 Días Hábiles */}
              <div
                style={{
                  padding: '12px 16px',
                  borderRadius: '8px',
                  background: 'rgba(37, 99, 235, 0.06)',
                  border: '1px solid rgba(37, 99, 235, 0.2)',
                  fontSize: '12px',
                  color: 'var(--text)',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                  <Icon name="shield" size="sm" style={{ color: 'var(--primary)' }} />
                  <b style={{ color: 'var(--primary)' }}>Garantía Legal de Plazo de Respuesta (Ley N° 29571)</b>
                </div>
                <span>
                  Conforme al <b>Decreto Supremo N° 011-2011-PCM</b>, el proveedor responderá a esta reclamación
                  en un plazo perentorio no mayor a <b>quince (15) días hábiles improrrogables</b> al correo electrónico
                  indicado.
                </span>
              </div>
            </div>
          ) : (
            /* Formulario de Registro Oficial (Clínicas y Odontólogos Independientes) */
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div
                style={{
                  padding: '10px 14px',
                  borderRadius: '8px',
                  background: 'var(--surface-2)',
                  border: '1px solid var(--border)',
                  fontSize: '12px',
                  color: 'var(--text-muted)',
                }}
              >
                Conforme al Código de Protección y Defensa del Consumidor (<b>Ley Nº 29571</b> y <b>D.S. N° 011-2011-PCM</b>),
                este canal está a disposición de las clínicas dentales (tenants) y profesionales odontólogos contratantes
                para asentar disconformidades formales sobre el servicio de software SaaS Dental FJL.
              </div>

              {/* Banner de Detección Automática de Sede/Consultorio y Usuario */}
              <div
                style={{
                  padding: '12px 16px',
                  borderRadius: '10px',
                  background: 'linear-gradient(135deg, rgba(37, 99, 235, 0.08) 0%, rgba(56, 189, 248, 0.05) 100%)',
                  border: '1px solid rgba(37, 99, 235, 0.25)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  flexWrap: 'wrap',
                  gap: '12px',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <div
                    style={{
                      width: '38px',
                      height: '38px',
                      borderRadius: '10px',
                      background: 'var(--primary-soft)',
                      color: 'var(--primary)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                    }}
                  >
                    <Icon name="building" size="sm" />
                  </div>
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                      <b style={{ fontSize: '13.5px', color: 'var(--text)' }}>
                        {tipoPersona === 'natural'
                          ? currentUser?.nombre || targetTenant.nombre
                          : targetTenant.razonSocial || targetTenant.nombre}
                      </b>
                      {documentoNumero && (
                        <span
                          className="badge"
                          style={{
                            fontFamily: 'var(--font-mono)',
                            fontSize: '11px',
                            background: 'var(--surface)',
                            color: 'var(--primary)',
                            border: '1px solid var(--border)',
                          }}
                        >
                          {documentoTipo} {documentoNumero}
                        </span>
                      )}
                      {currentUser?.cop && (
                        <span
                          className="badge"
                          style={{
                            fontFamily: 'var(--font-mono)',
                            fontSize: '10.5px',
                            background: 'var(--surface)',
                            color: 'var(--text-soft)',
                            border: '1px solid var(--border)',
                          }}
                        >
                          COP {currentUser.cop}
                        </span>
                      )}
                      <span className="badge ok" style={{ fontSize: '10px' }}>
                        Sede: {targetTenant.id}
                      </span>
                    </div>
                    <span style={{ fontSize: '12px', color: 'var(--text-muted)', display: 'block', marginTop: '2px' }}>
                      Usuario emisor autenticado:{' '}
                      <strong style={{ color: 'var(--text)' }}>{currentUser?.nombre || 'Administrador General'}</strong> •{' '}
                      {currentUser?.correo || targetTenant.correo} ({currentUser?.rol || 'Super Administrador'})
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  className="btn btn-sm"
                  style={{ fontSize: '11.5px', padding: '5px 12px' }}
                  onClick={() => {
                    const perfil: 'juridica' | 'natural' =
                      currentUser?.rol === 'Odontólogo Especialista' || activeTenant.modalidad === 'independiente'
                        ? 'natural'
                        : 'juridica';
                    applyTenantOrOdontologo(activeTenant, perfil);
                    onShowToast?.('Datos autocompletados desde tu sede activa', 'ok');
                  }}
                  title="Restablecer datos desde tu sede activa"
                >
                  <Icon name="check" size="xs" />
                  <span>Autocompletar Sede</span>
                </button>
              </div>

              {/* 1. Datos de la Clínica u Odontólogo Contratante */}
              <div>
                <span
                  style={{
                    fontSize: '12px',
                    fontWeight: 700,
                    textTransform: 'uppercase',
                    letterSpacing: '0.5px',
                    color: 'var(--primary)',
                    display: 'block',
                    marginBottom: '10px',
                  }}
                >
                  {tipoPersona === 'natural'
                    ? '1. IDENTIFICACIÓN DEL ODONTÓLOGO TITULAR (CONTRATANTE)'
                    : '1. IDENTIFICACIÓN DE LA CLÍNICA CONTRATANTE (TENANT)'}
                </span>

                <div className="form-grid">
                  <div className="field">
                    <label>Tipo de Contratante *</label>
                    <select
                      className="select"
                      value={tipoPersona}
                      onChange={(e) => {
                        const val = e.target.value as 'juridica' | 'natural';
                        applyTenantOrOdontologo(targetTenant, val);
                      }}
                      required
                    >
                      <option value="juridica">Persona Jurídica (Clínica Dental / Empresa S.A.C. / E.I.R.L.)</option>
                      <option value="natural">Persona Natural con Negocio (Odontólogo Titular / Independiente)</option>
                    </select>
                  </div>

                  <div className="field">
                    <label>
                      {tipoPersona === 'natural'
                        ? 'Nombres y Apellidos / Odontólogo Titular *'
                        : 'Razón Social / Clínica Contratante *'}
                    </label>
                    <input
                      className="input"
                      value={nombreRazonSocial}
                      onChange={(e) => setNombreRazonSocial(e.target.value)}
                      placeholder={
                        tipoPersona === 'natural'
                          ? 'Ej: Dr. Fernando Silva Castro'
                          : 'Ej: Clínica Dental OdontoSalud S.A.C.'
                      }
                      required
                    />
                  </div>

                  <div className="field">
                    <label>Tipo &amp; Nº de Documento *</label>
                    <div style={{ display: 'grid', gridTemplateColumns: '92px 1fr', gap: '8px' }}>
                      <select
                        className="select"
                        value={documentoTipo}
                        onChange={(e) => setDocumentoTipo(e.target.value as 'DNI' | 'CE' | 'RUC')}
                        required
                      >
                        <option value="RUC">RUC</option>
                        <option value="DNI">DNI</option>
                        <option value="CE">C.E.</option>
                      </select>
                      <input
                        className="input"
                        value={documentoNumero}
                        onChange={(e) => setDocumentoNumero(e.target.value)}
                        placeholder={
                          documentoTipo === 'RUC'
                            ? '20601234567'
                            : documentoTipo === 'DNI'
                              ? '45892104'
                              : '001234567'
                        }
                        maxLength={documentoTipo === 'DNI' ? 8 : documentoTipo === 'RUC' ? 11 : 15}
                        required
                      />
                    </div>
                  </div>

                  <div className="field">
                    <label>Teléfono / Celular de Contacto *</label>
                    <input
                      className="input"
                      value={telefono}
                      onChange={(e) => setTelefono(e.target.value)}
                      placeholder="Ej: 987 654 321"
                      required
                    />
                  </div>

                  <div className="field full">
                    <label>Correo Electrónico (Notificación Obligatoria) *</label>
                    <input
                      type="email"
                      className="input"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="administracion@tucapacitacion.pe"
                      required
                    />
                    <span style={{ fontSize: '11px', color: 'var(--text-muted)', marginTop: '2px', display: 'block' }}>
                      A esta dirección se enviará la copia de esta hoja y la respuesta formal dentro del plazo de 15 días hábiles.
                    </span>
                  </div>

                  <div className="field full">
                    <label>
                      {tipoPersona === 'natural'
                        ? 'Domicilio / Dirección del Consultorio *'
                        : 'Domicilio / Dirección de la Clínica *'}
                    </label>
                    <input
                      className="input"
                      value={direccion}
                      onChange={(e) => setDireccion(e.target.value)}
                      placeholder="Ej: Av. Benavides 1234, Of. 402, Miraflores, Lima"
                      required
                    />
                  </div>
                </div>
              </div>

              {/* 2. Identificación del Bien y Disconformidad */}
              <div style={{ borderTop: '1px solid var(--border)', paddingTop: '14px' }}>
                <span
                  style={{
                    fontSize: '12px',
                    fontWeight: 700,
                    textTransform: 'uppercase',
                    letterSpacing: '0.5px',
                    color: 'var(--primary)',
                    display: 'block',
                    marginBottom: '10px',
                  }}
                >
                  2. DETALLE DE LA RECLAMACIÓN
                </span>

                <div className="form-grid">
                  <div className="field">
                    <label>Tipo de Requerimiento *</label>
                    <select
                      className="select"
                      value={tipoDisconformidad}
                      onChange={(e) => setTipoDisconformidad(e.target.value as 'Reclamo' | 'Queja')}
                      required
                    >
                      <option value="Reclamo">RECLAMO — Disconformidad con el software, suscripción o servicio</option>
                      <option value="Queja">QUEJA — Disconformidad o malestar en la atención recibida</option>
                    </select>
                  </div>

                  <div className="field">
                    <label>Monto Reclamado (S/) (Opcional)</label>
                    <input
                      type="number"
                      step="0.01"
                      min="0"
                      className="input"
                      value={montoReclamado}
                      onChange={(e) => setMontoReclamado(e.target.value)}
                      placeholder="0.00"
                    />
                  </div>

                  <div className="field full">
                    <label>Detalle de los Hechos que Motivan la Reclamación *</label>
                    <textarea
                      className="input"
                      rows={3}
                      value={detalle}
                      onChange={(e) => setDetalle(e.target.value)}
                      placeholder="Describa claramente la disconformidad, fechas, montos o módulos afectados..."
                      required
                      style={{ resize: 'vertical' }}
                    />
                  </div>

                  <div className="field full">
                    <label>Pedido Concreto del Reclamante *</label>
                    <textarea
                      className="input"
                      rows={2}
                      value={pedidoConcreto}
                      onChange={(e) => setPedidoConcreto(e.target.value)}
                      placeholder="Indique con precisión qué solución solicita (ej. corrección técnica, ajuste de suscripción, soporte)..."
                      required
                      style={{ resize: 'vertical' }}
                    />
                  </div>

                  <div className="field full">
                    <label style={{ display: 'flex', alignItems: 'flex-start', gap: '8px', cursor: 'pointer' }}>
                      <input
                        type="checkbox"
                        checked={aceptoVeracidad}
                        onChange={(e) => setAceptoVeracidad(e.target.checked)}
                        style={{ marginTop: '2px' }}
                        required
                      />
                      <span style={{ fontSize: '11.5px', color: 'var(--text-soft)', lineHeight: 1.4 }}>
                        Declaro ser el odontólogo titular o representante autorizado de la clínica/consultorio contratante
                        y doy fe de la veracidad de los datos proporcionados, autorizando su tratamiento para la resolución
                        del presente reclamo conforme a la Ley N° 29733.
                      </span>
                    </label>
                  </div>
                </div>
              </div>

              {/* Botón enviar */}
              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px', marginTop: '10px' }}>
                <button type="button" className="btn" onClick={handleResetAndClose}>
                  Cancelar
                </button>
                <button type="submit" className="btn btn-primary">
                  <Icon name="check" size="sm" />
                  <span>Enviar Hoja de Reclamación</span>
                </button>
              </div>
            </form>
          )}
        </div>

        {/* Footer del Modal */}
        {submittedData && (
          <div className="modal-foot" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontSize: '11.5px', color: 'var(--text-muted)' }}>
              Guarde o imprima esta constancia para el seguimiento de su caso.
            </span>
            <div style={{ display: 'flex', gap: '8px' }}>
              <button type="button" className="btn btn-secondary btn-sm" onClick={handlePrint}>
                <Icon name="download" size="sm" />
                <span>Imprimir / Exportar</span>
              </button>
              <button type="button" className="btn btn-primary btn-sm" onClick={handleResetAndClose}>
                <span>Finalizar y Salir</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

