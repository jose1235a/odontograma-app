import { useState } from 'react';
import { INITIAL_DEBTORS } from '../types/reportes.types';
import { Tenant } from '../../../shared/types/dental.types';

export const useReporteDeudores = (
  activeTenant: Tenant,
  onShowToast?: (msg: string) => void
) => {
  const [searchDeudor, setSearchDeudor] = useState<string>('');
  const [filtroMorosidad, setFiltroMorosidad] = useState<string>('todos');
  const [pageDeudores, setPageDeudores] = useState<number>(1);
  const [pageSizeDeudores, setPageSizeDeudores] = useState<number>(12);

  const filteredDeudores = INITIAL_DEBTORS.filter((d) => {
    if (filtroMorosidad !== 'todos') {
      if (filtroMorosidad === 'al-dia' && d.nivel !== 'al-dia') return false;
      if (filtroMorosidad === 'por-vencer' && d.nivel !== 'por-vencer') return false;
      if (filtroMorosidad === 'moroso' && d.nivel !== 'moroso') return false;
    }
    if (searchDeudor) {
      const q = searchDeudor.toLowerCase();
      const matchNom = d.nombre.toLowerCase().includes(q);
      const matchDoc = d.doc.toLowerCase().includes(q);
      const matchTrat = d.tratamiento.toLowerCase().includes(q);
      if (!matchNom && !matchDoc && !matchTrat) return false;
    }
    return true;
  });

  const totalCarteraPendiente = filteredDeudores.reduce((acc, d) => acc + d.saldoPendiente, 0);
  const totalPresupuestadoDeudores = filteredDeudores.reduce(
    (acc, d) => acc + d.presupuestoTotal,
    0
  );
  const totalAbonadoDeudores = filteredDeudores.reduce((acc, d) => acc + d.abonoAcumulado, 0);
  const pctRecuperado =
    totalPresupuestadoDeudores > 0
      ? (totalAbonadoDeudores / totalPresupuestadoDeudores) * 100
      : 0;
  const numDeudores = filteredDeudores.filter((d) => d.saldoPendiente > 0).length;
  const paginatedDeudores = filteredDeudores.slice(
    (pageDeudores - 1) * pageSizeDeudores,
    pageDeudores * pageSizeDeudores
  );

  const exportDeudoresExcel = () => {
    const headers = [
      'Paciente',
      'DNI',
      'Telefono',
      'Tratamiento',
      'Presupuesto Total',
      'Abono Acumulado',
      'Saldo Pendiente',
      '% Cubierto',
      'Dias Atraso',
      'Nivel',
    ];
    const rows = filteredDeudores.map((d) => [
      `"${d.nombre.replace(/"/g, '""')}"`,
      d.doc,
      d.tel,
      `"${d.tratamiento.replace(/"/g, '""')}"`,
      d.presupuestoTotal.toFixed(2),
      d.abonoAcumulado.toFixed(2),
      d.saldoPendiente.toFixed(2),
      d.porcentajeCubierto.toFixed(1) + '%',
      d.diasAtraso,
      d.nivel,
    ]);
    const csvContent =
      '\uFEFF' + [headers.join(','), ...rows.map((row) => row.join(','))].join('\r\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `Cartera_Cuentas_Por_Cobrar_${activeTenant.nombreCorto.replace(/\s+/g, '_')}.csv`;
    link.click();
    URL.revokeObjectURL(url);
    onShowToast?.('Cartera de deudores exportada a Excel');
  };

  return {
    searchDeudor,
    setSearchDeudor,
    filtroMorosidad,
    setFiltroMorosidad,
    pageDeudores,
    setPageDeudores,
    pageSizeDeudores,
    setPageSizeDeudores,
    filteredDeudores,
    paginatedDeudores,
    totalCarteraPendiente,
    numDeudores,
    pctRecuperado,
    exportDeudoresExcel,
  };
};

