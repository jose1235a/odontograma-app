import React from 'react';
import { Icon } from '../../../shared/components/Icon';
import { Doctor } from '../../../shared/types/dental.types';
import { getDoctorInitials, getSpecialtyColor, getStatusBadge } from '../utils/equipoUtils';

interface ModalDoctorFichaProps {
  doctor: Doctor | null;
  onClose: () => void;
  onEditDoctor?: (doctor: Doctor) => void;
  onDeleteDoctor: (doctor: Doctor) => void;
  onNavigateAgenda?: (doctorId?: string) => void;
  onShowToast?: (msg: string) => void;
}

export const ModalDoctorFicha: React.FC<ModalDoctorFichaProps> = ({
  doctor,
  onClose,
  onEditDoctor,
  onDeleteDoctor,
  onNavigateAgenda,
  onShowToast,
}) => {
  if (!doctor) return null;

  const st = getStatusBadge(doctor.estado);
  const spec = getSpecialtyColor(doctor.esp);

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div
        className="modal doc-profile-modal"
        style={{ maxWidth: '640px', width: '95%' }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Cabecera del Modal */}
        <div className="modal-head">
          <div className="modal-title-with-icon">
            <div
              className="doc-modal-avatar"
              style={{
                background: spec.gradient,
              }}
            >
              {getDoctorInitials(doctor.nombre)}
            </div>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                <h2 className="modal-title" style={{ margin: 0 }}>{doctor.nombre}</h2>
                <span className={st.badgeClass} style={{ fontSize: '11px' }}>
                  <span className={st.dotClass} />
                  <span>{st.label}</span>
                </span>
              </div>
              <div className="doc-modal-sub" style={{ display: 'flex', alignItems: 'center', gap: '6px', flexWrap: 'wrap', marginTop: '4px' }}>
                <span className="esp" style={{ fontWeight: 600 }}>{doctor.esp}</span>
                <span className="sep">·</span>
                <span className="cop">{doctor.cop} (Habilitado)</span>
                <span className="sep">·</span>
                <span className="badge" style={{ background: 'var(--surface-2)', border: '1px solid var(--border)', fontSize: '11px', padding: '2px 7px' }}>
                  <Icon name="building" size="sm" style={{ marginRight: '4px' }} />
                  {doctor.sedeNombre || 'Sede Matriz Surco'}
                </span>
              </div>
            </div>
          </div>
          <button
            className="icon-btn"
            onClick={onClose}
            aria-label="Cerrar modal"
          >
            <Icon name="x" size="sm" />
          </button>
        </div>

        {/* Contenido del Modal */}
        <div className="modal-body doc-modal-body">
          {/* Bloque de Información Rápida (4 Tarjetas) */}
          <div className="doc-modal-grid-2" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '10px' }}>
            <div className="doc-modal-info-card">
              <span className="lbl">Sede Clínica Asignada</span>
              <b>{doctor.sedeNombre || 'Dental FC — Sede Matriz Surco'}</b>
              <span className="sub-lbl">Filtro de citas y agenda por sucursal</span>
            </div>
            <div className="doc-modal-info-card">
              <span className="lbl">Consultorio / Sillón Clínico</span>
              <b>{doctor.box?.replace(/box/i, 'Consultorio') || 'Consultorio 01 (Principal)'}</b>
              <span className="sub-lbl">Sillón electromecánico equipado</span>
            </div>
            <div className="doc-modal-info-card">
              <span className="lbl">Horario de Atención Clínica</span>
              <b>{doctor.turno || '08:00 - 14:00'}</b>
              <span className="sub-lbl">Lunes a Sábado · Turno Activo</span>
            </div>
            <div className="doc-modal-info-card">
              <span className="lbl">Identificación Oficial</span>
              <b>{doctor.tipoDoc || 'DNI'}: {doctor.docIdentidad || '45892314'}</b>
              <span className="sub-lbl">Colegiatura: {doctor.cop}</span>
            </div>
          </div>

          {/* Estadísticas de Rendimiento */}
          <div className="doc-modal-metrics">
            <div className="metric-box">
              <span className="num">{doctor.pac}</span>
              <span className="txt">Pacientes Atendidos</span>
            </div>
            <div className="metric-box">
              <span className="num">{doctor.citas}</span>
              <span className="txt">Citas Hoy</span>
            </div>
            <div className="metric-box">
              <span className="num">{doctor.años} años</span>
              <span className="txt">Experiencia Quirúrgica</span>
            </div>
            <div className="metric-box">
              <span className="num" style={{ color: 'var(--ok)' }}>
                {doctor.modalidad_remuneracion === 'fijo'
                  ? `S/ ${doctor.sueldo_base || 3500}`
                  : doctor.modalidad_remuneracion === 'mixto'
                  ? `S/ ${doctor.sueldo_base || 2000} + ${doctor.porcentaje_comision || 15}%`
                  : doctor.modalidad_remuneracion === 'alquiler'
                  ? `S/ ${doctor.costo_alquiler || 1200}`
                  : `${doctor.porcentaje_comision || 45}%`}
              </span>
              <span className="txt">
                {doctor.modalidad_remuneracion === 'fijo'
                  ? 'Sueldo Fijo Mensual'
                  : doctor.modalidad_remuneracion === 'mixto'
                  ? 'Plan Mixto (Base + %)'
                  : doctor.modalidad_remuneracion === 'alquiler'
                  ? 'Alquiler de Sillón'
                  : 'Comisión Clínica'}
              </span>
            </div>
          </div>

          {/* Canales de Comunicación Directa */}
          <div className="doc-modal-contact-strip">
            <div className="contact-item">
              <Icon name="phone" size="sm" />
              <span>{doctor.tel || '+51 987 234 567'}</span>
            </div>
            <div className="contact-item">
              <Icon name="mail" size="sm" />
              <span>{doctor.mail || 'especialista@dentalfc.pe'}</span>
            </div>
            <div className="contact-item">
              <Icon name="shield" size="sm" />
              <span>RNE: RNE-{doctor.cop.replace(/\D/g, '')}</span>
            </div>
          </div>
        </div>

        {/* Pie del Modal con Acciones */}
        <div className="modal-foot" style={{ justifyContent: 'space-between' }}>
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            style={{ color: 'var(--danger)', borderColor: 'rgba(239, 68, 68, 0.3)' }}
            onClick={() => {
              onClose();
              onDeleteDoctor(doctor);
            }}
            title="Dar de baja especialista"
          >
            <Icon name="trash" size="sm" />
            <span>Eliminar Especialista</span>
          </button>

          <div style={{ display: 'flex', gap: '8px' }}>
            {onEditDoctor && (
              <button
                className="btn btn-secondary btn-sm"
                onClick={() => {
                  onClose();
                  onEditDoctor(doctor);
                }}
              >
                <Icon name="edit" size="sm" />
                <span>Editar Ficha</span>
              </button>
            )}
            <button
              className="btn btn-secondary btn-sm"
              onClick={onClose}
            >
              Cerrar
            </button>
            <button
              className="btn btn-primary btn-sm"
              onClick={() => {
                const docId = doctor.id;
                onClose();
                if (onNavigateAgenda) {
                  onNavigateAgenda(docId);
                } else {
                  onShowToast?.(`Abriendo agenda del ${doctor.nombre}`);
                }
              }}
            >
              <Icon name="calendar" size="sm" />
              <span>Ver en Agenda</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

