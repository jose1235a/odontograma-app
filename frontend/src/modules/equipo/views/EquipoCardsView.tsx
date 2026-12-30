import React from 'react';
import { Icon } from '../../../shared/components/Icon';
import { Doctor } from '../../../shared/types/dental.types';
import { getDoctorInitials, getSpecialtyColor, getStatusBadge } from '../utils/equipoUtils';

interface EquipoCardsViewProps {
  doctors: Doctor[];
  currentPage: number;
  pageSize: number;
  onSelectDoctor: (doctor: Doctor) => void;
  onEditDoctor?: (doctor: Doctor) => void;
  onDeleteDoctor: (doctor: Doctor) => void;
  onNavigateAgenda?: (doctorId?: string) => void;
  onShowToast?: (msg: string) => void;
}

export const EquipoCardsView: React.FC<EquipoCardsViewProps> = ({
  doctors,
  currentPage,
  pageSize,
  onSelectDoctor,
  onEditDoctor,
  onDeleteDoctor,
  onNavigateAgenda,
  onShowToast,
}) => {
  const pagedDoctors = doctors.slice((currentPage - 1) * pageSize, currentPage * pageSize);

  return (
    <div className="docgrid-elevated mt">
      {pagedDoctors.map((doc) => {
        const spec = getSpecialtyColor(doc.esp);
        const st = getStatusBadge(doc.estado || 'Disponible');
        const initials = getDoctorInitials(doc.nombre);

        return (
          <div
            className="doccard-elevated"
            key={doc.id}
            onClick={() => onSelectDoctor(doc)}
            tabIndex={0}
            role="button"
          >
            {/* Barra superior de acento según especialidad */}
            <div
              className="doccard-accent-bar"
              style={{ background: spec.gradient }}
            />

            <div className="doccard-body">
              {/* Cabecera de la Tarjeta */}
              <div className="doccard-header">
                {/* Avatar Squircle con Gradiente y Monograma */}
                <div className="doccard-avatar-wrapper">
                  <div
                    className="doccard-avatar"
                    style={{ background: spec.gradient }}
                  >
                    <span>{initials}</span>
                  </div>
                  {/* Indicador de estado en tiempo real */}
                  <span className={`doccard-avatar-status ${st.dotClass}`} />
                </div>

                {/* Nombre, Especialidad y COP */}
                <div className="doccard-identity">
                  <div className="doccard-top-row">
                    <h3 className="doccard-name">{doc.nombre}</h3>
                  </div>

                  <div className="doccard-tags-row">
                    <span className={`doccard-specialty-pill ${spec.pillClass}`}>
                      <span className="pill-dot" style={{ background: spec.accent }} />
                      {doc.esp}
                    </span>
                    <span className="doccard-cop-pill">
                      <Icon name="shield" size="sm" style={{ color: 'var(--primary)' }} />
                      <span>{doc.cop}</span>
                    </span>
                    {doc.sedeNombre && (
                      <span className="doccard-cop-pill" style={{ background: 'var(--surface-2)', border: '1px solid var(--border)' }}>
                        <Icon name="building" size="sm" style={{ color: 'var(--primary-2)' }} />
                        <span>{doc.sedeNombre.replace(/Dental FC — /i, '')}</span>
                      </span>
                    )}
                  </div>
                </div>
              </div>

              {/* Tira Operativa: Sillón Dental y Turno */}
              <div className="doccard-op-strip">
                <div className="doccard-op-item" title="Consultorio Clínico asignado">
                  <Icon name="layers" size="sm" />
                  <span>{doc.box?.replace(/box/i, 'Consultorio') || 'Consultorio 01 (Principal)'}</span>
                </div>
                <div className="doccard-op-item" title="Horario de atención clínica">
                  <Icon name="clock" size="sm" />
                  <span>{doc.turno || '08:00 - 14:00'}</span>
                </div>
              </div>

              {/* Métricas Bento (Pacientes, Citas hoy, Años experiencia) */}
              <div className="doccard-bento-stats">
                <div className="bento-tile">
                  <div className="bento-icon-wrapper blue">
                    <Icon name="users" size="sm" />
                  </div>
                  <div className="bento-content">
                    <b className="bento-val">{doc.pac}</b>
                    <span className="bento-lbl">Pacientes</span>
                  </div>
                </div>

                <div className="bento-tile">
                  <div className="bento-icon-wrapper green">
                    <Icon name="calendar" size="sm" />
                  </div>
                  <div className="bento-content">
                    <b className="bento-val">{doc.citas}</b>
                    <span className="bento-lbl">Citas hoy</span>
                  </div>
                </div>

                <div className="bento-tile">
                  <div className="bento-icon-wrapper purple">
                    <Icon name="activity" size="sm" />
                  </div>
                  <div className="bento-content">
                    <b className="bento-val">{doc.años}a</b>
                    <span className="bento-lbl">Experiencia</span>
                  </div>
                </div>
              </div>

              {/* Pie de Tarjeta: Estado y Acciones Rápidas */}
              <div className="doccard-footer">
                <div className={st.badgeClass}>
                  <span className={st.dotClass} />
                  <span>{st.label}</span>
                </div>

                <div className="doccard-actions" onClick={(e) => e.stopPropagation()}>
                  {/* Botón Ficha Médica */}
                  <button
                    type="button"
                    className="btn btn-secondary btn-sm doc-btn-ficha"
                    onClick={() => onSelectDoctor(doc)}
                    title="Ver credenciales y perfil médico"
                  >
                    <Icon name="user" size="sm" />
                    <span>Ficha</span>
                  </button>

                  {/* Botón Editar Especialista */}
                  {onEditDoctor && (
                    <button
                      type="button"
                      className="btn btn-secondary btn-sm doc-btn-ficha"
                      onClick={() => onEditDoctor(doc)}
                      title="Editar datos del especialista"
                    >
                      <Icon name="edit" size="sm" />
                      <span>Editar</span>
                    </button>
                  )}

                  {/* Botón Eliminar Especialista */}
                  <button
                    type="button"
                    className="btn btn-secondary btn-sm doc-btn-ficha"
                    style={{ color: 'var(--danger)', padding: '5px 8px' }}
                    onClick={() => onDeleteDoctor(doc)}
                    title="Dar de baja especialista"
                  >
                    <Icon name="trash" size="sm" />
                  </button>

                  {/* Botón Ver Agenda */}
                  <button
                    className="btn btn-primary btn-sm doc-btn-agenda"
                    onClick={() => {
                      if (onNavigateAgenda) {
                        onNavigateAgenda(doc.id);
                      } else {
                        onShowToast?.(`Abriendo agenda del ${doc.nombre}`);
                      }
                    }}
                    title="Ver citas del especialista en la agenda"
                  >
                    <Icon name="calendar" size="sm" />
                    <span>Agenda</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

