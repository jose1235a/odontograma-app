import React, { useState } from 'react';
import { Icon } from '../Icon';
import { Doctor, Paciente, ReporteItem } from '../../types/dental.types';
import '../../../modules/caja/CajaModule.css';

interface NewCobroModalProps {
  isOpen: boolean;
  onClose: () => void;
  pacientes: Paciente[];
  doctors: Doctor[];
  onSubmit: (cobro: ReporteItem) => void;
}

const DEFAULT_PATIENT_TREATMENTS: Record<number, string[]> = {
  1: [
    'Endodoncia Molar 4.6 (Conductometría y Obturación)',
    'Curación con Resina Fotocurable 3M',
    'Profilaxis y Destartraje Ultrasónico',
  ],
  2: [
    'Diseño de Sonrisa - Carillas E-Max',
    'Blanqueamiento Láser en Consultorio',
  ],
  3: [
    'Ortodoncia Control Mensual (Arcos y Ligaduras)',
    'Limpieza y Flúor Barniz',
  ],
  4: [
    'Implante Dental Titanio Grado V',
    'Corona sobre Implante Porcelana',
  ],
};

export const NewCobroModal: React.FC<NewCobroModalProps> = ({
  isOpen,
  onClose,
  pacientes,
  doctors,
  onSubmit,
}) => {
  // Estado sincronizado 1:1 con el formulario de Caja y Pagos (CajaModule)
  const [selectedPacienteId, setSelectedPacienteId] = useState<number>(pacientes[0]?.id || 1);
  const [selectedTratamiento, setSelectedTratamiento] = useState<string>('');
  const [selectedDoctorId, setSelectedDoctorId] = useState<string>(doctors[0]?.id || 'D1');
  const [tipoComprobante, setTipoComprobante] = useState<'boleta' | 'factura' | 'recibo'>('boleta');
  const [rucCliente, setRucCliente] = useState('20601234567');
  const [razonSocial, setRazonSocial] = useState('GRUPO ASOCIADOS S.A.C.');
  const [montoAbono, setMontoAbono] = useState<string>('150.00');
  const [descuento, setDescuento] = useState<string>('');
  const [fechaPago, setFechaPago] = useState<string>(() => new Date().toISOString().split('T')[0]);
  const [metodoPago, setMetodoPago] = useState<'Yape' | 'Plin' | 'Efectivo' | 'Tarjeta' | 'Transferencia'>('Efectivo');
  const [referencia, setReferencia] = useState('');
  const [observaciones, setObservaciones] = useState('');

  if (!isOpen) return null;

  // Paciente y Especialista actual seleccionados
  const currentPaciente = pacientes.find((p) => p.id === selectedPacienteId) || pacientes[0];
  const currentDoctor = doctors.find((d) => d.id === selectedDoctorId) || doctors[0];

  // Tratamientos asignados al paciente
  const patientTreatments =
    DEFAULT_PATIENT_TREATMENTS[currentPaciente?.id || 1] || [
      'Tratamiento Odontológico Integral',
      'Curación con Resina Fotocurable 3M',
      'Profilaxis y Limpieza Dental Ultrasónica',
    ];

  // Cálculos dinámicos de montos y descuento
  const montoNum = parseFloat(montoAbono) || 0;
  const descNum = parseFloat(descuento) || 0;
  const totalNetoPagar = Math.max(0, montoNum - descNum);

  // Correlativo según tipo de comprobante
  const currentSerieCorrelativo =
    tipoComprobante === 'boleta'
      ? 'B001-0004530'
      : tipoComprobante === 'factura'
      ? 'F001-0001285'
      : 'REC-0008916';

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (montoNum <= 0) {
      alert('Por favor ingrese un monto válido para el cobro.');
      return;
    }

    if (descNum >= montoNum && descNum > 0) {
      alert('El descuento no puede ser igual o mayor al monto total.');
      return;
    }

    if (tipoComprobante === 'factura') {
      if (!rucCliente.trim() || rucCliente.trim().length !== 11) {
        alert('Para Factura Electrónica SUNAT se requiere un RUC válido de 11 dígitos.');
        return;
      }
      if (!razonSocial.trim()) {
        alert('Ingrese la Razón Social de la empresa para la Factura.');
        return;
      }
    }

    if (metodoPago !== 'Efectivo' && !referencia.trim()) {
      alert(`Ingrese el N° de Operación o Código Voucher para pagos por ${metodoPago}.`);
      return;
    }

    const now = new Date();
    const hours = now.getHours().toString().padStart(2, '0');
    const mins = now.getMinutes().toString().padStart(2, '0');

    // Generar Hash SHA-256 de simulación SUNAT
    const randomHash =
      Array.from({ length: 28 }, () =>
        'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/'[
          Math.floor(Math.random() * 64)
        ]
      ).join('') + '=';

    const item: ReporteItem = {
      f: fechaPago || new Date().toISOString().split('T')[0],
      h: `${hours}:${mins}`,
      comp: tipoComprobante === 'boleta' ? 'Boleta' : tipoComprobante === 'factura' ? 'Factura' : 'Recibo',
      nro: currentSerieCorrelativo,
      pac: currentPaciente.nom,
      con: selectedTratamiento || 'Consulta y Evaluación Odontológica General',
      doc: currentDoctor ? currentDoctor.nombre : 'Dr. Diego Mendoza',
      met:
        metodoPago === 'Transferencia'
          ? 'Transferencia'
          : metodoPago === 'Efectivo'
          ? 'Efectivo'
          : metodoPago === 'Tarjeta'
          ? 'Tarjeta'
          : 'Yape / Plin',
      est: 'Pagado',
      m: totalNetoPagar,
      referencia_operacion: referencia.trim() || undefined,
      hash_cpe: randomHash,
      estado_sunat: 'Aceptado por SUNAT',
      ...(tipoComprobante === 'factura'
        ? {
            ruc_cliente: rucCliente.trim(),
            razon_social: razonSocial.trim(),
          }
        : {}),
    };

    onSubmit(item);
    onClose();
  };

  return (
    <div className="modal-overlay">
      <div className="modal" style={{ maxWidth: '560px', width: '95%' }}>
        <div className="modal-head">
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div
              style={{
                width: '36px',
                height: '36px',
                borderRadius: '8px',
                background: 'rgba(16, 185, 129, 0.12)',
                color: 'var(--ok)',
                display: 'grid',
                placeItems: 'center',
              }}
            >
              <Icon name="card" size="md" />
            </div>
            <div>
              <h3 style={{ margin: 0, fontSize: '16px', fontWeight: 700, color: 'var(--text)' }}>
                Registrar Nuevo Pago
              </h3>
              <p style={{ margin: 0, fontSize: '12px', color: 'var(--text-muted)' }}>
                Abono Clínico & Emisión Tributaria SUNAT
              </p>
            </div>
          </div>
          <button className="icon-btn" onClick={onClose} aria-label="Cerrar modal">
            <Icon name="x" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="caja-form-body" style={{ padding: '20px' }}>
          <div style={{ maxHeight: '70vh', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '14px', paddingRight: '4px' }}>
            {/* Seleccionar Paciente */}
            <div className="form-group">
              <label className="form-label" htmlFor="modal-pay-paciente-select">
                Seleccionar Paciente (Historial Clínico) *
              </label>
              <div className="select-wrap">
                <select
                  id="modal-pay-paciente-select"
                  className="select"
                  value={selectedPacienteId}
                  onChange={(e) => {
                    const id = Number(e.target.value);
                    setSelectedPacienteId(id);
                    setSelectedTratamiento('');
                  }}
                  required
                >
                  {pacientes.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.nom} — {p.tipo || 'DNI'} {p.doc}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Tratamiento / Concepto */}
            <div className="form-group">
              <label className="form-label" htmlFor="modal-pay-tratamiento-select">
                Tratamiento / Concepto Clínico *
              </label>
              <div className="select-wrap">
                <select
                  id="modal-pay-tratamiento-select"
                  className="select"
                  value={selectedTratamiento}
                  onChange={(e) => setSelectedTratamiento(e.target.value)}
                >
                  <option value="">Seleccionar tratamiento del paciente...</option>
                  {patientTreatments.map((t, idx) => (
                    <option key={idx} value={t}>
                      {t}
                    </option>
                  ))}
                  <option value="Consulta y Evaluación Odontológica General">
                    Consulta y Evaluación Odontológica General
                  </option>
                  <option value="Control de Urgencia Odontológica">
                    Control de Urgencia Odontológica
                  </option>
                  <option value="Abono General a Presupuesto">Abono General a Presupuesto</option>
                </select>
              </div>
            </div>

            {/* Especialista / Odontólogo Tratante */}
            <div className="form-group">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <label className="form-label" htmlFor="modal-pay-doctor-select">
                  Especialista Tratante *
                </label>
                {currentDoctor?.porcentaje_comision !== undefined && (
                  <span className="caja-commission-chip" title="Comisión médica asignada">
                    <Icon name="activity" size="sm" />
                    Comisión: {currentDoctor.porcentaje_comision}%
                  </span>
                )}
              </div>
              <div className="select-wrap">
                <select
                  id="modal-pay-doctor-select"
                  className="select"
                  value={selectedDoctorId}
                  onChange={(e) => setSelectedDoctorId(e.target.value)}
                  required
                >
                  {doctors.map((d) => (
                    <option key={d.id} value={d.id}>
                      {d.nombre} ({d.cop}) — {d.esp}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Tipo de Comprobante Tributario */}
            <div className="form-group">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <label className="form-label">Tipo de Comprobante</label>
                <span className="caja-tx-comp-badge">{currentSerieCorrelativo}</span>
              </div>
              <div className="caja-comp-selector">
                <button
                  type="button"
                  className={`caja-comp-btn ${tipoComprobante === 'boleta' ? 'active' : ''}`}
                  onClick={() => setTipoComprobante('boleta')}
                >
                  <span>Boleta</span>
                  <span className="caja-comp-tag">B001</span>
                </button>
                <button
                  type="button"
                  className={`caja-comp-btn ${tipoComprobante === 'factura' ? 'active' : ''}`}
                  onClick={() => setTipoComprobante('factura')}
                >
                  <span>Factura</span>
                  <span className="caja-comp-tag">F001</span>
                </button>
                <button
                  type="button"
                  className={`caja-comp-btn ${tipoComprobante === 'recibo' ? 'active' : ''}`}
                  onClick={() => setTipoComprobante('recibo')}
                >
                  <span>Recibo</span>
                  <span className="caja-comp-tag">REC</span>
                </button>
              </div>
            </div>

            {/* Campos condicionales si es Factura Electrónica */}
            {tipoComprobante === 'factura' && (
              <div className="caja-factura-box">
                <div className="form-group">
                  <label className="form-label" htmlFor="modal-pay-ruc-input">
                    RUC Empresa (11 dígitos) *
                  </label>
                  <input
                    id="modal-pay-ruc-input"
                    type="text"
                    maxLength={11}
                    className="input"
                    placeholder="Ej. 20601928374"
                    value={rucCliente}
                    onChange={(e) => setRucCliente(e.target.value.replace(/\D/g, ''))}
                    required
                  />
                </div>
                <div className="form-group">
                  <label className="form-label" htmlFor="modal-pay-razon-input">
                    Razón Social de la Empresa *
                  </label>
                  <input
                    id="modal-pay-razon-input"
                    type="text"
                    className="input"
                    placeholder="Ej. Servicios Odontológicos S.A.C."
                    value={razonSocial}
                    onChange={(e) => setRazonSocial(e.target.value)}
                    required
                  />
                </div>
              </div>
            )}

            {/* Fila: Monto del Abono & Descuento */}
            <div className="caja-form-row">
              <div className="form-group">
                <label className="form-label" htmlFor="modal-pay-monto-input">
                  Monto del Abono (S/.) *
                </label>
                <div className="input-prefix-wrap">
                  <span className="input-prefix">S/.</span>
                  <input
                    id="modal-pay-monto-input"
                    type="number"
                    step="0.01"
                    min="1"
                    className="input input-with-prefix"
                    value={montoAbono}
                    onChange={(e) => setMontoAbono(e.target.value)}
                    placeholder="150.00"
                    required
                  />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="modal-pay-descuento-input">
                  Descuento (S/.)
                </label>
                <div className="input-prefix-wrap">
                  <span className="input-prefix">S/.</span>
                  <input
                    id="modal-pay-descuento-input"
                    type="number"
                    step="0.01"
                    min="0"
                    className="input input-with-prefix"
                    value={descuento}
                    onChange={(e) => setDescuento(e.target.value)}
                    placeholder="0.00"
                  />
                </div>
              </div>
            </div>

            {/* Preview Neto a Cobrar si hay descuento */}
            {descNum > 0 && (
              <div className="caja-neto-preview">
                <span>Neto a Cobrar con Descuento:</span>
                <span className="caja-neto-amount">S/. {totalNetoPagar.toFixed(2)}</span>
              </div>
            )}

            {/* Fecha de Pago / Operación */}
            <div className="form-group">
              <label className="form-label" htmlFor="modal-pay-fecha-input">
                Fecha de la Operación (Caja)
              </label>
              <input
                id="modal-pay-fecha-input"
                type="date"
                className="input"
                value={fechaPago}
                onChange={(e) => setFechaPago(e.target.value)}
              />
            </div>

            {/* Método de Pago (5 botones en grilla interactiva) */}
            <div className="form-group">
              <label className="form-label">Método de Pago</label>
              <div className="metodo-pago-grid">
                {/* Yape */}
                <button
                  type="button"
                  className={`metodo-btn yape ${metodoPago === 'Yape' ? 'active' : ''}`}
                  onClick={() => setMetodoPago('Yape')}
                >
                  <div className="metodo-icon-wrapper yape-bg">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="16" height="16">
                      <rect x="5" y="2" width="14" height="20" rx="3" />
                      <line x1="12" y1="18" x2="12" y2="18.01" />
                    </svg>
                  </div>
                  <span className="metodo-name">Yape</span>
                  {metodoPago === 'Yape' && <span className="metodo-check-dot" />}
                </button>

                {/* Plin */}
                <button
                  type="button"
                  className={`metodo-btn plin ${metodoPago === 'Plin' ? 'active' : ''}`}
                  onClick={() => setMetodoPago('Plin')}
                >
                  <div className="metodo-icon-wrapper plin-bg">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="16" height="16">
                      <polyline points="17 1 21 5 17 9" />
                      <path d="M3 11V9a4 4 0 0 1 4-4h14" />
                      <polyline points="7 23 3 19 7 15" />
                      <path d="M21 13v2a4 4 0 0 1-4 4H3" />
                    </svg>
                  </div>
                  <span className="metodo-name">Plin</span>
                  {metodoPago === 'Plin' && <span className="metodo-check-dot" />}
                </button>

                {/* Efectivo */}
                <button
                  type="button"
                  className={`metodo-btn efectivo ${metodoPago === 'Efectivo' ? 'active' : ''}`}
                  onClick={() => setMetodoPago('Efectivo')}
                >
                  <div className="metodo-icon-wrapper efectivo-bg">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="16" height="16">
                      <rect x="2" y="6" width="20" height="12" rx="2" />
                      <circle cx="12" cy="12" r="2" />
                      <path d="M6 12h.01M18 12h.01" />
                    </svg>
                  </div>
                  <span className="metodo-name">Efectivo</span>
                  {metodoPago === 'Efectivo' && <span className="metodo-check-dot" />}
                </button>

                {/* Tarjeta */}
                <button
                  type="button"
                  className={`metodo-btn tarjeta ${metodoPago === 'Tarjeta' ? 'active' : ''}`}
                  onClick={() => setMetodoPago('Tarjeta')}
                >
                  <div className="metodo-icon-wrapper tarjeta-bg">
                    <Icon name="card" size="sm" />
                  </div>
                  <span className="metodo-name">Tarjeta POS</span>
                  {metodoPago === 'Tarjeta' && <span className="metodo-check-dot" />}
                </button>

                {/* Transferencia */}
                <button
                  type="button"
                  className={`metodo-btn transferencia ${metodoPago === 'Transferencia' ? 'active' : ''}`}
                  onClick={() => setMetodoPago('Transferencia')}
                >
                  <div className="metodo-icon-wrapper transferencia-bg">
                    <Icon name="building" size="sm" />
                  </div>
                  <span className="metodo-name">Transf.</span>
                  {metodoPago === 'Transferencia' && <span className="metodo-check-dot" />}
                </button>
              </div>
            </div>

            {/* N° de Operación / Referencia (referencia_operacion en Pagos) */}
            <div className="form-group caja-ref-box">
              {metodoPago !== 'Efectivo' ? (
                <>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <label className="form-label" htmlFor="modal-pay-referencia-input">
                      N° de Operación / Voucher POS / Ref. *
                    </label>
                    <span style={{ fontSize: '10.5px', color: 'var(--text-muted)' }}>BD: referencia_operacion</span>
                  </div>
                  <input
                    id="modal-pay-referencia-input"
                    type="text"
                    className="input"
                    placeholder={
                      metodoPago === 'Yape'
                        ? 'Ej. 748192 (6 dígitos código Yape)'
                        : metodoPago === 'Plin'
                        ? 'Ej. 518392 (6 dígitos código Plin)'
                        : metodoPago === 'Tarjeta'
                        ? 'Ej. Lote 021 - Op. 004812 (Voucher POS)'
                        : 'Ej. BCP / BBVA N° Op. 09182374'
                    }
                    value={referencia}
                    onChange={(e) => setReferencia(e.target.value)}
                    required
                  />
                </>
              ) : (
                <div className="caja-efectivo-notice">
                  <Icon name="check" size="sm" />
                  <span>Cobro directo en efectivo físico en gaveta de caja (Ventanilla recepción)</span>
                </div>
              )}
            </div>

            {/* Observaciones / Notas */}
            <div className="form-group">
              <label className="form-label" htmlFor="modal-pay-observaciones">
                Observaciones / Notas Clínicas
              </label>
              <input
                id="modal-pay-observaciones"
                type="text"
                className="input"
                placeholder="Ej. Abono por 1ra sesión de conductometría..."
                value={observaciones}
                onChange={(e) => setObservaciones(e.target.value)}
              />
            </div>

            {/* Aviso SUNAT */}
            <div
              style={{
                padding: '10px 14px',
                borderRadius: '6px',
                background: 'var(--surface-2)',
                border: '1px solid var(--border)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                fontSize: '12px',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span
                  style={{
                    width: '8px',
                    height: '8px',
                    borderRadius: '50%',
                    background: 'var(--ok)',
                  }}
                />
                <span style={{ color: 'var(--text-muted)' }}>
                  PSE / OSE Dental FJL activo: UBL 2.1 con firma digital
                </span>
              </div>
              <span style={{ fontWeight: 600, color: 'var(--ok)' }}>SUNAT Conectado</span>
            </div>
          </div>

          <div className="modal-foot" style={{ marginTop: '14px', paddingTop: '14px', borderTop: '1px solid var(--border)' }}>
            <button type="button" className="btn" onClick={onClose}>
              Cancelar
            </button>
            <button type="submit" className="btn btn-primary btn-registrar-pago" style={{ flex: 1 }}>
              <Icon name="check" size="sm" />
              <span>
                Emitir {tipoComprobante === 'boleta' ? 'Boleta' : tipoComprobante === 'factura' ? 'Factura' : 'Recibo'} y Cobrar S/.{' '}
                {totalNetoPagar.toFixed(2)}
              </span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
