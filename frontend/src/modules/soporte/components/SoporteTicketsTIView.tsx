import React from 'react';
import { Icon } from '../../../shared/components/Icon';
import { TicketSoporte } from '../types/soporte.types';

interface SoporteTicketsTIViewProps {
  filteredTickets: TicketSoporte[];
}

export const SoporteTicketsTIView: React.FC<SoporteTicketsTIViewProps> = ({
  filteredTickets,
}) => {
  return (
    <div className="soporte-grid">
      <div className="card">
        <div className="card-head">
          <h3>
            <Icon name="clipboard" />
            <span>Tickets de Soporte TI Registrados por tu Clínica</span>
          </h3>
          <span className="sub">{filteredTickets.length} solicitudes</span>
        </div>

        <div>
          {filteredTickets.length === 0 ? (
            <div style={{ padding: '36px', textAlign: 'center', color: 'var(--text-muted)' }}>
              No se encontraron tickets con el criterio seleccionado.
            </div>
          ) : (
            filteredTickets.map((t) => (
              <div key={t.id} className="ticket-item">
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '8px',
                      flexWrap: 'wrap',
                    }}
                  >
                    <span className="ticket-code">{t.id}</span>
                    <span
                      className={`badge ${
                        t.prioridad === 'Crítica'
                          ? 'danger'
                          : t.prioridad === 'Alta'
                          ? 'warn'
                          : 'info'
                      }`}
                    >
                      {t.prioridad}
                    </span>
                    <span className="tag" style={{ fontSize: '10.5px', padding: '1px 6px' }}>
                      {t.categoria}
                    </span>
                  </div>
                  <div className="ticket-title">{t.asunto}</div>
                  <p
                    style={{
                      fontSize: '12.5px',
                      color: 'var(--text-soft)',
                      margin: '4px 0 8px',
                      lineHeight: 1.45,
                    }}
                  >
                    {t.detalle}
                  </p>
                  {t.respuestaTecnica && (
                    <div
                      style={{
                        background: 'var(--surface-2)',
                        padding: '8px 12px',
                        borderRadius: '4px',
                        borderLeft: '3px solid var(--primary)',
                        fontSize: '12px',
                        color: 'var(--text)',
                        marginBottom: '8px',
                      }}
                    >
                      <b>Respuesta Técnica de Ingeniería:</b> {t.respuestaTecnica}
                    </div>
                  )}
                  <div className="ticket-meta">
                    <span>Solicitante: <b>{t.solicitante}</b></span>
                    <span>·</span>
                    <span>
                      {t.fecha} a las {t.hora} hrs
                    </span>
                  </div>
                </div>

                <div
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'flex-end',
                    gap: '8px',
                  }}
                >
                  <span
                    className={`badge ${
                      t.estado === 'Resuelto'
                        ? 'ok'
                        : t.estado === 'En Proceso'
                        ? 'info'
                        : 'warn'
                    }`}
                  >
                    {t.estado}
                  </span>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Columna Derecha TI: Canales Oficiales B2B y Diagnóstico de Plataforma */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
        <div className="card">
          <div className="card-head">
            <h3>
              <Icon name="phone" />
              <span>Canales Oficiales de Soporte B2B</span>
            </h3>
          </div>
          <div className="card-body">
            <div className="contact-card-box">
              <div className="contact-channel-row">
                <Icon name="mail" style={{ color: 'var(--primary)' }} />
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: '13px', fontWeight: 700, color: 'var(--text)' }}>
                    Mesa de Ayuda & Ingeniería de Software
                  </div>
                  <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>
                    soporte@dentalfjl.pe
                  </div>
                </div>
              </div>

              <div className="contact-channel-row">
                <Icon name="phone" style={{ color: 'var(--primary-2)' }} />
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: '13px', fontWeight: 700, color: 'var(--text)' }}>
                    Central Telefónica Dental FJL
                  </div>
                  <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>
                    (01) 445 8890 — Anexo 4 (Soporte Técnico)
                  </div>
                </div>
              </div>

              <div className="contact-channel-row">
                <Icon name="clock" style={{ color: 'var(--text-soft)' }} />
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: '13px', fontWeight: 700, color: 'var(--text)' }}>
                    Horario de Soporte Empresarial
                  </div>
                  <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>
                    Lunes a Sábado: 07:30 - 20:30 hrs
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="card-head">
            <h3>
              <Icon name="shield" />
              <span>Diagnóstico de la Plataforma SaaS</span>
            </h3>
            <span className="badge ok">100% Operativo</span>
          </div>
          <div className="card-body">
            <div className="service-health-list">
              <div className="service-health-item">
                <div className="service-health-name">
                  <span className="live-dot" />
                  <span>API de Servicios Clínicos & Odontograma</span>
                </div>
                <span
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '11px',
                    color: 'var(--text-muted)',
                  }}
                >
                  Activo · 38ms
                </span>
              </div>
              <div className="service-health-item">
                <div className="service-health-name">
                  <span className="live-dot" />
                  <span>Base de Datos Multi-Tenant PostgreSQL</span>
                </div>
                <span
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '11px',
                    color: 'var(--text-muted)',
                  }}
                >
                  Activo · 12ms
                </span>
              </div>
              <div className="service-health-item">
                <div className="service-health-name">
                  <span className="live-dot" />
                  <span>Respaldo Automático en Nube</span>
                </div>
                <span style={{ fontSize: '11px', color: 'var(--text-muted)' }}>Hoy 03:00 AM</span>
              </div>
              <div className="service-health-item">
                <div className="service-health-name">
                  <span className="live-dot" />
                  <span>Certificado SSL y Cifrado de Datos</span>
                </div>
                <span style={{ fontSize: '11px', color: 'var(--text-muted)' }}>
                  Válido hasta Dic 2027
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
