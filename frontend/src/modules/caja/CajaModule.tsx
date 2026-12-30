import React from 'react';
import { useTenant } from '../../shared/context/TenantContext';
import { CajaModuleProps } from './types/caja.types';
import { CajaHero } from './components/CajaHero';
import { CajaNavTabs } from './components/CajaNavTabs';
import { CajaKpis } from './components/CajaKpis';
import { CajaPagosView } from './views/CajaPagosView';
import { CajaMovimientosView } from './views/CajaMovimientosView';
import { ModalCierreCaja } from './modals/ModalCierreCaja';
import { ModalVoucherComprobante } from './modals/ModalVoucherComprobante';
import { useCaja } from './hooks/useCaja';
import './CajaModule.css';
import './CajaPagoForm.css';
import './CajaCuentaEstado.css';
import './CajaMovimientos.css';

export * from './types/caja.types';

export const CajaModule: React.FC<CajaModuleProps> = ({
  reportes,
  doctors,
  pacientes,
  onOpenNewCobro,
  onShowToast,
  onNavigate,
}) => {
  const { activeTenant } = useTenant();
  const caja = useCaja({ reportes, doctors, pacientes, onShowToast });

  return (
    <section className="caja-module">
      {/* 1. Hero Corporativo */}
      <CajaHero
        activeTenant={activeTenant}
        totalTransactionsCount={caja.transactions.length}
        onOpenNewCobro={onOpenNewCobro}
        onOpenCierre={() => caja.setShowCierreModal(true)}
      />

      {/* 2. KPIs Corporativos y Botones de Exportar / Cierre */}
      <CajaKpis
        totalIngresos={caja.totalIngresos}
        totalTarjeta={caja.totalTarjeta}
        totalEfectivo={caja.totalEfectivo}
        totalDigital={caja.totalDigital}
        todayTransactionsCount={caja.todayTransactions.length}
        onExportExcel={() => onShowToast?.('Sábana de caja exportada a Excel.', 'ok')}
        onExportPdf={() =>
          onShowToast?.('Generando reporte consolidado de caja en formato PDF...', 'ok')
        }
        onOpenCierre={() => caja.setShowCierreModal(true)}
      />

      {/* 3. Pestañas de Navegación de Caja */}
      <CajaNavTabs
        activeTab={caja.activeTab}
        onTabChange={caja.setActiveTab}
        transactionsCount={caja.transactions.length}
      />

      {/* 4. Vista Activa: Pagos o Movimientos */}
      {caja.activeTab === 'pagos' ? (
        <CajaPagosView
          selectedCajaId={caja.selectedCajaId}
          setSelectedCajaId={caja.setSelectedCajaId}
          selectedPacienteId={caja.selectedPacienteId}
          setSelectedPacienteId={caja.setSelectedPacienteId}
          selectedTratamiento={caja.selectedTratamiento}
          setSelectedTratamiento={caja.setSelectedTratamiento}
          selectedPiezaDental={caja.selectedPiezaDental}
          setSelectedPiezaDental={caja.setSelectedPiezaDental}
          selectedDoctorId={caja.selectedDoctorId}
          setSelectedDoctorId={caja.setSelectedDoctorId}
          tipoComprobante={caja.tipoComprobante}
          setTipoComprobante={caja.setTipoComprobante}
          rucFactura={caja.rucFactura}
          setRucFactura={caja.setRucFactura}
          razonSocialFactura={caja.razonSocialFactura}
          setRazonSocialFactura={caja.setRazonSocialFactura}
          direccionFiscalFactura={caja.direccionFiscalFactura}
          setDireccionFiscalFactura={caja.setDireccionFiscalFactura}
          montoAbono={caja.montoAbono}
          setMontoAbono={caja.setMontoAbono}
          descuento={caja.descuento}
          setDescuento={caja.setDescuento}
          fechaPago={caja.fechaPago}
          setFechaPago={caja.setFechaPago}
          horaPago={caja.horaPago}
          setHoraPago={caja.setHoraPago}
          metodoPago={caja.metodoPago}
          setMetodoPago={caja.setMetodoPago}
          nroOperacion={caja.nroOperacion}
          setNroOperacion={caja.setNroOperacion}
          observaciones={caja.observaciones}
          setObservaciones={caja.setObservaciones}
          patientsList={caja.patientsList}
          doctorsList={caja.doctorsList}
          currentPatient={caja.currentPatient}
          currentDoctor={caja.currentDoctor}
          activeTenant={activeTenant}
          currentPatientTransactions={caja.currentPatientTransactions}
          abonoAcumulado={caja.abonoAcumulado}
          presupuestoTotal={caja.presupuestoTotal}
          deudaPendiente={caja.deudaPendiente}
          porcentajeCubierto={caja.porcentajeCubierto}
          descNum={caja.descNum}
          totalNetoPagar={caja.totalNetoPagar}
          currentSerieCorrelativo={caja.currentSerieCorrelativo}
          totalEfectivo={caja.totalEfectivo}
          totalTarjeta={caja.totalTarjeta}
          totalDigital={caja.totalDigital}
          onRegisterPayment={caja.handleRegisterPayment}
          onDeleteTx={caja.handleDeleteTx}
          onAnularTx={caja.handleAnularTx}
          onOpenVoucher={caja.setActiveVoucherModal}
          onOpenCierreModal={() => caja.setShowCierreModal(true)}
          onNavigate={onNavigate}
          onShowToast={onShowToast}
        />
      ) : (
        <CajaMovimientosView
          search={caja.search}
          onSearchChange={caja.setSearch}
          methodFilter={caja.methodFilter}
          onMethodFilterChange={caja.setMethodFilter}
          filteredTransactions={caja.filteredTransactions}
          paginatedTransactions={caja.paginatedTransactions}
          totalIngresos={caja.totalIngresos}
          currentPage={caja.currentPage}
          pageSize={caja.pageSize}
          onPageChange={caja.setCurrentPage}
          onPageSizeChange={caja.setPageSize}
        />
      )}

      {/* Modal Arqueo y Cierre de Caja */}
      <ModalCierreCaja
        isOpen={caja.showCierreModal}
        onClose={() => caja.setShowCierreModal(false)}
        totalEfectivo={caja.totalEfectivo}
        totalTarjeta={caja.totalTarjeta}
        totalDigital={caja.totalDigital}
        totalIngresos={caja.totalIngresos}
        efectivoDeclarado={caja.efectivoDeclarado}
        setEfectivoDeclarado={caja.setEfectivoDeclarado}
        tarjetaDeclarado={caja.tarjetaDeclarado}
        setTarjetaDeclarado={caja.setTarjetaDeclarado}
        digitalDeclarado={caja.digitalDeclarado}
        setDigitalDeclarado={caja.setDigitalDeclarado}
        obsCierre={caja.obsCierre}
        setObsCierre={caja.setObsCierre}
        onShowToast={onShowToast}
      />

      {/* Modal de Comprobante / Ticket Electrónico SUNAT */}
      <ModalVoucherComprobante
        voucher={caja.activeVoucherModal}
        onClose={() => caja.setActiveVoucherModal(null)}
        activeTenant={activeTenant}
        currentPatient={caja.currentPatient}
        onShowToast={onShowToast}
      />
    </section>
  );
};

export default CajaModule;
