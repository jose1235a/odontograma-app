import React from 'react';
import { Icon } from '../../../shared/components/Icon';
import { ViewType } from '../../../shared/components/Sidebar';
import { TenantClinic } from '../../../shared/context/TenantContext';
import { NextAppointmentItem } from '../types/dashboard.types';

interface DashboardAgendaFeedProps {
  nextAppointments: NextAppointmentItem[];
  activeTenant: TenantClinic;
  onNavigate: (view: ViewType) => void;
  onOpenNewCita: () => void;
  onOpenOdontograma?: (pacienteId: number) => void;
}

export const DashboardAgendaFeed: React.FC<DashboardAgendaFeedProps> = ({
  nextAppointments,
  activeTenant,
  onNavigate,
  onOpenNewCita,
  onOpenOdontograma,
}) => {
  return (
    <div className="corp-card">
      <div className="corp-card-head">
        <h3>
          <Icon name="clock" />
          <span>Programación de Turnos Clínicos de Hoy</span>
        </h3>
        <button
          className="btn btn-sm btn-secondary"
          onClick={() => onNavigate('agenda')}
        >
          <span>Ver agenda semanal</span>
          <Icon name="chevron-r" size="sm" />
        </button>
      </div>

      <div className="corp-agenda-list">
        {nextAppointments.length === 0 ? (
          <div style={{ padding: '36px 20px', textAlign: 'center', color: 'var(--text-muted)' }}>
            <Icon name="calendar" size="lg" style={{ opacity: 0.4, marginBottom: '8px' }} />
            <p style={{ margin: '0 0 12px 0', fontSize: '13.5px', fontWeight: 600 }}>
              No hay citas agendadas hoy en {activeTenant.nombreCorto || activeTenant.nombre}
            </p>
            <button
              type="button"
              className="btn btn-primary btn-sm"
              onClick={onOpenNewCita}
            >
              <Icon name="plus" size="sm" />
              <span>Programar Cita en esta Sede</span>
            </button>
          </div>
        ) : (
          nextAppointments.map((app, idx) => (
            <div
              key={idx}
              className={`corp-agenda-item ${app.isNext ? 'is-active-turn' : ''}`}
              onClick={() => {
                if (app.isNext && onOpenOdontograma) {
                  onOpenOdontograma(1);
                } else {
                  onNavigate('agenda');
                }
              }}
            >
              {/* 1. Cápsula Horaria */}
              <div className="agenda-time-capsule">
                <span className="time-val">{app.time}</span>
                <span className="time-period">{app.period}</span>
              </div>

              {/* 2. Avatar de Iniciales Multicolor */}
              <div className={`agenda-avatar avatar-${app.color}`}>
                {app.patient
                  .split(' ')
                  .filter(Boolean)
                  .map((n) => n[0])
                  .slice(0, 2)
                  .join('')}
              </div>

              {/* 3. Información del Paciente y Cita */}
              <div className="agenda-info-main">
                <div className="agenda-pat-header">
                  <span className="agenda-pat-name" title={app.patient}>
                    {app.patient}
                  </span>
                  <span className="agenda-hc-pill">{app.hc}</span>
                </div>
                <div className="agenda-meta-line">
                  <span className="treat-text" title={app.treat}>
                    <Icon name="tooth" size="sm" />
                    <span>{app.treat}</span>
                  </span>
                  <span className="meta-sep">•</span>
                  <span className="doc-text" title={app.doctor}>
                    {app.doctor}
                  </span>
                  <span className="meta-sep">•</span>
                  <span className="box-pill" title={app.box}>
                    {app.box.split('·')[0].trim()}
                  </span>
                </div>
              </div>

              {/* 4. Chip de Estado y Botón de Acción */}
              <div className="agenda-actions-col">
                {app.isNext ? (
                  <span className="agenda-status-chip is-live-chip" title="Paciente en turno inmediato">
                    <span className="live-dot-ping" />
                    <span>Turno Inmediato</span>
                  </span>
                ) : (
                  <span className={`agenda-status-chip ${app.badgeType}`}>
                    <span className="chip-dot" />
                    <span>{app.badge}</span>
                  </span>
                )}
                <button
                  className={`btn btn-sm ${app.isNext ? 'btn-primary' : 'btn-secondary'}`}
                  onClick={(e) => {
                    e.stopPropagation();
                    if (app.isNext) {
                      if (onOpenOdontograma) {
                        onOpenOdontograma(1);
                      } else {
                        onNavigate('pacientes');
                      }
                    } else {
                      onNavigate('pacientes');
                    }
                  }}
                >
                  {app.isNext ? (
                    <>
                      <span>Atender</span>
                      <Icon name="chevron-r" size="sm" />
                    </>
                  ) : (
                    <span>Ficha</span>
                  )}
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Pie de Agenda: Resumen Operativo y Enlace Directo */}
      <div className="corp-agenda-footer">
        <div className="agenda-footer-left">
          <span className="dot-pulse-green" />
          <span>
            <b>{nextAppointments.length} citas prioritarias</b> (Vista previa de hoy en {activeTenant.nombreCorto || activeTenant.nombre})
          </span>
        </div>
        <div className="agenda-footer-right">
          <span className="agenda-foot-stat">
            Sillones: <b>4/4 activos</b>
          </span>
          <button
            className="btn btn-sm btn-ghost"
            onClick={() => onNavigate('agenda')}
          >
            <span>Ver cronograma</span>
            <Icon name="chevron-r" size="sm" />
          </button>
        </div>
      </div>
    </div>
  );
};

