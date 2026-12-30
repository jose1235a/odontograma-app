import React, { useState } from 'react';
import { useTenant } from '../../shared/context/TenantContext';
import { ReportesModuleProps, ReportesTab } from './types/reportes.types';
import { ReportesHero } from './components/ReportesHero';
import { ReportesNavTabs } from './components/ReportesNavTabs';
import { TabReporteTransacciones } from './tabs/TabReporteTransacciones';
import { TabReporteSunat } from './tabs/TabReporteSunat';
import { TabReporteDeudores } from './tabs/TabReporteDeudores';
import { TabReporteComisiones } from './tabs/TabReporteComisiones';
import { useReporteTransacciones } from './hooks/useReporteTransacciones';
import { useReporteSunat } from './hooks/useReporteSunat';
import { useReporteDeudores } from './hooks/useReporteDeudores';
import { useReporteComisiones } from './hooks/useReporteComisiones';
import './ReportesModule.css';

export * from './types/reportes.types';

export const ReportesModule: React.FC<ReportesModuleProps> = ({
  doctors,
  reportes,
  pacientes: _pacientes,
  onNavigate,
  onShowToast,
}) => {
  const { activeTenant } = useTenant();
  const [activeTab, setActiveTab] = useState<ReportesTab>('transacciones');

  const tx = useReporteTransacciones(reportes, activeTenant, onShowToast);
  const sunat = useReporteSunat(reportes, activeTenant, onShowToast);
  const deudores = useReporteDeudores(activeTenant, onShowToast);
  const comisiones = useReporteComisiones(doctors, reportes, activeTenant, onShowToast);

  return (
    <section className="reportes-module">
      {/* Cabecera para Impresión Limpia PDF */}
      <div className="print-head">
        <h2 style={{ fontSize: '20px', color: '#1e3a8a' }}>
          {activeTenant.nombre} — Reporte Contable y Clínico
        </h2>
        <p style={{ fontSize: '12px', color: '#555' }}>
          {tx.dateFrom && tx.dateTo
            ? `Periodo: ${tx.dateFrom} al ${tx.dateTo}`
            : 'Histórico General'}{' '}
          | Generado el: {new Date().toLocaleDateString('es-PE')}
        </p>
      </div>

      {/* 1. Hero Corporativo */}
      <ReportesHero
        activeTenant={activeTenant}
        totalTransaccionesCount={reportes.length}
        totalDeudoresCount={deudores.numDeudores}
        onPrint={() => window.print()}
        onExportCsv={tx.exportTransaccionesExcel}
      />

      {/* 2. Pestañas de Navegación */}
      <ReportesNavTabs
        activeTab={activeTab}
        onTabChange={setActiveTab}
        filteredTransaccionesCount={tx.filteredTransacciones.length}
        filteredSunatCount={sunat.filteredSunat.length}
        numDeudores={deudores.numDeudores}
        doctorsCount={doctors.length}
      />

      {/* 3. Contenido de la Pestaña Activa */}
      {activeTab === 'transacciones' && (
        <TabReporteTransacciones
          filteredTransacciones={tx.filteredTransacciones}
          paginatedTransacciones={tx.paginatedTransacciones}
          totalRecaudado={tx.totalRecaudado}
          ticketPromedio={tx.ticketPromedio}
          numTransacciones={tx.numTransacciones}
          totalDigital={tx.totalDigital}
          pctDigital={tx.pctDigital}
          preset={tx.preset}
          onApplyPreset={tx.applyPreset}
          dateFrom={tx.dateFrom}
          setDateFrom={tx.setDateFrom}
          dateTo={tx.dateTo}
          setDateTo={tx.setDateTo}
          docFilter={tx.docFilter}
          setDocFilter={tx.setDocFilter}
          methodFilter={tx.methodFilter}
          setMethodFilter={tx.setMethodFilter}
          compFilterTx={tx.compFilterTx}
          setCompFilterTx={tx.setCompFilterTx}
          searchTx={tx.searchTx}
          setSearchTx={tx.setSearchTx}
          pageTx={tx.pageTx}
          setPageTx={tx.setPageTx}
          pageSizeTx={tx.pageSizeTx}
          setPageSizeTx={tx.setPageSizeTx}
          doctors={doctors}
          activeTenant={activeTenant}
          onExportExcel={tx.exportTransaccionesExcel}
        />
      )}

      {activeTab === 'sunat' && (
        <TabReporteSunat
          filteredSunat={sunat.filteredSunat}
          paginatedSunat={sunat.paginatedSunat}
          totalFacturadoSunat={sunat.totalFacturadoSunat}
          boletasCount={sunat.boletasCount}
          facturasCount={sunat.facturasCount}
          tipoCpeFilter={sunat.tipoCpeFilter}
          setTipoCpeFilter={sunat.setTipoCpeFilter}
          estadoSunatFilter={sunat.estadoSunatFilter}
          setEstadoSunatFilter={sunat.setEstadoSunatFilter}
          searchSunat={sunat.searchSunat}
          setSearchSunat={sunat.setSearchSunat}
          pageSunat={sunat.pageSunat}
          setPageSunat={sunat.setPageSunat}
          pageSizeSunat={sunat.pageSizeSunat}
          setPageSizeSunat={sunat.setPageSizeSunat}
          onExportExcel={sunat.exportSunatExcel}
        />
      )}

      {activeTab === 'deudores' && (
        <TabReporteDeudores
          filteredDeudores={deudores.filteredDeudores}
          paginatedDeudores={deudores.paginatedDeudores}
          totalCarteraPendiente={deudores.totalCarteraPendiente}
          numDeudores={deudores.numDeudores}
          pctRecuperado={deudores.pctRecuperado}
          filtroMorosidad={deudores.filtroMorosidad}
          setFiltroMorosidad={deudores.setFiltroMorosidad}
          searchDeudor={deudores.searchDeudor}
          setSearchDeudor={deudores.setSearchDeudor}
          pageDeudores={deudores.pageDeudores}
          setPageDeudores={deudores.setPageDeudores}
          pageSizeDeudores={deudores.pageSizeDeudores}
          setPageSizeDeudores={deudores.setPageSizeDeudores}
          onExportExcel={deudores.exportDeudoresExcel}
          onNavigate={onNavigate}
          onShowToast={onShowToast}
        />
      )}

      {activeTab === 'comisiones' && (
        <TabReporteComisiones
          comisionesList={comisiones.comisionesList}
          paginatedComisiones={comisiones.paginatedComisiones}
          totalProduccionClinica={comisiones.totalProduccionClinica}
          totalComisionesALiquidar={comisiones.totalComisionesALiquidar}
          periodoComisiones={comisiones.periodoComisiones}
          setPeriodoComisiones={comisiones.setPeriodoComisiones}
          pageComisiones={comisiones.pageComisiones}
          setPageComisiones={comisiones.setPageComisiones}
          pageSizeComisiones={comisiones.pageSizeComisiones}
          setPageSizeComisiones={comisiones.setPageSizeComisiones}
          onExportExcel={comisiones.exportComisionesExcel}
          onShowToast={onShowToast}
        />
      )}
    </section>
  );
};

export default ReportesModule;
