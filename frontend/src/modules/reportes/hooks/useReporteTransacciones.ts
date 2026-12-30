import { useState } from 'react';
import { DatePreset } from '../types/reportes.types';
import { ReporteItem, Tenant } from '../../../shared/types/dental.types';

export const useReporteTransacciones = (
  reportes: ReporteItem[],
  activeTenant: Tenant,
  onShowToast?: (msg: string) => void
) => {
  const [preset, setPreset] = useState<DatePreset>('todo');
  const [dateFrom, setDateFrom] = useState<string>('');
  const [dateTo, setDateTo] = useState<string>('');
  const [docFilter, setDocFilter] = useState<string>('todos');
  const [methodFilter, setMethodFilter] = useState<string>('todos');
  const [compFilterTx, setCompFilterTx] = useState<string>('todos');
  const [searchTx, setSearchTx] = useState<string>('');
  const [pageTx, setPageTx] = useState<number>(1);
  const [pageSizeTx, setPageSizeTx] = useState<number>(12);

  const applyPreset = (p: DatePreset) => {
    setPreset(p);
    setPageTx(1);
    switch (p) {
      case 'todo':
        setDateFrom('');
        setDateTo('');
        break;
      case 'hoy':
        setDateFrom('2026-10-24');
        setDateTo('2026-10-24');
        break;
      case 'esta-semana':
        setDateFrom('2026-10-19');
        setDateTo('2026-10-24');
        break;
      case 'semana-ant':
        setDateFrom('2026-10-12');
        setDateTo('2026-10-18');
        break;
      case 'este-mes':
        setDateFrom('2026-10-01');
        setDateTo('2026-10-31');
        break;
      case 'mes-ant':
        setDateFrom('2026-09-01');
        setDateTo('2026-09-30');
        break;
    }
  };

  const filteredTransacciones = reportes.filter((r) => {
    if (dateFrom && r.f < dateFrom) return false;
    if (dateTo && r.f > dateTo) return false;
    if (docFilter !== 'todos' && r.doc !== docFilter) return false;
    if (methodFilter !== 'todos' && r.met !== methodFilter) return false;
    if (compFilterTx !== 'todos' && !r.comp.toLowerCase().includes(compFilterTx.toLowerCase()))
      return false;
    if (searchTx) {
      const q = searchTx.toLowerCase();
      const matchPac = r.pac.toLowerCase().includes(q);
      const matchNro = r.nro.toLowerCase().includes(q);
      const matchCon = r.con.toLowerCase().includes(q);
      if (!matchPac && !matchNro && !matchCon) return false;
    }
    return true;
  });

  const totalRecaudado = filteredTransacciones.reduce((acc, r) => acc + r.m, 0);
  const numTransacciones = filteredTransacciones.length;
  const ticketPromedio = numTransacciones > 0 ? totalRecaudado / numTransacciones : 0;
  const totalDigital = filteredTransacciones
    .filter((r) => r.met !== 'Efectivo')
    .reduce((acc, r) => acc + r.m, 0);
  const pctDigital = totalRecaudado > 0 ? (totalDigital / totalRecaudado) * 100 : 0;
  const paginatedTransacciones = filteredTransacciones.slice(
    (pageTx - 1) * pageSizeTx,
    pageTx * pageSizeTx
  );

  const exportTransaccionesExcel = () => {
    const headers = [
      'Fecha',
      'Hora',
      'Comprobante',
      'Nro',
      'Paciente',
      'Concepto',
      'Doctor ID',
      'Metodo',
      'Estado',
      'Monto',
    ];
    const rows = filteredTransacciones.map((r) => [
      r.f,
      r.h,
      r.comp,
      r.nro,
      `"${r.pac.replace(/"/g, '""')}"`,
      `"${r.con.replace(/"/g, '""')}"`,
      r.doc,
      r.met,
      r.est,
      r.m.toFixed(2),
    ]);
    const csvContent =
      '\uFEFF' + [headers.join(','), ...rows.map((row) => row.join(','))].join('\r\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `Reporte_General_Pagos_${activeTenant.nombreCorto.replace(/\s+/g, '_')}.csv`;
    link.click();
    URL.revokeObjectURL(url);
    onShowToast?.('Reporte general de pagos exportado a Excel (.csv)');
  };

  return {
    preset,
    applyPreset,
    dateFrom,
    setDateFrom,
    dateTo,
    setDateTo,
    docFilter,
    setDocFilter,
    methodFilter,
    setMethodFilter,
    compFilterTx,
    setCompFilterTx,
    searchTx,
    setSearchTx,
    pageTx,
    setPageTx,
    pageSizeTx,
    setPageSizeTx,
    filteredTransacciones,
    paginatedTransacciones,
    totalRecaudado,
    numTransacciones,
    ticketPromedio,
    totalDigital,
    pctDigital,
    exportTransaccionesExcel,
  };
};

