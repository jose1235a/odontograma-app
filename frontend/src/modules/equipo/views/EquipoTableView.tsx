import React from 'react';
import { Icon } from '../../../shared/components/Icon';
import { Doctor } from '../../../shared/types/dental.types';
import { getDoctorInitials, getSpecialtyColor, getStatusBadge } from '../utils/equipoUtils';

interface EquipoTableViewProps {
  doctors: Doctor[];
  currentPage: number;
  pageSize: number;
  onSelectDoctor: (doctor: Doctor) => void;
  onEditDoctor?: (doctor: Doctor) => void;
  onDeleteDoctor: (doctor: Doctor) => void;
}

export const EquipoTableView: React.FC<EquipoTableViewProps> = ({
  doctors,
  currentPage,
  pageSize,
  onSelectDoctor,
  onEditDoctor,
  onDeleteDoctor,
}) => {
  const pagedDoctors = doctors.slice((currentPage - 1) * pageSize, currentPage * pageSize);

  return (
    <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
      <div className="table-wrap">
        <table className="data doc-table">
          <thead>
            <tr>
              <th>Especialista</th>
              <th>Registro COP</th>
              <th>Especialidad Clínica</th>
              <th>Consultorio Asignado</th>
              <th>Horario de Atención</th>
              <th>Citas Hoy</th>
              <th>Estado</th>
              <th style={{ textAlign: 'right' }}>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {pagedDoctors.map((doc) => {
              const spec = getSpecialtyColor(doc.esp);
              const st = getStatusBadge(doc.estado || 'Disponible');
              const initials = getDoctorInitials(doc.nombre);

              return (
                <tr key={doc.id}>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                      <div
                        className="doccard-avatar"
                        style={{
                          width: '36px',
                          height: '36px',
                          fontSize: '13px',
                          background: spec.gradient,
                          flexShrink: 0,
                        }}
                      >
                        <span>{initials}</span>
                      </div>
                      <div>
                        <b style={{ color: 'var(--text)', fontSize: '13.5px' }}>{doc.nombre}</b>
                      </div>
                    </div>
                  </td>
                  <td>
                    <span className="pf-code-pill">{doc.cop}</span>
                  </td>
                  <td>
                    <span className={`badge ${spec.pillClass}`}>
                      {doc.esp}
                    </span>
                  </td>
                  <td>
                    <b>{doc.box?.replace(/box/i, 'Consultorio') || 'Consultorio 01'}</b>
                  </td>
                  <td>
                    <span style={{ fontSize: '12.5px', color: 'var(--text)' }}>
                      {doc.turno || '08:00 - 14:00'}
                    </span>
                  </td>
                  <td>
                    <span style={{ fontWeight: 700, color: 'var(--primary)' }}>
                      {doc.citas} citas
                    </span>
                  </td>
                  <td>
                    <span className={st.badgeClass}>
                      <span className={st.dotClass} />
                      <span>{st.label}</span>
                    </span>
                  </td>
                  <td style={{ textAlign: 'center', width: '135px' }}>
                    <div className="row-actions-2-1">
                      {/* 1 Vertical: Ver Ficha / Perfil */}
                      <button
                        type="button"
                        className="act-btn"
                        onClick={() => onSelectDoctor(doc)}
                        title="Ver credenciales y perfil médico"
                      >
                        <Icon name="user" size="sm" />
                        <span>Ficha</span>
                      </button>

                      {/* 2 Vertical: Editar Especialista */}
                      {onEditDoctor ? (
                        <button
                          type="button"
                          className="act-btn primary"
                          onClick={(e) => {
                            e.stopPropagation();
                            onEditDoctor(doc);
                          }}
                          title="Editar datos del especialista"
                        >
                          <Icon name="edit" size="sm" />
                          <span>Editar</span>
                        </button>
                      ) : (
                        <div />
                      )}

                      {/* 1 Abajo de esos: Eliminar Especialista */}
                      <button
                        type="button"
                        className="act-btn bottom"
                        style={{ color: 'var(--danger)', borderColor: 'rgba(239, 68, 68, 0.3)' }}
                        onClick={(e) => {
                          e.stopPropagation();
                          onDeleteDoctor(doc);
                        }}
                        title="Dar de baja especialista"
                      >
                        <Icon name="trash" size="sm" />
                        <span>Eliminar</span>
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};

