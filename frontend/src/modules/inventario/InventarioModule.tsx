import React, { useState, useMemo } from 'react';
import { Insumo } from '../../shared/types/dental.types';
import { useTenant } from '../../shared/context/TenantContext';
import './InventarioModule.css';

import { InventarioModuleProps } from './types/inventario.types';
import { InventarioHero } from './components/InventarioHero';
import { InventarioKPIs } from './components/InventarioKPIs';
import { InventarioToolbar } from './components/InventarioToolbar';
import { InventarioTable } from './components/InventarioTable';
import { ModalAjusteStock } from './modals/ModalAjusteStock';

export type { InventarioModuleProps };

export const InventarioModule: React.FC<InventarioModuleProps> = ({
  insumos,
  onOpenNewInsumo,
  onPedirStock,
  onAjustarStock,
}) => {
  const { tenants, activeTenant } = useTenant();
  const [search, setSearch] = useState('');
  const [catFilter, setCatFilter] = useState('todos');
  const [selectedSedeId, setSelectedSedeId] = useState<string>('activa');
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(12);

  // Estado del Modal de Ajuste Rápido de Stock / Kárdex
  const [ajusteModalItem, setAjusteModalItem] = useState<Insumo | null>(null);
  const [cantidadAjuste, setCantidadAjuste] = useState<number>(10);
  const [motivoAjuste, setMotivoAjuste] = useState<string>('Compra a Proveedor');

  const effectiveSedeId = selectedSedeId === 'activa' ? activeTenant.id : selectedSedeId;
  const isAllSedes = selectedSedeId === 'todas';

  const categories = Array.from(new Set(insumos.map((i) => i.categoria)));

  const handleOpenAjuste = (item: Insumo) => {
    setAjusteModalItem(item);
    setCantidadAjuste(10);
    setMotivoAjuste('Compra a Proveedor');
  };

  const stockResultante = useMemo(() => {
    if (!ajusteModalItem) return 0;
    const qty = Math.max(0, Number(cantidadAjuste) || 0);
    return ajusteModalItem.stockActual + qty;
  }, [ajusteModalItem, cantidadAjuste]);

  const estadoResultante = useMemo(() => {
    if (!ajusteModalItem) return 'Normal';
    const min = ajusteModalItem.stockMinimo;
    if (stockResultante <= Math.max(1, Math.floor(min * 0.25))) return 'Crítico';
    if (stockResultante <= min) return 'Bajo';
    return 'Normal';
  }, [ajusteModalItem, stockResultante]);

  const handleConfirmAjuste = (e: React.FormEvent) => {
    e.preventDefault();
    if (!ajusteModalItem) return;

    const delta = Math.max(0, Number(cantidadAjuste) || 0);
    if (delta !== 0 && onAjustarStock) {
      onAjustarStock(ajusteModalItem.id, delta);
    }
    setAjusteModalItem(null);
  };

  // Insumos tal como están almacenados en la base de datos (Tablas Productos e Inventario)
  const processedInsumos = useMemo(() => {
    return insumos.map((i) => {
      const stock = i.stockActual;
      const min = i.stockMinimo;
      const estado: 'Normal' | 'Bajo' | 'Crítico' =
        stock <= Math.max(1, Math.floor(min * 0.25))
          ? 'Crítico'
          : stock <= min
            ? 'Bajo'
            : 'Normal';

      return {
        ...i,
        estado,
      };
    });
  }, [insumos]);

  const filteredInsumos = processedInsumos.filter((i) => {
    if (search.trim() && !i.nombre.toLowerCase().includes(search.toLowerCase())) return false;
    if (catFilter !== 'todos' && i.categoria !== catFilter) return false;
    return true;
  });

  const paginatedInsumos = useMemo(() => {
    const start = (currentPage - 1) * pageSize;
    return filteredInsumos.slice(start, start + pageSize);
  }, [filteredInsumos, currentPage, pageSize]);

  const countCriticos = processedInsumos.filter((i) => i.estado === 'Crítico').length;
  const countBajos = processedInsumos.filter((i) => i.estado === 'Bajo').length;
  const countNormal = processedInsumos.filter((i) => i.estado === 'Normal').length;

  const currentSedeNombre = isAllSedes
    ? 'Todas las Sedes (Consolidado)'
    : tenants.find((t) => t.id === effectiveSedeId)?.nombre || activeTenant.nombre;

  return (
    <section className="inventario-module">
      <InventarioHero
        currentSedeNombre={currentSedeNombre}
        countNormal={countNormal}
        countCriticos={countCriticos}
        onPedirStock={() => onPedirStock()}
        onOpenNewInsumo={onOpenNewInsumo}
      />

      <InventarioKPIs
        totalInsumos={insumos.length}
        countCriticos={countCriticos}
        countBajos={countBajos}
        countNormal={countNormal}
        isAllSedes={isAllSedes}
        sedeNombreCorto={activeTenant.nombreCorto}
      />

      <InventarioToolbar
        search={search}
        setSearch={setSearch}
        selectedSedeId={selectedSedeId}
        setSelectedSedeId={setSelectedSedeId}
        activeTenantNombreCorto={activeTenant.nombreCorto}
        tenants={tenants}
        catFilter={catFilter}
        setCatFilter={setCatFilter}
        categories={categories}
      />

      <InventarioTable
        paginatedInsumos={paginatedInsumos}
        totalFilteredCount={filteredInsumos.length}
        currentPage={currentPage}
        pageSize={pageSize}
        setCurrentPage={setCurrentPage}
        setPageSize={setPageSize}
        onOpenAjuste={handleOpenAjuste}
      />

      <ModalAjusteStock
        item={ajusteModalItem}
        onClose={() => setAjusteModalItem(null)}
        cantidadAjuste={cantidadAjuste}
        setCantidadAjuste={setCantidadAjuste}
        motivoAjuste={motivoAjuste}
        setMotivoAjuste={setMotivoAjuste}
        stockResultante={stockResultante}
        estadoResultante={estadoResultante}
        onConfirmAjuste={handleConfirmAjuste}
      />
    </section>
  );
};
