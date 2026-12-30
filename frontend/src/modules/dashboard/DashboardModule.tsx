import React, { useState, useMemo } from 'react';
import { TareaInterna } from '../../shared/types/dental.types';
import { useTenant } from '../../shared/context/TenantContext';
import { INITIAL_TAREAS } from '../../shared/data/mockData';
import './DashboardModule.css';

import {
  DashboardModuleProps,
  WeekPatientData,
  NextAppointmentItem,
} from './types/dashboard.types';
import { DashboardHero } from './components/DashboardHero';
import { DashboardQuickActions } from './components/DashboardQuickActions';
import { DashboardKPIs } from './components/DashboardKPIs';
import { DashboardAgendaFeed } from './components/DashboardAgendaFeed';
import { DashboardActivityTasks } from './components/DashboardActivityTasks';
import { DashboardStockAlerts } from './components/DashboardStockAlerts';
import { DashboardFooter } from './components/DashboardFooter';

export type { DashboardModuleProps };

export const DashboardModule: React.FC<DashboardModuleProps> = ({
  onNavigate,
  onOpenOdontograma,
  insumos,
  citas,
  doctors,
  onPedirStock,
  onOpenNewCita,
  onOpenTerms,
}) => {
  const { activeTenant } = useTenant();
  const [slide, setSlide] = useState<'atenciones' | 'tareas'>('atenciones');
  const [chartMode, setChartMode] = useState<'pacientes' | 'ingresos'>('pacientes');
  const [tareas, setTareas] = useState<TareaInterna[]>(INITIAL_TAREAS);

  // Filtrar citas dinámicamente por la sede activa
  const activeTenantCitas = useMemo(() => {
    if (!citas || citas.length === 0) return [];
    return citas.filter((c) => {
      const citaTenant = c.tenantId || 'TENANT-001';
      return citaTenant === activeTenant.id;
    });
  }, [citas, activeTenant.id]);

  const confirmadasCount = activeTenantCitas.filter((c) => c.estado === 'Confirmada').length;
  const pendientesCount = activeTenantCitas.filter((c) => c.estado === 'Por confirmar').length;

  const weekPatients: WeekPatientData[] = [
    { day: 'Lun', count: 14, money: 3200, height: 64 },
    { day: 'Mar', count: 18, money: 4850, height: 82 },
    { day: 'Mié', count: 12, money: 2900, height: 55 },
    { day: 'Jue', count: 22, money: 6100, height: 100, isPeak: true },
    { day: 'Vie', count: 16, money: 4300, height: 73 },
    { day: 'Sáb', count: 9, money: 2150, height: 41 },
    { day: 'Dom', count: 2, money: 600, height: 14 },
  ];

  const nextAppointments: NextAppointmentItem[] = useMemo(() => {
    if (activeTenantCitas.length === 0) return [];
    return activeTenantCitas.slice(0, 6).map((c, idx) => {
      const hourNum = parseInt(c.hora.split(':')[0]) || 9;
      const docObj = doctors?.find((d) => d.id === c.doctor);
      return {
        time: c.hora,
        period: hourNum >= 12 ? 'PM' : 'AM',
        patient: c.paciente,
        hc: c.hc,
        treat: c.tratamiento,
        doctor: docObj?.nombre || c.doctor,
        box: c.box,
        badge: c.estado,
        badgeType: c.estado === 'Confirmada' ? 'ok' : c.estado === 'Por confirmar' ? 'warn' : 'info',
        isNext: idx === 0,
        color: idx % 3 === 0 ? 'blue' : idx % 3 === 1 ? 'emerald' : 'purple',
      };
    });
  }, [activeTenantCitas, doctors]);

  return (
    <section className="dashboard-module">
      {/* 1. Cabecera Ejecutiva */}
      <DashboardHero
        activeTenant={activeTenant}
        activeTenantCitasCount={activeTenantCitas.length}
        onOpenNewCita={onOpenNewCita}
        onNavigate={onNavigate}
        onOpenOdontograma={onOpenOdontograma}
      />

      {/* 2. Accesos Rápidos */}
      <DashboardQuickActions
        onOpenNewCita={onOpenNewCita}
        onNavigate={onNavigate}
      />

      {/* 3. KPIs Operativos Clínicos */}
      <DashboardKPIs
        onNavigate={onNavigate}
        activeTenantCitasCount={activeTenantCitas.length}
        confirmadasCount={confirmadasCount}
        pendientesCount={pendientesCount}
        activeTenant={activeTenant}
      />

      {/* 4. Cuadro Principal: Agenda y Operaciones */}
      <div className="corp-main-grid">
        <DashboardAgendaFeed
          nextAppointments={nextAppointments}
          activeTenant={activeTenant}
          onNavigate={onNavigate}
          onOpenNewCita={onOpenNewCita}
          onOpenOdontograma={onOpenOdontograma}
        />

        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <DashboardActivityTasks
            slide={slide}
            setSlide={setSlide}
            chartMode={chartMode}
            setChartMode={setChartMode}
            weekPatients={weekPatients}
            tareas={tareas}
            setTareas={setTareas}
          />

          <DashboardStockAlerts
            insumos={insumos}
            onNavigate={onNavigate}
            onPedirStock={onPedirStock}
          />
        </div>
      </div>

      {/* 5. Pie Institucional */}
      <DashboardFooter onOpenTerms={onOpenTerms} />
    </section>
  );
};
