import React, { useState, useEffect } from 'react';
import { Icon } from '../../shared/components/Icon';
import { LibroReclamacionesModal, ReclamacionData } from '../../shared/components/modals/LibroReclamacionesModal';
import { AuthUser } from '../../shared/types/dental.types';
import './LibroReclamacionesModule.css';

interface LibroReclamacionesModuleProps {
  currentUser?: AuthUser | null;
  onShowToast?: (msg: string, type?: 'ok' | 'warn' | 'err') => void;
}

const INITIAL_RECLAMACIONES: ReclamacionData[] = [
  {
    id: 'LR-101',
    correlativo: 'REC-2026-00104',
    fecha: '02/11/2026',
    hora: '10:30',
    tenantId: 'TENANT-001',
    tenantNombre: 'Dental FC — Sede Matriz Surco',
    usuarioEmisor: 'Dr. Fernando Silva Castro (Director Médico de Sede)',
    copOdontologo: 'COP 28491',
    tipoPersona: 'juridica',
    nombreRazonSocial: 'DENTAL FJL S.A.C.',
    documentoTipo: 'RUC',
    documentoNumero: '20601234567',
    telefono: '01 445 8890',
    email: 'surco@dentalfc.pe',
    direccion: 'Av. Primavera 1050, Santiago de Surco, Lima',
    tipoBien: 'servicio',
    montoReclamado: 'S/. 450.00',
    tipoDisconformidad: 'Reclamo',
    detalle: 'Desfase intermitente en la sincronización del odontograma digital durante la atención del turno matutino el día 01/11/2026.',
    pedidoConcreto: 'Ajuste en la latencia del servidor y reporte técnico de estabilidad del servicio contratado.',
    estado: 'En Proceso',
  },
  {
    id: 'LR-102',
    correlativo: 'REC-2026-00103',
    fecha: '28/10/2026',
    hora: '15:15',
    tenantId: 'TENANT-002',
    tenantNombre: 'Consultorio Dra. Fiorella Benavides',
    usuarioEmisor: 'Dra. Fiorella Benavides Castro (Odontóloga Titular)',
    copOdontologo: 'COP 34120',
    tipoPersona: 'natural',
    nombreRazonSocial: 'Dra. Fiorella Benavides Castro',
    documentoTipo: 'DNI',
    documentoNumero: '45892104',
    telefono: '992114588',
    email: 'fbenavides@odontologia.pe',
    direccion: 'Calle Los Pinos 184, Miraflores, Lima',
    tipoBien: 'servicio',
    tipoDisconformidad: 'Queja',
    detalle: 'Demora prolongada en la atención de la mesa de soporte técnico sobre duda de migración de historias clínicas.',
    pedidoConcreto: 'Mayor rapidez en la asignación de tickets de ayuda y capacitación adicional de uso.',
    estado: 'Atendido',
  },
  {
    id: 'LR-103',
    correlativo: 'REC-2026-00102',
    fecha: '20/10/2026',
    hora: '11:00',
    tenantId: 'TENANT-003',
    tenantNombre: 'Dental FC — Sede San Isidro',
    usuarioEmisor: 'Dra. Vanessa Paredes (Directora de Sede)',
    copOdontologo: 'COP 29874',
    tipoPersona: 'juridica',
    nombreRazonSocial: 'ODONTO SAN ISIDRO S.A.C.',
    documentoTipo: 'RUC',
    documentoNumero: '20601234569',
    telefono: '01 421 9900',
    email: 'sanisidro@dentalfc.pe',
    direccion: 'Av. Conquistadores 450, San Isidro, Lima',
    tipoBien: 'servicio',
    montoReclamado: 'S/. 1,200.00',
    tipoDisconformidad: 'Reclamo',
    detalle: 'Consulta respecto al cobro de suscripción del módulo adicional de diagnóstico por imágenes en la renovación de octubre.',
    pedidoConcreto: 'Revisión y ajuste del monto cobrado en la suscripción mensual del plan contratado.',
    estado: 'Atendido',
  },
  {
    id: 'LR-104',
    correlativo: 'REC-2026-00101',
    fecha: '05/11/2026',
    hora: '09:20',
    tenantId: 'TENANT-004',
    tenantNombre: 'Consultorio Dr. Sebastián Cano',
    usuarioEmisor: 'Dr. Sebastián Cano (Odontólogo Especialista)',
    copOdontologo: 'COP 31905',
    tipoPersona: 'natural',
    nombreRazonSocial: 'Dr. Sebastián Cano Mendoza',
    documentoTipo: 'DNI',
    documentoNumero: '42189654',
    telefono: '955334556',
    email: 'scano@dentalfc.pe',
    direccion: 'Av. Antúnez de Mayolo 1240, Los Olivos, Lima',
    tipoBien: 'servicio',
    tipoDisconformidad: 'Reclamo',
    detalle: 'Solicitud de activación anticipada de recordatorios por WhatsApp y portal de pacientes en el plan individual.',
    pedidoConcreto: 'Habilitación inmediata del módulo de recordatorios dentro de la cuenta del consultorio.',
    estado: 'Registrado',
  },
];

const parseStoredDocumentoTipo = (doc?: string): 'DNI' | 'CE' | 'RUC' =>
  doc === 'DNI' || doc === 'CE' || doc === 'RUC' ? doc : 'DNI';

export const LibroReclamacionesModule = ({
  currentUser,
  onShowToast,
}: LibroReclamacionesModuleProps): React.JSX.Element => {
  const [reclamaciones, setReclamaciones] = useState<ReclamacionData[]>(() => {
    try {
      const saved = localStorage.getItem('dentalfc_libro_reclamaciones');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          const hasLegacyStaleDemo = parsed.some(
            (item: ReclamacionData) =>
              item.id === 'LR-103' && item.pedidoConcreto?.includes('factura B2B')
          );
          const demoIds = new Set(['LR-101', 'LR-102', 'LR-103', 'LR-104']);
          const baseList = hasLegacyStaleDemo
            ? [
              ...parsed.filter((item: ReclamacionData) => !demoIds.has(item.id)),
              ...INITIAL_RECLAMACIONES,
            ]
            : parsed;

          return baseList.map((item: ReclamacionData & { tipoPersona?: string; documentoTipo?: string }) => ({
            ...item,
            tipoPersona: item.tipoPersona === 'natural' ? ('natural' as const) : ('juridica' as const),
            documentoTipo: parseStoredDocumentoTipo(item.documentoTipo),
          }));
        }
      }
    } catch {
      // Ignorar fallback
    }
    return INITIAL_RECLAMACIONES;
  });

  const [searchTerm, setSearchTerm] = useState('');
  const [filterTipo, setFilterTipo] = useState<string>('todos');
  const [filterEstado, setFilterEstado] = useState<string>('todos');

  // Modales
  const [isNewModalOpen, setIsNewModalOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState<ReclamacionData | null>(null);
  const [respuestaTexto, setRespuestaTexto] = useState('');
  const [nuevoEstado, setNuevoEstado] = useState<'Registrado' | 'En Proceso' | 'Atendido'>('En Proceso');

  // Guardar en localStorage cuando cambie
  useEffect(() => {
    try {
      localStorage.setItem('dentalfc_libro_reclamaciones', JSON.stringify(reclamaciones));
    } catch {
      // Ignorar fallback
    }
  }, [reclamaciones]);

  // Manejar cambio de estado y respuesta
  const handleGuardarRespuesta = () => {
    if (!selectedItem) return;

    setReclamaciones((prev) =>
      prev.map((rec) => (rec.id === selectedItem.id ? { ...rec, estado: nuevoEstado } : rec))
    );

    onShowToast?.(`Hoja ${selectedItem.correlativo} actualizada a estado: ${nuevoEstado}`, 'ok');
    setSelectedItem(null);
    setRespuestaTexto('');
  };

  const handleOpenDetail = (item: ReclamacionData) => {
    setSelectedItem(item);
    setNuevoEstado(item.estado);
    setRespuestaTexto('');
  };

  // Filtrado
  const filteredList = reclamaciones.filter((item) => {
    const q = searchTerm.toLowerCase().trim();
    const matchSearch =
      !q ||
      item.correlativo.toLowerCase().includes(q) ||
      item.nombreRazonSocial.toLowerCase().includes(q) ||
      item.documentoNumero.includes(q) ||
      (item.copOdontologo || '').toLowerCase().includes(q) ||
      item.email.toLowerCase().includes(q) ||
      (item.tenantId || '').toLowerCase().includes(q) ||
      (item.tenantNombre || '').toLowerCase().includes(q) ||
      (item.usuarioEmisor || '').toLowerCase().includes(q);

    const matchTipo = filterTipo === 'todos' || item.tipoDisconformidad === filterTipo;
    const matchEstado = filterEstado === 'todos' || item.estado === filterEstado;

    return matchSearch && matchTipo && matchEstado;
  });

  // Métricas
  const totalCount = reclamaciones.length;
  const registradosCount = reclamaciones.filter((r) => r.estado === 'Registrado').length;
  const enProcesoCount = reclamaciones.filter((r) => r.estado === 'En Proceso').length;
  const atendidosCount = reclamaciones.filter((r) => r.estado === 'Atendido').length;

  return (
    <div className="libro-module">
      {/* HERO PRINCIPAL */}
      <div className="libro-hero card">
        <div className="libro-hero-content">
          <div className="libro-badge">
            <Icon name="book" size="sm" />
            <span>INDECOPI • D.S. N° 011-2011-PCM / Ley N° 29571</span>
          </div>

          <h1 className="libro-hero-title">
            Libro de Reclamaciones <span>Virtual</span>
          </h1>

          <p className="libro-hero-sub">
            Bandeja administrativa para la recepción, auditoría y resolución de quejas y reclamos
            asentados por odontólogos independientes y clínicas dentales contratantes del software SaaS. Plazo legal máximo: 15 días hábiles.
          </p>
        </div>

        <div className="libro-hero-actions">
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => setIsNewModalOpen(true)}
          >
            <Icon name="plus" size="sm" />
            <span>Asentar Reclamación Formal</span>
          </button>
        </div>
      </div>

      {/* TARJETAS DE KPIS Y PLAZOS LEGALES */}
      <div className="libro-kpis-grid">
        <div className="kpi-card">
          <div className="kpi-icon primary">
            <Icon name="book" size="md" />
          </div>
          <div className="kpi-info">
            <span className="kpi-label">Total de Hojas Registradas</span>
            <b className="kpi-value">{totalCount}</b>
          </div>
        </div>

        <div className="kpi-card">
          <div className="kpi-icon danger">
            <Icon name="alert" size="md" />
          </div>
          <div className="kpi-info">
            <span className="kpi-label">Pendientes de Atención</span>
            <b className="kpi-value danger">{registradosCount}</b>
          </div>
        </div>

        <div className="kpi-card">
          <div className="kpi-icon warn">
            <Icon name="clock" size="md" />
          </div>
          <div className="kpi-info">
            <span className="kpi-label">En Investigación / Proceso</span>
            <b className="kpi-value warn">{enProcesoCount}</b>
          </div>
        </div>

        <div className="kpi-card">
          <div className="kpi-icon ok">
            <Icon name="check" size="md" />
          </div>
          <div className="kpi-info">
            <span className="kpi-label">Resueltos y Atendidos</span>
            <b className="kpi-value ok">{atendidosCount}</b>
          </div>
        </div>
      </div>

      {/* FILTROS Y BÚSQUEDA */}
      <div className="card libro-filters-bar">
        <div className="libro-search-box">
          <Icon name="search" size="sm" />
          <input
            type="text"
            className="input"
            placeholder="Buscar por correlativo, clínica/odontólogo, DNI/RUC, COP o correo..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <div className="libro-filter-group">
          <select
            className="select"
            value={filterTipo}
            onChange={(e) => setFilterTipo(e.target.value)}
          >
            <option value="todos">Todos los Tipos</option>
            <option value="Reclamo">Solo Reclamos (Servicio)</option>
            <option value="Queja">Solo Quejas (Atención)</option>
          </select>

          <select
            className="select"
            value={filterEstado}
            onChange={(e) => setFilterEstado(e.target.value)}
          >
            <option value="todos">Todos los Estados</option>
            <option value="Registrado">Registrado (Nuevo)</option>
            <option value="En Proceso">En Proceso</option>
            <option value="Atendido">Atendido / Resuelto</option>
          </select>
        </div>
      </div>

      {/* TABLA PRINCIPAL DE HOJAS DE RECLAMACIÓN */}
      <div className="card libro-table-wrap">
        <table className="table">
          <thead>
            <tr>
              <th>Correlativo</th>
              <th>Fecha y Hora</th>
              <th>Clínica / Odontólogo</th>
              <th>Tipo</th>
              <th>Monto</th>
              <th>Estado Legal</th>
              <th style={{ textAlign: 'right' }}>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {filteredList.length === 0 ? (
              <tr>
                <td colSpan={7} className="empty-table-cell">
                  <div className="empty-state-box">
                    <Icon name="book" size="lg" />
                    <p>No se encontraron hojas de reclamación con los filtros aplicados.</p>
                  </div>
                </td>
              </tr>
            ) : (
              filteredList.map((item) => (
                <tr key={item.id} className="libro-table-row">
                  <td>
                    <span className="correlativo-tag">
                      <Icon name="file" size="xs" />
                      <span>{item.correlativo}</span>
                    </span>
                  </td>
                  <td>
                    <span className="fecha-txt">{item.fecha}</span>
                    <span className="hora-txt">{item.hora}</span>
                  </td>
                  <td>
                    <div className="cliente-cell">
                      <div style={{ display: 'flex', alignItems: 'center', gap: '6px', flexWrap: 'wrap' }}>
                        <b>{item.nombreRazonSocial}</b>
                        <span
                          className="badge"
                          style={{
                            fontSize: '9.5px',
                            padding: '1px 5px',
                            background:
                              item.tipoPersona === 'natural'
                                ? 'rgba(16, 185, 129, 0.12)'
                                : 'rgba(59, 130, 246, 0.12)',
                            color: item.tipoPersona === 'natural' ? '#10b981' : '#3b82f6',
                            border: '1px solid rgba(148, 163, 184, 0.25)',
                          }}
                        >
                          {item.tipoPersona === 'natural' ? 'Odontólogo' : 'Clínica'}
                        </span>
                        {item.tenantId && (
                          <span
                            className="badge"
                            style={{
                              fontSize: '9.5px',
                              padding: '1px 5px',
                              background: 'var(--surface-2)',
                              border: '1px solid var(--border)',
                              fontFamily: 'var(--font-mono)',
                            }}
                          >
                            {item.tenantId}
                          </span>
                        )}
                      </div>
                      <span className="cliente-meta">
                        {item.documentoTipo}: {item.documentoNumero}
                        {item.copOdontologo && ` • COP: ${item.copOdontologo}`}
                        {` • ${item.email}`}
                        {item.usuarioEmisor && ` • Por: ${item.usuarioEmisor}`}
                      </span>
                    </div>
                  </td>
                  <td>
                    <span className={`disconformidad-badge ${item.tipoDisconformidad.toLowerCase()}`}>
                      {item.tipoDisconformidad === 'Reclamo' ? 'Reclamo' : 'Queja'}
                    </span>
                  </td>
                  <td>
                    <span className="monto-txt">{item.montoReclamado || 'N/A'}</span>
                  </td>
                  <td>
                    <span
                      className={`estado-badge ${item.estado === 'Atendido'
                        ? 'ok'
                        : item.estado === 'En Proceso'
                          ? 'warn'
                          : 'danger'
                        }`}
                    >
                      {item.estado === 'Atendido' && <Icon name="check" size="xs" />}
                      {item.estado === 'En Proceso' && <Icon name="clock" size="xs" />}
                      {item.estado === 'Registrado' && <Icon name="alert" size="xs" />}
                      <span>{item.estado}</span>
                    </span>
                  </td>
                  <td style={{ textAlign: 'right' }}>
                    <div className="table-actions-cell">
                      <button
                        type="button"
                        className="btn btn-sm btn-ghost"
                        onClick={() => handleOpenDetail(item)}
                        title="Ver detalle y responder"
                      >
                        <Icon name="eye" size="sm" />
                        <span>Gestionar</span>
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* MODAL DE DETALLE Y RESOLUCIÓN ADMINISTRATIVA */}
      {selectedItem && (
        <div className="modal-overlay" onClick={() => setSelectedItem(null)}>
          <div className="modal modal-lg" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <div className="modal-title-box">
                <Icon name="book" size="md" />
                <div>
                  <h3 className="modal-title">Hoja de Reclamación: {selectedItem.correlativo}</h3>
                  <span className="modal-sub">
                    Registrado el {selectedItem.fecha} a las {selectedItem.hora} • Marco INDECOPI
                  </span>
                </div>
              </div>
              <button
                type="button"
                className="modal-close-btn"
                onClick={() => setSelectedItem(null)}
              >
                <Icon name="x" size="sm" />
              </button>
            </div>

            <div className="modal-body libro-detail-body">
              {/* Sección Datos de la Clínica u Odontólogo Reclamante */}
              <div className="detail-section">
                <h4 className="detail-sec-title">
                  <Icon name="building" size="sm" />
                  <span>1. Datos de la Clínica u Odontólogo Reclamante</span>
                </h4>
                <div className="detail-grid">
                  <div>
                    <label>Modalidad:</label>
                    <p>
                      {selectedItem.tipoPersona === 'natural'
                        ? 'Odontólogo Independiente'
                        : 'Clínica / Empresa'}
                    </p>
                  </div>
                  <div>
                    <label>Nombre / Razón Social:</label>
                    <p>{selectedItem.nombreRazonSocial}</p>
                  </div>
                  <div>
                    <label>Documento ({selectedItem.documentoTipo}):</label>
                    <p>{selectedItem.documentoNumero}</p>
                  </div>
                  {(selectedItem.copOdontologo || selectedItem.tipoPersona === 'natural') && (
                    <div>
                      <label>N° Colegiatura (COP):</label>
                      <p>{selectedItem.copOdontologo || 'No especificado'}</p>
                    </div>
                  )}
                  <div>
                    <label>Sede / Tenant:</label>
                    <p>{selectedItem.tenantNombre || selectedItem.tenantId || 'No especificado'}</p>
                  </div>
                  <div>
                    <label>Usuario Emisor:</label>
                    <p>{selectedItem.usuarioEmisor || 'Titular / Administrador de Sede'}</p>
                  </div>
                  <div>
                    <label>Teléfono de Contacto:</label>
                    <p>{selectedItem.telefono || 'No registrado'}</p>
                  </div>
                  <div>
                    <label>Correo de Notificación:</label>
                    <p>{selectedItem.email}</p>
                  </div>
                  <div style={{ gridColumn: 'span 2' }}>
                    <label>Dirección del Consultorio / Clínica:</label>
                    <p>{selectedItem.direccion || 'No registrado'}</p>
                  </div>
                </div>
              </div>

              {/* Sección Bien Contratado & Disconformidad */}
              <div className="detail-section">
                <h4 className="detail-sec-title">
                  <Icon name="file" size="sm" />
                  <span>2. Detalle de la Disconformidad ({selectedItem.tipoDisconformidad})</span>
                </h4>
                <div className="detail-block">
                  <label>Descripción de los Hechos Reclamados:</label>
                  <div className="text-quote-box">{selectedItem.detalle}</div>
                </div>

                <div className="detail-block" style={{ marginTop: '12px' }}>
                  <label>Pedido Concreto del Reclamante:</label>
                  <div className="text-quote-box highlight">{selectedItem.pedidoConcreto}</div>
                </div>
              </div>

              {/* Sección Resolución Administrativa */}
              <div className="detail-section response-section">
                <h4 className="detail-sec-title">
                  <Icon name="shield" size="sm" />
                  <span>3. Respuesta Formal y Estado de Resolución</span>
                </h4>

                <div className="response-form-grid">
                  <div className="field-row">
                    <label>Cambiar Estado Legal:</label>
                    <select
                      className="select"
                      value={nuevoEstado}
                      onChange={(e) =>
                        setNuevoEstado(e.target.value as 'Registrado' | 'En Proceso' | 'Atendido')
                      }
                    >
                      <option value="Registrado">Registrado (Pendiente de revisión)</option>
                      <option value="En Proceso">En Proceso (En investigación técnica)</option>
                      <option value="Atendido">Atendido (Resuelto y respondido formalmente)</option>
                    </select>
                  </div>

                  <div className="field-row">
                    <label>Respuesta Formal al Reclamante (Se remite al correo):</label>
                    <textarea
                      className="textarea"
                      rows={4}
                      placeholder="Redacta la respuesta técnica, administrativa o comercial que se enviará al reclamante conforme a la Ley N° 29571..."
                      value={respuestaTexto}
                      onChange={(e) => setRespuestaTexto(e.target.value)}
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="modal-footer">
              <button
                type="button"
                className="btn btn-ghost"
                onClick={() => setSelectedItem(null)}
              >
                Cerrar
              </button>

              <button
                type="button"
                className="btn btn-primary"
                onClick={handleGuardarRespuesta}
              >
                <Icon name="check" size="sm" />
                <span>Guardar Estado y Notificar</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL PARA REGISTRAR NUEVA HOJA */}
      <LibroReclamacionesModal
        isOpen={isNewModalOpen}
        onClose={() => setIsNewModalOpen(false)}
        onShowToast={onShowToast}
        currentUser={currentUser}
        onCreated={(newRecord) =>
          setReclamaciones((prev) =>
            prev.some((r) => r.id === newRecord.id) ? prev : [newRecord, ...prev]
          )
        }
      />
    </div>
  );
};
