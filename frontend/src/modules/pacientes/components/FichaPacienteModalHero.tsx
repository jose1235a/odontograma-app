import React from 'react';
import { Icon } from '../../../shared/components/Icon';
import { Paciente } from '../../../shared/types/dental.types';

interface FichaPacienteModalHeroProps {
  paciente: Paciente;
  avatarColorClass: string;
  initials: string;
  isMoroso: boolean;
  waUrl: string;
}

export const FichaPacienteModalHero: React.FC<FichaPacienteModalHeroProps> = ({
  paciente,
  avatarColorClass,
  initials,
  isMoroso,
  waUrl,
}) => {
  return (
    <div className="pf-hero-card">
      <div className="pf-hero-left">
        <div className={`pf-avatar ${avatarColorClass}`}>
          <span>{initials}</span>
          <span
            className={`pf-avatar-dot ${
              paciente.est === 'Activo' ? 'ok' : isMoroso ? 'warn' : 'muted'
            }`}
          />
        </div>

        <div className="pf-hero-details">
          <div className="pf-hero-title-row">
            <h2 className="pf-patient-title">{paciente.nom}</h2>
            <span className="pf-doc-pill">
              {paciente.tipo}: <b>{paciente.doc}</b>
            </span>
            <span
              className={`paciente-status-chip ${
                paciente.est === 'Activo' ? 'activo' : isMoroso ? 'moroso' : 'inactivo'
              }`}
            >
              <span className="dot" />
              <span>{paciente.est}</span>
            </span>
          </div>

          <div className="pf-hero-meta-row">
            <span className="pf-meta-item">
              <Icon
                name={paciente.sex === 'F' ? 'venus' : 'mars'}
                size="sm"
                style={{ color: paciente.sex === 'F' ? '#ec4899' : '#0284c7' }}
              />
              <span>
                {paciente.sex === 'F' ? 'Femenino' : 'Masculino'}, {paciente.edad} años
              </span>
            </span>
            <a
              href={waUrl}
              target="_blank"
              rel="noreferrer"
              className="pf-meta-item pf-link-wa"
              title="Enviar mensaje por WhatsApp"
            >
              <Icon name="phone" size="sm" style={{ color: '#10b981' }} />
              <span>{paciente.tel}</span>
            </a>
            <a
              href={`mailto:${paciente.mail}`}
              className="pf-meta-item pf-link-mail"
              title="Enviar correo institucional"
            >
              <Icon name="mail" size="sm" style={{ color: 'var(--primary)' }} />
              <span>{paciente.mail}</span>
            </a>
            <span className="pf-meta-item" title={paciente.dir}>
              <Icon name="pin" size="sm" style={{ color: 'var(--text-muted)' }} />
              <span className="pf-dir-text">{paciente.dir}</span>
            </span>
          </div>

          <div className="pf-hero-tags-row">
            {paciente.tags.map((t, idx) => (
              <span key={idx} className="paciente-tag-pill">
                #{t}
              </span>
            ))}
            {paciente.fav && (
              <span className="pf-fav-chip">
                <Icon name="star" size="sm" /> Paciente Frecuente
              </span>
            )}
          </div>
        </div>
      </div>

      <div className="pf-hero-stats">
        <div className="pf-stat-box">
          <span className="stat-label">Citas Registradas</span>
          <b className="stat-value">12</b>
          <span className="stat-sub">3 este año</span>
        </div>
        <div className={`pf-stat-box ${isMoroso ? 'is-warning' : 'is-ok'}`}>
          <span className="stat-label">Saldo Pendiente</span>
          <b className="stat-value">{isMoroso ? 'S/ 480.00' : 'S/ 0.00'}</b>
          <span className="stat-sub">{isMoroso ? 'Requiere cobranza' : 'Cuenta al día'}</span>
        </div>
        <div className="pf-stat-box">
          <span className="stat-label">Último Control</span>
          <b className="stat-value" style={{ fontSize: '14px' }}>
            24/10/2026
          </b>
          <span className="stat-sub">Dra. Valeria Ríos</span>
        </div>
      </div>
    </div>
  );
};

