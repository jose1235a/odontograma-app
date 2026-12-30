import React from 'react';
import { Icon } from '../../../shared/components/Icon';
import { useTenant } from '../../../shared/context/TenantContext';

interface SoporteClinicaHeroProps {
  onOpenModalTi: () => void;
  onOpenLibroReclamaciones?: () => void;
  abiertosCount: number;
  resueltosCount: number;
}

export const SoporteClinicaHero: React.FC<SoporteClinicaHeroProps> = ({
  onOpenModalTi,
  onOpenLibroReclamaciones,
  abiertosCount,
  resueltosCount,
}) => {
  const { activeTenant } = useTenant();

  return (
    <>
      {/* Banner Principal de Soporte B2B */}
      <div className="module-banner">
        <div className="module-banner-content">
          <div className="module-banner-badge">
            <span className="hero-pulse" />
            <span>{activeTenant.nombre}</span>
          </div>
          <h1 className="module-banner-title">
            <Icon name="headset" size="lg" style={{ color: 'var(--primary-2)' }} />
            <span>Centro de Soporte Técnico — Dental FJL</span>
          </h1>
          <p className="module-banner-desc">
            Canal de ingeniería exclusivo para la empresa y clínica contratante. Reporta incidencias de software, solicita asistencia técnica, audita respaldos y gestiona la infraestructura de tu sede.
          </p>
        </div>

        <div className="module-banner-actions" style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
          {onOpenLibroReclamaciones && (
            <button
              type="button"
              className="btn btn-secondary"
              onClick={onOpenLibroReclamaciones}
              title="Libro de Reclamaciones Virtual B2B obligatorio (D.S. N° 011-2011-PCM)"
            >
              <Icon name="book" size="sm" />
              <span>Libro de Reclamaciones B2B</span>
            </button>
          )}
          <button className="btn btn-primary" onClick={onOpenModalTi}>
            <Icon name="plus" size="sm" />
            <span>+ Nuevo Ticket de Soporte TI</span>
          </button>
        </div>
      </div>

      {/* 4 KPIs de Infraestructura y Soporte de la Clínica */}
      <div className="grid g4">
        <div className="card kpi">
          <div className="kpi-ic warn">
            <Icon name="clock" size="lg" />
          </div>
          <div className="kpi-details">
            <div className="v">{abiertosCount}</div>
            <div className="l">Tickets en Proceso</div>
            <div className="t up">Atención por ingeniería</div>
          </div>
        </div>

        <div className="card kpi">
          <div className="kpi-ic ok">
            <Icon name="check" size="lg" />
          </div>
          <div className="kpi-details">
            <div className="v">{resueltosCount}</div>
            <div className="l">Tickets Resueltos</div>
            <div className="t up">Solucionados con éxito</div>
          </div>
        </div>

        <div className="card kpi">
          <div className="kpi-ic">
            <Icon name="shield" size="lg" />
          </div>
          <div className="kpi-details">
            <div className="v">&lt; 15 min</div>
            <div className="l">SLA de Respuesta TI</div>
            <div className="t up">Mesa de ayuda directa</div>
          </div>
        </div>

        <div className="card kpi">
          <div className="kpi-ic">
            <Icon name="activity" size="lg" />
          </div>
          <div className="kpi-details">
            <div className="v">99.9%</div>
            <div className="l">Disponibilidad Cloud</div>
            <div className="t up">Servidores en la nube</div>
          </div>
        </div>
      </div>
    </>
  );
};
