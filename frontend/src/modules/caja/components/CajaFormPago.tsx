import React from 'react';
import { Icon } from '../../../shared/components/Icon';
import { Doctor, Tenant } from '../../../shared/types/dental.types';
import { PatientPaymentProfile } from '../types/caja.types';
import { CajaFormComprobanteSection } from './CajaFormComprobanteSection';
import { CajaFormMetodoPagoSection } from './CajaFormMetodoPagoSection';
import '../CajaPagoForm.css';

interface CajaFormPagoProps {
  selectedCajaId: number;
  setSelectedCajaId: (id: number) => void;
  selectedPacienteId: number;
  setSelectedPacienteId: (id: number) => void;
  selectedTratamiento: string;
  setSelectedTratamiento: (t: string) => void;
  selectedPiezaDental: string;
  setSelectedPiezaDental: (p: string) => void;
  selectedDoctorId: string;
  setSelectedDoctorId: (id: string) => void;
  tipoComprobante: 'boleta' | 'factura' | 'recibo';
  setTipoComprobante: (tipo: 'boleta' | 'factura' | 'recibo') => void;
  rucFactura: string;
  setRucFactura: (val: string) => void;
  razonSocialFactura: string;
  setRazonSocialFactura: (val: string) => void;
  direccionFiscalFactura: string;
  setDireccionFiscalFactura: (val: string) => void;
  montoAbono: string;
  setMontoAbono: (val: string) => void;
  descuento: string;
  setDescuento: (val: string) => void;
  fechaPago: string;
  setFechaPago: (val: string) => void;
  horaPago: string;
  setHoraPago: (val: string) => void;
  metodoPago: 'Yape' | 'Plin' | 'Efectivo' | 'Tarjeta' | 'Transferencia';
  setMetodoPago: (m: 'Yape' | 'Plin' | 'Efectivo' | 'Tarjeta' | 'Transferencia') => void;
  nroOperacion: string;
  setNroOperacion: (val: string) => void;
  observaciones: string;
  setObservaciones: (val: string) => void;
  patientsList: PatientPaymentProfile[];
  doctorsList: Doctor[];
  currentPatient: PatientPaymentProfile;
  currentDoctor?: Doctor;
  activeTenant: Tenant;
  descNum: number;
  totalNetoPagar: number;
  currentSerieCorrelativo: string;
  onRegisterPayment: (e: React.FormEvent) => void;
}

export const CajaFormPago: React.FC<CajaFormPagoProps> = ({
  selectedCajaId,
  setSelectedCajaId,
  selectedPacienteId,
  setSelectedPacienteId,
  selectedTratamiento,
  setSelectedTratamiento,
  selectedPiezaDental,
  setSelectedPiezaDental,
  selectedDoctorId,
  setSelectedDoctorId,
  tipoComprobante,
  setTipoComprobante,
  rucFactura,
  setRucFactura,
  razonSocialFactura,
  setRazonSocialFactura,
  direccionFiscalFactura,
  setDireccionFiscalFactura,
  montoAbono,
  setMontoAbono,
  descuento,
  setDescuento,
  fechaPago,
  setFechaPago,
  horaPago,
  setHoraPago,
  metodoPago,
  setMetodoPago,
  nroOperacion,
  setNroOperacion,
  observaciones,
  setObservaciones,
  patientsList,
  doctorsList,
  currentPatient,
  currentDoctor,
  activeTenant,
  descNum,
  totalNetoPagar,
  currentSerieCorrelativo,
  onRegisterPayment,
}) => {
  return (
    <div className="card caja-pay-form-card">
      <div className="caja-card-header">
        <h2 className="caja-card-title">Registrar Nuevo Pago</h2>
        <span className="caja-card-badge">Abono Clínico</span>
      </div>

      <form onSubmit={onRegisterPayment} className="caja-form-body">
        {/* Punto de Caja & Turno Responsable */}
        <div className="form-group">
          <label className="form-label" htmlFor="pay-caja-select">
            Punto de Caja / Ventanilla *
          </label>
          <div className="select-wrap">
            <select
              id="pay-caja-select"
              className="select"
              value={selectedCajaId}
              onChange={(e) => setSelectedCajaId(Number(e.target.value))}
            >
              <option value={1}>Caja 01 — Recepción Principal (Turno Mañana Abierto)</option>
              <option value={2}>Caja 02 — Consultorio Quirúrgico / Ortodoncia (Turno Activo)</option>
              <option value={3}>
                Caja 03 — {activeTenant.nombreCorto || 'Sede'} / Ventanilla 2 (Turno Activo)
              </option>
            </select>
          </div>
        </div>

        {/* Seleccionar Paciente */}
        <div className="form-group">
          <label className="form-label" htmlFor="pay-paciente-select">
            Seleccionar Paciente *
          </label>
          <div className="select-wrap">
            <select
              id="pay-paciente-select"
              className="select"
              value={selectedPacienteId}
              onChange={(e) => {
                const id = Number(e.target.value);
                setSelectedPacienteId(id);
                setSelectedTratamiento('');
              }}
            >
              {patientsList.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.nom} — DNI {p.doc}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Tratamiento Presupuestado */}
        <div className="form-group">
          <label className="form-label" htmlFor="pay-tratamiento-select">
            Tratamiento / Concepto Presupuestado *
          </label>
          <div className="select-wrap">
            <select
              id="pay-tratamiento-select"
              className="select"
              value={selectedTratamiento}
              onChange={(e) => setSelectedTratamiento(e.target.value)}
            >
              <option value="">Seleccionar tratamiento del paciente...</option>
              {currentPatient.tratamientos.map((t, idx) => (
                <option key={idx} value={t}>
                  {t}
                </option>
              ))}
              <option value="Consulta y Evaluación Odontológica General">
                Consulta y Evaluación Odontológica General
              </option>
              <option value="Control de Urgencia Odontológica">Control de Urgencia Odontológica</option>
              <option value="Abono General a Presupuesto">Abono General a Presupuesto</option>
            </select>
          </div>
        </div>

        {/* Fila: Pieza Dental FDI + Especialista Tratante */}
        <div className="caja-form-row">
          <div className="form-group">
            <label className="form-label" htmlFor="pay-pieza-select">
              Pieza Dental (FDI)
            </label>
            <div className="select-wrap">
              <select
                id="pay-pieza-select"
                className="select"
                value={selectedPiezaDental}
                onChange={(e) => setSelectedPiezaDental(e.target.value)}
              >
                <option value="General">00 — General / Arcada</option>
                <option value="Pieza 1.1">Pieza 1.1 (Incisivo Sup. Der.)</option>
                <option value="Pieza 1.6">Pieza 1.6 (Primer Molar Sup. Der.)</option>
                <option value="Pieza 2.1">Pieza 2.1 (Incisivo Sup. Izq.)</option>
                <option value="Pieza 2.4">Pieza 2.4 (Primer Premolar Sup.)</option>
                <option value="Pieza 2.6">Pieza 2.6 (Primer Molar Sup. Izq.)</option>
                <option value="Pieza 3.6">Pieza 3.6 (Primer Molar Inf. Izq.)</option>
                <option value="Pieza 4.6">Pieza 4.6 (Primer Molar Inf. Der.)</option>
                <option value="Pieza 4.8">Pieza 4.8 (Tercer Molar Inf. Der.)</option>
              </select>
            </div>
          </div>

          <div className="form-group">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <label className="form-label" htmlFor="pay-doctor-select" style={{ marginBottom: 0 }}>
                Especialista Tratante *
              </label>
              {currentDoctor?.porcentaje_comision !== undefined && (
                <span className="caja-commission-chip" title="Comisión médica asignada">
                  <Icon name="activity" size="sm" />
                  {currentDoctor.porcentaje_comision}%
                </span>
              )}
            </div>
            <div className="select-wrap" style={{ marginTop: '6px' }}>
              <select
                id="pay-doctor-select"
                className="select"
                value={selectedDoctorId}
                onChange={(e) => setSelectedDoctorId(e.target.value)}
              >
                {doctorsList.map((d) => (
                  <option key={d.id} value={d.id}>
                    {d.nombre} — {d.esp}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Sección de Comprobante Tributario y Factura */}
        <CajaFormComprobanteSection
          tipoComprobante={tipoComprobante}
          setTipoComprobante={setTipoComprobante}
          currentSerieCorrelativo={currentSerieCorrelativo}
          rucFactura={rucFactura}
          setRucFactura={setRucFactura}
          razonSocialFactura={razonSocialFactura}
          setRazonSocialFactura={setRazonSocialFactura}
          direccionFiscalFactura={direccionFiscalFactura}
          setDireccionFiscalFactura={setDireccionFiscalFactura}
        />

        {/* Fila: Monto del Abono & Descuento */}
        <div className="caja-form-row">
          <div className="form-group">
            <label className="form-label" htmlFor="pay-monto-input">
              Monto del Abono (S/.) *
            </label>
            <div className="input-prefix-wrap">
              <span className="input-prefix">S/.</span>
              <input
                id="pay-monto-input"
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
            <label className="form-label" htmlFor="pay-descuento-input">
              Descuento (S/.)
            </label>
            <div className="input-prefix-wrap">
              <span className="input-prefix">S/.</span>
              <input
                id="pay-descuento-input"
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

        {/* Fila: Fecha y Hora de Pago */}
        <div className="caja-form-row">
          <div className="form-group">
            <label className="form-label" htmlFor="pay-fecha-input">
              Fecha de Pago *
            </label>
            <input
              id="pay-fecha-input"
              type="date"
              className="input"
              value={fechaPago}
              onChange={(e) => setFechaPago(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="pay-hora-input">
              Hora de Pago *
            </label>
            <input
              id="pay-hora-input"
              type="time"
              className="input"
              value={horaPago}
              onChange={(e) => setHoraPago(e.target.value)}
              required
            />
          </div>
        </div>

        {/* Sección Método de Pago y N° de Operación */}
        <CajaFormMetodoPagoSection
          metodoPago={metodoPago}
          setMetodoPago={setMetodoPago}
          nroOperacion={nroOperacion}
          setNroOperacion={setNroOperacion}
        />

        {/* Observaciones */}
        <div className="form-group">
          <label className="form-label" htmlFor="pay-observaciones">
            Observaciones / Notas Clínicas
          </label>
          <input
            id="pay-observaciones"
            type="text"
            className="input"
            placeholder="Ej. Abono por curación de molar..."
            value={observaciones}
            onChange={(e) => setObservaciones(e.target.value)}
          />
        </div>

        {/* Botón Principal Registrar Pago */}
        <button type="submit" className="btn btn-primary btn-block btn-registrar-pago">
          <Icon name="check" size="sm" />
          <span>Registrar Pago &amp; Emitir Comprobante</span>
        </button>
      </form>
    </div>
  );
};
