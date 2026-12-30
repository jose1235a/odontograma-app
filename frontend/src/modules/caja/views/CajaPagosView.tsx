import React from 'react';
import { Doctor, Tenant } from '../../../shared/types/dental.types';
import { PatientPaymentProfile, PatientTransaction } from '../types/caja.types';
import { CajaFormPago } from '../components/CajaFormPago';
import { CajaAccountStatusCard } from '../components/CajaAccountStatusCard';
import { CajaRecentPaymentsCard } from '../components/CajaRecentPaymentsCard';
import { CajaLiveBalanceCard } from '../components/CajaLiveBalanceCard';
import '../CajaModule.css';
import '../CajaPagoForm.css';
import '../CajaCuentaEstado.css';
import '../CajaMovimientos.css';

interface CajaPagosViewProps {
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
  currentPatientTransactions: PatientTransaction[];
  abonoAcumulado: number;
  presupuestoTotal: number;
  deudaPendiente: number;
  porcentajeCubierto: number;
  descNum: number;
  totalNetoPagar: number;
  currentSerieCorrelativo: string;
  totalEfectivo: number;
  totalTarjeta: number;
  totalDigital: number;
  onRegisterPayment: (e: React.FormEvent) => void;
  onDeleteTx: (id: string) => void;
  onAnularTx?: (id: string) => void;
  onOpenVoucher: (tx: PatientTransaction) => void;
  onOpenCierreModal: () => void;
  onNavigate?: (view: any) => void;
  onShowToast?: (msg: string, type?: 'ok' | 'warn' | 'err') => void;
}

export const CajaPagosView: React.FC<CajaPagosViewProps> = ({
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
  currentPatientTransactions,
  abonoAcumulado,
  presupuestoTotal,
  deudaPendiente,
  porcentajeCubierto,
  descNum,
  totalNetoPagar,
  currentSerieCorrelativo,
  totalEfectivo,
  totalTarjeta,
  totalDigital,
  onRegisterPayment,
  onDeleteTx,
  onAnularTx,
  onOpenVoucher,
  onOpenCierreModal,
  onNavigate,
  onShowToast,
}) => {
  return (
    <div className="caja-pagos-grid">
      {/* Columna Izquierda: Formulario Registrar Nuevo Pago */}
      <CajaFormPago
        selectedCajaId={selectedCajaId}
        setSelectedCajaId={setSelectedCajaId}
        selectedPacienteId={selectedPacienteId}
        setSelectedPacienteId={setSelectedPacienteId}
        selectedTratamiento={selectedTratamiento}
        setSelectedTratamiento={setSelectedTratamiento}
        selectedPiezaDental={selectedPiezaDental}
        setSelectedPiezaDental={setSelectedPiezaDental}
        selectedDoctorId={selectedDoctorId}
        setSelectedDoctorId={setSelectedDoctorId}
        tipoComprobante={tipoComprobante}
        setTipoComprobante={setTipoComprobante}
        rucFactura={rucFactura}
        setRucFactura={setRucFactura}
        razonSocialFactura={razonSocialFactura}
        setRazonSocialFactura={setRazonSocialFactura}
        direccionFiscalFactura={direccionFiscalFactura}
        setDireccionFiscalFactura={setDireccionFiscalFactura}
        montoAbono={montoAbono}
        setMontoAbono={setMontoAbono}
        descuento={descuento}
        setDescuento={setDescuento}
        fechaPago={fechaPago}
        setFechaPago={setFechaPago}
        horaPago={horaPago}
        setHoraPago={setHoraPago}
        metodoPago={metodoPago}
        setMetodoPago={setMetodoPago}
        nroOperacion={nroOperacion}
        setNroOperacion={setNroOperacion}
        observaciones={observaciones}
        setObservaciones={setObservaciones}
        patientsList={patientsList}
        doctorsList={doctorsList}
        currentPatient={currentPatient}
        currentDoctor={currentDoctor}
        activeTenant={activeTenant}
        descNum={descNum}
        totalNetoPagar={totalNetoPagar}
        currentSerieCorrelativo={currentSerieCorrelativo}
        onRegisterPayment={onRegisterPayment}
      />

      {/* Columna Derecha: Estado de Cuenta & Historial */}
      <div className="caja-pay-right-col">
        {/* Card Superior: Estado de Cuenta del Paciente */}
        <CajaAccountStatusCard
          currentPatient={currentPatient}
          presupuestoTotal={presupuestoTotal}
          abonoAcumulado={abonoAcumulado}
          deudaPendiente={deudaPendiente}
          porcentajeCubierto={porcentajeCubierto}
        />

        {/* Card Intermedio: Resumen de Abonos Recientes del Paciente */}
        <CajaRecentPaymentsCard
          currentPatient={currentPatient}
          currentPatientTransactions={currentPatientTransactions}
          onOpenVoucher={onOpenVoucher}
          onDeleteTx={onDeleteTx}
          onAnularTx={onAnularTx}
          onNavigate={onNavigate}
          onShowToast={onShowToast}
        />

        {/* Card 3: Arqueo en Vivo & Balance de la Ventanilla */}
        <CajaLiveBalanceCard
          totalEfectivo={totalEfectivo}
          totalTarjeta={totalTarjeta}
          totalDigital={totalDigital}
          currentSerieCorrelativo={currentSerieCorrelativo}
          onOpenCierreModal={onOpenCierreModal}
        />
      </div>
    </div>
  );
};
