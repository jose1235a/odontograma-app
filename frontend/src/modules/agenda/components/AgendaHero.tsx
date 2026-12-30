import React from 'react';
import { Icon } from '../../../shared/components/Icon';
import { useTenant } from '../../../shared/context/TenantContext';

export interface AgendaHeroProps {
  activeTenantName?: string;
  consultoriosCount?: number;
  ocupacionPct?: number;
  totalPorConfirmar: number;
  fechaAgenda: string;
  onBulkReminders: () => void;
  onOpenCitasModule?: () => void;
  onShowToast?: (msg: string, type?: 'ok' | 'warn' | 'err') => void;
  onOpenNewCita: (prefill?: { doctorId?: string; hora?: string; fecha?: string }) => void;
}

export const AgendaHero: React.FC<AgendaHeroProps> = ({
  activeTenantName: _activeTenantName,
  consultoriosCount: _consultoriosCount,
  ocupacionPct: _ocupacionPct,
  totalPorConfirmar,
  fechaAgenda,
  onBulkReminders,
  onOpenCitasModule,
  onShowToast,
  onOpenNewCita,
}) => {
  const { activeTenant } = useTenant();

  return (
    <div className="agenda-hero">
      <div className="agenda-hero-main">
        <div className="agenda-hero-tag corp-hero-tag">
          <span className="dot-ok" />
          <span>{activeTenant.nombre}</span>
        </div>
        <h1 className="agenda-hero-title">
          Agenda y Programación de Citas — <span>Dental FJL</span>
        </h1>
        <p className="agenda-hero-desc">
          Planificación inteligente de sillones odontológicos, asignación de especialistas y trazabilidad de citas en tiempo real.
        </p>
      </div>

      <div className="agenda-hero-actions">
        {onOpenCitasModule && (
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={onOpenCitasModule}
            title="Ver el directorio y tabla completa de citas"
          >
            <Icon name="list" size="sm" />
            <span>Directorio de Citas</span>
          </button>
        )}

        <button
          type="button"
          className="btn btn-secondary btn-sm"
          onClick={() => onShowToast?.('Exportando cronograma del día a formato PDF...', 'ok')}
          title="Descargar cronograma del día en PDF"
        >
          <Icon name="file" size="sm" />
          <span>Exportar PDF</span>
        </button>

        <button
          type="button"
          className="btn btn-secondary btn-sm"
          onClick={() => onShowToast?.('Exportando citas y turnos del día a Excel...', 'ok')}
          title="Descargar turnos del día en Excel"
        >
          <Icon name="download" size="sm" />
          <span>Exportar Excel</span>
        </button>

        <button
          type="button"
          className="btn btn-primary"
          onClick={() => onOpenNewCita({ fecha: fechaAgenda })}
        >
          <Icon name="plus" size="sm" />
          <span>Programar Cita</span>
        </button>
      </div>
    </div>
  );
};

