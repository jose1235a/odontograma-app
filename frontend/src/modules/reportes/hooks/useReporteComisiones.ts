import { useState } from 'react';
import { ComisionItem } from '../types/reportes.types';
import { Doctor, ReporteItem, Tenant } from '../../../shared/types/dental.types';

export const useReporteComisiones = (
  doctors: Doctor[],
  reportes: ReporteItem[],
  activeTenant: Tenant,
  onShowToast?: (msg: string) => void
) => {
  const [periodoComisiones, setPeriodoComisiones] = useState<string>('Octubre 2026');
  const [pageComisiones, setPageComisiones] = useState<number>(1);
  const [pageSizeComisiones, setPageSizeComisiones] = useState<number>(12);

  const comisionesList: ComisionItem[] = doctors.map((doc) => {
    const txsDoc = reportes.filter((r) => r.doc === doc.id || r.doc === doc.nombre);
    const produccionBruta = txsDoc.reduce((acc, r) => acc + r.m, 0);
    const pctComision = doc.porcentaje_comision !== undefined ? doc.porcentaje_comision : 45;
    const comisionNeta = produccionBruta * (pctComision / 100);
    return {
      id: doc.id,
      nombre: doc.nombre,
      cop: doc.cop,
      esp: doc.esp,
      atencionesCount: txsDoc.length,
      produccionBruta,
      pctComision,
      comisionNeta,
      estado: produccionBruta > 0 ? 'Listo para Liquidar' : 'Sin Producción',
    };
  });

  const totalProduccionClinica = comisionesList.reduce((acc, c) => acc + c.produccionBruta, 0);
  const totalComisionesALiquidar = comisionesList.reduce((acc, c) => acc + c.comisionNeta, 0);
  const paginatedComisiones = comisionesList.slice(
    (pageComisiones - 1) * pageSizeComisiones,
    pageComisiones * pageSizeComisiones
  );

  const exportComisionesExcel = () => {
    const headers = [
      'Doctor',
      'COP',
      'Especialidad',
      'Atenciones',
      'Produccion Bruta (S/.)',
      '% Comision',
      'Comision Neta a Pagar (S/.)',
      'Estado',
    ];
    const rows = comisionesList.map((c) => [
      `"${c.nombre.replace(/"/g, '""')}"`,
      c.cop,
      `"${c.esp.replace(/"/g, '""')}"`,
      c.atencionesCount,
      c.produccionBruta.toFixed(2),
      c.pctComision + '%',
      c.comisionNeta.toFixed(2),
      c.estado,
    ]);
    const csvContent =
      '\uFEFF' + [headers.join(','), ...rows.map((row) => row.join(','))].join('\r\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `Liquidacion_Comisiones_${activeTenant.nombreCorto.replace(/\s+/g, '_')}_${periodoComisiones.replace(/\s+/g, '_')}.csv`;
    link.click();
    URL.revokeObjectURL(url);
    onShowToast?.('Liquidación de comisiones médicas exportada');
  };

  return {
    periodoComisiones,
    setPeriodoComisiones,
    pageComisiones,
    setPageComisiones,
    pageSizeComisiones,
    setPageSizeComisiones,
    comisionesList,
    paginatedComisiones,
    totalProduccionClinica,
    totalComisionesALiquidar,
    exportComisionesExcel,
  };
};

