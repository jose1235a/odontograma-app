import { useState } from 'react';
import { Doctor, Paciente, ReporteItem } from '../../../shared/types/dental.types';
import { INITIAL_DOCS } from '../../../shared/data/mockData';
import {
  INITIAL_TRANSACTIONS,
  MOCK_PATIENTS_PAYMENT,
  PatientPaymentProfile,
  PatientTransaction,
} from '../types/caja.types';

interface UseCajaProps {
  reportes: ReporteItem[];
  doctors?: Doctor[];
  pacientes?: Paciente[];
  onShowToast?: (msg: string, type?: 'ok' | 'warn' | 'err') => void;
}

export const useCaja = ({
  reportes,
  doctors,
  pacientes,
  onShowToast,
}: UseCajaProps) => {
  const [activeTab, setActiveTab] = useState<'pagos' | 'movimientos'>('pagos');

  // Pacientes sincronizados con PacientesModule
  const patientsList: PatientPaymentProfile[] =
    pacientes && pacientes.length > 0
      ? pacientes.map((p) => {
          const found = MOCK_PATIENTS_PAYMENT.find((mp) => mp.id === p.id);
          return {
            id: p.id,
            nom: p.nom,
            doc: p.doc,
            presupuesto: found ? found.presupuesto : 1250.0,
            tratamientos: found
              ? found.tratamientos
              : [
                  'Tratamiento Odontológico Integral',
                  'Curación con Resina Fotocurable 3M',
                  'Profilaxis y Limpieza Dental Ultrasónica',
                ],
          };
        })
      : MOCK_PATIENTS_PAYMENT;

  // Lista de odontólogos especialistas
  const doctorsList: Doctor[] = doctors && doctors.length > 0 ? doctors : INITIAL_DOCS;

  // Form states de nuevo cobro
  const [selectedCajaId, setSelectedCajaId] = useState<number>(1);
  const [selectedPacienteId, setSelectedPacienteId] = useState<number>(1);
  const [selectedTratamiento, setSelectedTratamiento] = useState<string>('');
  const [selectedPiezaDental, setSelectedPiezaDental] = useState<string>('General');
  const [selectedDoctorId, setSelectedDoctorId] = useState<string>(doctorsList[0]?.id || 'D1');
  const [tipoComprobante, setTipoComprobante] = useState<'boleta' | 'factura' | 'recibo'>('boleta');
  const [rucFactura, setRucFactura] = useState<string>('');
  const [razonSocialFactura, setRazonSocialFactura] = useState<string>('');
  const [direccionFiscalFactura, setDireccionFiscalFactura] = useState<string>(
    'Av. Canaval y Moreyra 480, San Isidro, Lima'
  );
  const [montoAbono, setMontoAbono] = useState<string>('150.00');
  const [descuento, setDescuento] = useState<string>('');
  const [fechaPago, setFechaPago] = useState<string>(() => new Date().toISOString().split('T')[0]);
  const [horaPago, setHoraPago] = useState<string>(() => {
    const d = new Date();
    return `${d.getHours().toString().padStart(2, '0')}:${d.getMinutes().toString().padStart(2, '0')}`;
  });
  const [metodoPago, setMetodoPago] = useState<
    'Yape' | 'Plin' | 'Efectivo' | 'Tarjeta' | 'Transferencia'
  >('Efectivo');
  const [nroOperacion, setNroOperacion] = useState<string>('');
  const [observaciones, setObservaciones] = useState<string>('');
  const [transactions, setTransactions] = useState<PatientTransaction[]>(INITIAL_TRANSACTIONS);
  const [activeVoucherModal, setActiveVoucherModal] = useState<PatientTransaction | null>(null);

  // Estados del diario de movimientos
  const [search, setSearch] = useState('');
  const [methodFilter, setMethodFilter] = useState<string>('todos');
  const [showCierreModal, setShowCierreModal] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(12);

  // Estados de Arqueo Físico de Cierre
  const [efectivoDeclarado, setEfectivoDeclarado] = useState<string>('240.00');
  const [tarjetaDeclarado, setTarjetaDeclarado] = useState<string>('480.00');
  const [digitalDeclarado, setDigitalDeclarado] = useState<string>('433.33');
  const [obsCierre, setObsCierre] = useState<string>(
    'Cierre de caja sin descuadres. Lote POS Visa/MC conciliado.'
  );

  // Paciente y Especialista actual seleccionados
  const currentPatient =
    patientsList.find((p) => p.id === selectedPacienteId) || patientsList[0];
  const currentDoctor =
    doctorsList.find((d) => d.id === selectedDoctorId) || doctorsList[0];

  // Cálculos dinámicos de estado de cuenta
  const currentPatientTransactions = transactions.filter(
    (t) => t.pacienteId === currentPatient.id
  );
  // Excluimos transacciones anuladas para el cálculo del abono acumulado conforme a SUNAT
  const abonoAcumulado = currentPatientTransactions
    .filter((t) => t.estado !== 'Anulada')
    .reduce((acc, t) => acc + t.monto, 0);
  const presupuestoTotal = currentPatient.presupuesto;
  const deudaPendiente = Math.max(0, presupuestoTotal - abonoAcumulado);
  const porcentajeCubierto =
    presupuestoTotal > 0 ? Math.min(100, Math.round((abonoAcumulado / presupuestoTotal) * 100)) : 0;

  // Montos numéricos
  const montoNum = parseFloat(montoAbono) || 0;
  const descNum = parseFloat(descuento) || 0;
  const totalNetoPagar = Math.max(0, montoNum - descNum);

  // Correlativo actual generado
  const currentSerieCorrelativo =
    tipoComprobante === 'boleta'
      ? `B001-${String(4520 + transactions.length + 1).padStart(7, '0')}`
      : tipoComprobante === 'factura'
        ? `F001-${String(1280 + transactions.length + 1).padStart(7, '0')}`
        : `REC-${String(8910 + transactions.length + 1).padStart(7, '0')}`;

  // Manejador para registrar un nuevo pago
  const handleRegisterPayment = (e: React.FormEvent) => {
    e.preventDefault();
    if (montoNum <= 0) {
      onShowToast?.('Por favor ingrese un monto válido para el abono.', 'warn');
      return;
    }

    if (descNum >= montoNum && descNum > 0) {
      onShowToast?.(
        'El descuento no puede ser igual o mayor al monto total del tratamiento.',
        'warn'
      );
      return;
    }

    if (tipoComprobante === 'factura') {
      if (!rucFactura.trim() || rucFactura.trim().length !== 11) {
        onShowToast?.(
          'Para Factura Electrónica SUNAT se requiere un RUC válido de 11 dígitos.',
          'warn'
        );
        return;
      }
      if (!razonSocialFactura.trim()) {
        onShowToast?.('Ingrese la Razón Social de la empresa para la Factura.', 'warn');
        return;
      }
    }

    if (metodoPago !== 'Efectivo' && !nroOperacion.trim()) {
      onShowToast?.(
        `Ingrese el N° de Operación o Código Voucher para pagos por ${metodoPago}.`,
        'warn'
      );
      return;
    }

    const newTx: PatientTransaction = {
      id: `tx-${Date.now()}`,
      pacienteId: currentPatient.id,
      cajaId: selectedCajaId,
      cajaNombre:
        selectedCajaId === 1
          ? 'Caja 01 — Recepción Principal'
          : selectedCajaId === 2
            ? 'Caja 02 — Ortodoncia'
            : 'Caja 03 — Surco',
      piezaDental: selectedPiezaDental !== 'General' ? selectedPiezaDental : undefined,
      fecha: fechaPago
        ? new Date(fechaPago + 'T12:00:00').toLocaleDateString('es-PE', {
            day: '2-digit',
            month: 'short',
            year: 'numeric',
          })
        : new Date().toLocaleDateString('es-PE', {
            day: '2-digit',
            month: 'short',
            year: 'numeric',
          }),
      hora: horaPago,
      monto: totalNetoPagar,
      montoBruto: montoNum,
      descuento: descNum > 0 ? descNum : undefined,
      metodo: metodoPago,
      estado: 'Confirmado',
      concepto: selectedTratamiento || 'Abono general a cuenta clínica',
      doctor: currentDoctor ? currentDoctor.nombre : undefined,
      doctorCop: currentDoctor ? currentDoctor.cop : undefined,
      comprobanteTipo:
        tipoComprobante === 'boleta'
          ? 'Boleta'
          : tipoComprobante === 'factura'
            ? 'Factura'
            : 'Recibo',
      comprobanteSerieNumero: currentSerieCorrelativo,
      referenciaOperacion: nroOperacion.trim() || undefined,
      ruc: tipoComprobante === 'factura' ? rucFactura.trim() : undefined,
      razonSocial: tipoComprobante === 'factura' ? razonSocialFactura.trim() : undefined,
      direccionFiscal: tipoComprobante === 'factura' ? direccionFiscalFactura.trim() : undefined,
      obs: observaciones.trim() || undefined,
    };

    setTransactions((prev) => [newTx, ...prev]);
    setObservaciones('');
    setNroOperacion('');
    setDescuento('');

    onShowToast?.(
      `Abono de S/. ${totalNetoPagar.toFixed(2)} registrado con éxito (${currentSerieCorrelativo}) en la cuenta de ${currentPatient.nom}`,
      'ok'
    );
  };

  const handleAnularTx = (id: string, motivo = 'Anulación de comprobante / Nota de Crédito') => {
    const ncRef = `NC01-${String(Math.floor(1000 + Math.random() * 9000))}`;
    setTransactions((prev) =>
      prev.map((t) => {
        if (t.id !== id) return t;
        return {
          ...t,
          estado: 'Anulada',
          motivoAnulacion: motivo,
          notaCreditoReferencia: ncRef,
          obs: t.obs
            ? `${t.obs} | [ANULADA: ${motivo} · Nota de Crédito: ${ncRef}]`
            : `[ANULADA: ${motivo} · Nota de Crédito: ${ncRef}]`,
        };
      })
    );
    onShowToast?.(
      `Comprobante anulado conforme a SUNAT (R.S. 007-99). Registro inmutable conservado con ref: ${ncRef}`,
      'warn'
    );
  };

  const handleDeleteTx = handleAnularTx;

  // Cálculos para la vista de arqueo de caja de hoy
  const todayTransactions = reportes.filter((r) => r.f === '2026-10-24');
  const filteredTransactions = todayTransactions.filter((r) => {
    if (search.trim()) {
      const q = search.toLowerCase();
      const match =
        r.pac.toLowerCase().includes(q) ||
        r.nro.toLowerCase().includes(q) ||
        r.con.toLowerCase().includes(q);
      if (!match) return false;
    }
    if (methodFilter !== 'todos' && r.met !== methodFilter) return false;
    return true;
  });

  const paginatedTransactions = filteredTransactions.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize
  );

  const totalIngresos = todayTransactions.reduce((acc, r) => acc + r.m, 0);
  const totalTarjeta = todayTransactions
    .filter((r) => r.met === 'Tarjeta')
    .reduce((acc, r) => acc + r.m, 0);
  const totalEfectivo = todayTransactions
    .filter((r) => r.met === 'Efectivo')
    .reduce((acc, r) => acc + r.m, 0);
  const totalDigital = todayTransactions
    .filter((r) => r.met === 'Yape / Plin' || r.met === 'Transferencia')
    .reduce((acc, r) => acc + r.m, 0);

  return {
    activeTab,
    setActiveTab,
    patientsList,
    doctorsList,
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
    transactions,
    activeVoucherModal,
    setActiveVoucherModal,
    search,
    setSearch,
    methodFilter,
    setMethodFilter,
    showCierreModal,
    setShowCierreModal,
    currentPage,
    setCurrentPage,
    pageSize,
    setPageSize,
    efectivoDeclarado,
    setEfectivoDeclarado,
    tarjetaDeclarado,
    setTarjetaDeclarado,
    digitalDeclarado,
    setDigitalDeclarado,
    obsCierre,
    setObsCierre,
    currentPatient,
    currentDoctor,
    currentPatientTransactions,
    abonoAcumulado,
    presupuestoTotal,
    deudaPendiente,
    porcentajeCubierto,
    descNum,
    totalNetoPagar,
    currentSerieCorrelativo,
    todayTransactions,
    filteredTransactions,
    paginatedTransactions,
    totalIngresos,
    totalTarjeta,
    totalEfectivo,
    totalDigital,
    handleRegisterPayment,
    handleAnularTx,
    handleDeleteTx,
  };
};

