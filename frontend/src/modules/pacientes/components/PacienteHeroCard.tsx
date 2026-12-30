import React from 'react';
import { Icon } from '../../../shared/components/Icon';
import { Paciente } from '../../../shared/types/dental.types';

export interface PacienteHeroCardProps {
  paciente: Paciente;
  pacienteFoto: string | null;
  avatarFileInputRef: React.RefObject<HTMLInputElement | null>;
  onAvatarUpload: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onOpenPhotoModal: () => void;
  avatarColorClass: string;
  initials: string;
  isMoroso: boolean;
  cleanPhone: string;
  waUrl: string;
}

export const PacienteHeroCard: React.FC<PacienteHeroCardProps> = ({
  paciente,
  pacienteFoto,
  avatarFileInputRef,
  onAvatarUpload,
  onOpenPhotoModal,
  avatarColorClass,
  initials,
  isMoroso,
  waUrl,
}) => {
  return (
    <div className="pf-hero-card">
      <div className="pf-hero-left">
        <input
          type="file"
          ref={avatarFileInputRef}
          accept="image/*"
          style={{ display: 'none' }}
          onChange={onAvatarUpload}
        />
        <div className="pf-avatar-container">
          <div
            className={`pf-avatar ${avatarColorClass} ${pacienteFoto ? 'has-custom-photo' : ''}`}
            onClick={() => {
              if (pacienteFoto) {
                onOpenPhotoModal();
              } else {
                avatarFileInputRef.current?.click();
              }
            }}
            title={pacienteFoto ? 'Clic para ver foto ampliada o cambiarla' : 'Haz clic para subir foto del paciente'}
          >
            {pacienteFoto ? (
              <img
                src={pacienteFoto}
                alt={paciente.nom}
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
            ) : (
              <span>{initials}</span>
            )}
            <div
              className="pf-avatar-upload-overlay"
              title={pacienteFoto ? 'Ver foto ampliada / Cambiar' : 'Subir foto del paciente'}
            >
              <Icon name={pacienteFoto ? 'eye' : 'camera'} size="sm" />
              <span>{pacienteFoto ? 'Ver foto' : 'Subir'}</span>
            </div>
            <span
              className={`pf-avatar-dot ${paciente.est === 'Activo' ? 'ok' : isMoroso ? 'warn' : 'muted'}`}
              title={`Estado del paciente: ${paciente.est}`}
            />
          </div>

          <div className="pf-avatar-actions-bar">
            <button
              type="button"
              className="pf-avatar-action-btn"
              onClick={(e) => {
                e.stopPropagation();
                avatarFileInputRef.current?.click();
              }}
              title="Subir o cambiar foto del paciente (formato carné / DNI)"
            >
              <Icon name="camera" size="xs" />
              <span>{pacienteFoto ? 'Cambiar' : 'Subir'}</span>
            </button>

            {pacienteFoto && (
              <button
                type="button"
                className="pf-avatar-action-btn"
                onClick={(e) => {
                  e.stopPropagation();
                  onOpenPhotoModal();
                }}
                title="Ver fotografía clínica en tamaño completo"
              >
                <Icon name="eye" size="xs" />
                <span>Ampliar</span>
              </button>
            )}
          </div>
        </div>

        <div className="pf-hero-details">
          <div className="pf-hero-title-row">
            <h2 className="pf-patient-title">{paciente.nom}</h2>
            <span className="pf-hc-pill" title="Número de Historia Clínica oficial">
              <Icon name="file" size="sm" />
              <b>HC-{paciente.id.toString().padStart(5, '0')}</b>
            </span>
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
            <span className="pf-meta-sep">•</span>
            <span className="pf-meta-item" title="Teléfono de contacto">
              <Icon name="phone" size="sm" style={{ color: 'var(--text-muted)' }} />
              <span>{paciente.tel}</span>
            </span>
            <span className="pf-meta-sep">•</span>
            <a
              href={`mailto:${paciente.mail}`}
              className="pf-meta-item pf-link-mail"
              title="Enviar correo institucional"
            >
              <Icon name="mail" size="sm" style={{ color: 'var(--primary)' }} />
              <span>{paciente.mail}</span>
            </a>
            <span className="pf-meta-sep">•</span>
            <span className="pf-meta-item" title={paciente.dir}>
              <Icon name="pin" size="sm" style={{ color: 'var(--text-muted)' }} />
              <span className="pf-dir-text">{paciente.dir}</span>
            </span>
          </div>

          <div className="pf-hero-tags-row">
            {paciente.fav && (
              <span className="pf-fav-chip">
                <Icon name="star" size="sm" />
                <span>Paciente Frecuente</span>
              </span>
            )}
            {paciente.alergias && (
              <span className="pf-alert-chip" title={`Alergia médica conocida: ${paciente.alergias}`}>
                <Icon name="alert" size="sm" />
                <span>Alergia: {paciente.alergias}</span>
              </span>
            )}
            {paciente.aseguradora && (
              <span
                className="pf-insurance-chip"
                title={paciente.poliza_seguro ? `Póliza: ${paciente.poliza_seguro}` : undefined}
              >
                <Icon name="shield" size="sm" />
                <span>{paciente.aseguradora}</span>
              </span>
            )}
            {paciente.contacto_emergencia_nombre && (
              <span
                className="pf-emergency-chip"
                title={`Contacto de emergencia: ${paciente.contacto_emergencia_nombre} (${
                  paciente.contacto_emergencia_parentesco || 'Familiar'
                }) - Tel: ${paciente.contacto_emergencia_telefono || 'S/N'}`}
              >
                <Icon name="phone" size="sm" />
                <span>
                  Contacto de Emergencia: {paciente.contacto_emergencia_nombre}
                  {paciente.contacto_emergencia_parentesco ? ` (${paciente.contacto_emergencia_parentesco})` : ''}
                </span>
              </span>
            )}
            {paciente.tags.map((t, idx) => (
              <span key={idx} className="paciente-tag-pill">
                #{t}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="pf-hero-stats">
        <div className="pf-stat-box">
          <div className="stat-top">
            <span className="stat-label">Citas Registradas</span>
            <span className="stat-ic">
              <Icon name="calendar" size="sm" />
            </span>
          </div>
          <b className="stat-value">12</b>
          <span className="stat-sub">3 asistidas este año</span>
        </div>

        <div className={`pf-stat-box ${isMoroso ? 'is-warning' : 'is-ok'}`}>
          <div className="stat-top">
            <span className="stat-label">Saldo Pendiente</span>
            <span className="stat-ic">
              <Icon name="card" size="sm" />
            </span>
          </div>
          <b className="stat-value">{isMoroso ? 'S/ 480.00' : 'S/ 0.00'}</b>
          <span className="stat-sub">{isMoroso ? 'Requiere cobranza' : 'Cuenta al día'}</span>
        </div>

        <div className="pf-stat-box">
          <div className="stat-top">
            <span className="stat-label">Último Control</span>
            <span className="stat-ic">
              <Icon name="user" size="sm" />
            </span>
          </div>
          <b className="stat-value pf-stat-date">24/10/2026</b>
          <span className="stat-sub">Dra. Valeria Ríos</span>
        </div>
      </div>
    </div>
  );
};

