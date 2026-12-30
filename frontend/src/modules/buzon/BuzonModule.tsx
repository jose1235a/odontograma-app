import React, { useState } from 'react';
import { NewAlertaTiendaModal } from './NewAlertaTiendaModal';
import { NewComunicadoDevModal } from './NewComunicadoDevModal';
import './BuzonModule.css';

import { BuzonModuleProps } from './types/buzon.types';
import { BuzonHero } from './components/BuzonHero';
import { BuzonNavTabs } from './components/BuzonNavTabs';
import { TabBuzonTiendas } from './tabs/TabBuzonTiendas';
import { TabBuzonPlataforma } from './tabs/TabBuzonPlataforma';

export type { BuzonModuleProps };

export const BuzonModule: React.FC<BuzonModuleProps> = ({
  alertasTiendas,
  comunicadosPlataforma,
  onToggleConfirmacionAlerta,
  onArchivarAlerta,
  onToggleLeidoComunicado,
  onCrearAlertaTienda,
  onLanzarComunicadoDev,
  onShowToast,
}) => {
  // Pestaña principal de los 2 buzones
  const [activeTab, setActiveTab] = useState<'tiendas' | 'plataforma'>('tiendas');

  // Filtros Buzón 1 (Tiendas)
  const [sedeFilter, setSedeFilter] = useState<string>('todas');
  const [catFilter, setCatFilter] = useState<string>('todas');
  const [prioridadFilter, setPrioridadFilter] = useState<string>('todas');
  const [searchTiendas, setSearchTiendas] = useState<string>('');

  // Filtros Buzón 2 (Plataforma)
  const [tipoDevFilter, setTipoDevFilter] = useState<string>('todos');
  const [expandedDevId, setExpandedDevId] = useState<string | null>(null);

  // Modales
  const [isNewAlertaOpen, setIsNewAlertaOpen] = useState(false);
  const [isNewDevOpen, setIsNewDevOpen] = useState(false);

  // Estadísticas rápidas
  const countAlertasActivas = alertasTiendas.filter((a) => a.estado === 'activa').length;
  const countAlertasCriticas = alertasTiendas.filter((a) => a.prioridad === 'critica' && a.estado === 'activa').length;
  const countDevNoLeidos = comunicadosPlataforma.filter((c) => !c.leido).length;

  // Filtrado de Alertas a Tiendas
  const filteredAlertas = alertasTiendas.filter((a) => {
    if (a.estado === 'archivada') return false;
    if (sedeFilter !== 'todas') {
      if (sedeFilter === 'general' && a.sucursalId !== null) return false;
      if (sedeFilter !== 'general' && a.sucursalNombre !== sedeFilter && a.sucursalId !== null) return false;
    }
    if (catFilter !== 'todas' && a.categoria !== catFilter) return false;
    if (prioridadFilter !== 'todas' && a.prioridad !== prioridadFilter) return false;
    if (searchTiendas.trim()) {
      const q = searchTiendas.toLowerCase();
      const match = a.titulo.toLowerCase().includes(q) || a.mensaje.toLowerCase().includes(q) || a.autor.toLowerCase().includes(q);
      if (!match) return false;
    }
    return true;
  });

  // Filtrado de Comunicados de Plataforma
  const filteredComunicados = comunicadosPlataforma.filter((c) => {
    if (tipoDevFilter !== 'todos' && c.tipo !== tipoDevFilter) return false;
    return true;
  });

  return (
    <section className="buzon-module">
      <BuzonHero
        countAlertasActivas={countAlertasActivas}
        countAlertasCriticas={countAlertasCriticas}
        countDevNoLeidos={countDevNoLeidos}
        onOpenNewDev={() => setIsNewDevOpen(true)}
        onOpenNewAlerta={() => setIsNewAlertaOpen(true)}
      />

      <BuzonNavTabs
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        countAlertasActivas={countAlertasActivas}
        countDevNoLeidos={countDevNoLeidos}
      />

      {activeTab === 'tiendas' && (
        <TabBuzonTiendas
          searchTiendas={searchTiendas}
          setSearchTiendas={setSearchTiendas}
          sedeFilter={sedeFilter}
          setSedeFilter={setSedeFilter}
          catFilter={catFilter}
          setCatFilter={setCatFilter}
          prioridadFilter={prioridadFilter}
          setPrioridadFilter={setPrioridadFilter}
          filteredAlertas={filteredAlertas}
          onArchivarAlerta={onArchivarAlerta}
          onToggleConfirmacionAlerta={onToggleConfirmacionAlerta}
          onShowToast={onShowToast}
        />
      )}

      {activeTab === 'plataforma' && (
        <TabBuzonPlataforma
          tipoDevFilter={tipoDevFilter}
          setTipoDevFilter={setTipoDevFilter}
          filteredComunicados={filteredComunicados}
          expandedDevId={expandedDevId}
          setExpandedDevId={setExpandedDevId}
          onToggleLeidoComunicado={onToggleLeidoComunicado}
          onShowToast={onShowToast}
        />
      )}

      <NewAlertaTiendaModal
        isOpen={isNewAlertaOpen}
        onClose={() => setIsNewAlertaOpen(false)}
        onSubmit={(alerta) => {
          onCrearAlertaTienda(alerta);
          onShowToast?.(`Alerta publicada con éxito para: ${alerta.sucursalNombre}`, 'ok');
        }}
      />

      <NewComunicadoDevModal
        isOpen={isNewDevOpen}
        onClose={() => setIsNewDevOpen(false)}
        onSubmit={(comunicado) => {
          onLanzarComunicadoDev(comunicado);
          onShowToast?.(`Comunicado técnico ${comunicado.versionSoftware || ''} despachado a todos los tenants`, 'ok');
        }}
      />
    </section>
  );
};
