import { useState } from 'react';
import { ReporteItem, Tenant } from '../../../shared/types/dental.types';

export const useReporteSunat = (
  reportes: ReporteItem[],
  activeTenant: Tenant,
  onShowToast?: (msg: string) => void
) => {
  const [tipoCpeFilter, setTipoCpeFilter] = useState<string>('todos');
  const [estadoSunatFilter, setEstadoSunatFilter] = useState<string>('todos');
  const [searchSunat, setSearchSunat] = useState<string>('');
  const [pageSunat, setPageSunat] = useState<number>(1);
  const [pageSizeSunat, setPageSizeSunat] = useState<number>(12);

  const filteredSunat = reportes.filter((r) => {
    if (tipoCpeFilter !== 'todos') {
      if (
        tipoCpeFilter === 'boleta' &&
        !r.nro.startsWith('B') &&
        !r.comp.toLowerCase().includes('boleta')
      )
        return false;
      if (
        tipoCpeFilter === 'factura' &&
        !r.nro.startsWith('F') &&
        !r.comp.toLowerCase().includes('factura')
      )
        return false;
      if (
        tipoCpeFilter === 'recibo' &&
        !r.nro.startsWith('REC') &&
        !r.comp.toLowerCase().includes('recibo')
      )
        return false;
    }
    if (estadoSunatFilter !== 'todos') {
      const estado = r.estado_sunat || 'Aceptado por SUNAT';
      if (estado !== estadoSunatFilter) return false;
    }
    if (searchSunat) {
      const q = searchSunat.toLowerCase();
      const matchNro = r.nro.toLowerCase().includes(q);
      const matchPac = r.pac.toLowerCase().includes(q);
      const matchRuc = r.ruc_cliente?.toLowerCase().includes(q);
      const matchRazon = r.razon_social?.toLowerCase().includes(q);
      if (!matchNro && !matchPac && !matchRuc && !matchRazon) return false;
    }
    return true;
  });

  const totalFacturadoSunat = filteredSunat.reduce((acc, r) => acc + r.m, 0);
  const boletasCount = filteredSunat.filter(
    (r) => r.nro.startsWith('B') || r.comp.includes('Boleta')
  ).length;
  const facturasCount = filteredSunat.filter(
    (r) => r.nro.startsWith('F') || r.comp.includes('Factura')
  ).length;
  const paginatedSunat = filteredSunat.slice(
    (pageSunat - 1) * pageSizeSunat,
    pageSunat * pageSizeSunat
  );

  const exportSunatExcel = () => {
    const headers = [
      'Fecha Emision',
      'Hora',
      'Tipo CPE',
      'Serie y Numero',
      'DNI / RUC',
      'Receptor / Razon Social',
      'Base Imponible',
      'IGV (18%)',
      'Total CPE',
      'Hash CPE',
      'Estado SUNAT',
    ];
    const rows = filteredSunat.map((r) => {
      const base = r.m / 1.18;
      const igv = r.m - base;
      return [
        r.f,
        r.h,
        r.comp,
        r.nro,
        r.ruc_cliente || '00000000',
        `"${(r.razon_social || r.pac).replace(/"/g, '""')}"`,
        base.toFixed(2),
        igv.toFixed(2),
        r.m.toFixed(2),
        r.hash_cpe || '9a4f21b7c89e2',
        r.estado_sunat || 'Aceptado por SUNAT',
      ];
    });
    const csvContent =
      '\uFEFF' + [headers.join(','), ...rows.map((row) => row.join(','))].join('\r\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `Registro_Ventas_SUNAT_${activeTenant.nombreCorto.replace(/\s+/g, '_')}.csv`;
    link.click();
    URL.revokeObjectURL(url);
    onShowToast?.('Registro de ventas SUNAT exportado en formato oficial');
  };

  return {
    tipoCpeFilter,
    setTipoCpeFilter,
    estadoSunatFilter,
    setEstadoSunatFilter,
    searchSunat,
    setSearchSunat,
    pageSunat,
    setPageSunat,
    pageSizeSunat,
    setPageSizeSunat,
    filteredSunat,
    paginatedSunat,
    totalFacturadoSunat,
    boletasCount,
    facturasCount,
    exportSunatExcel,
  };
};

