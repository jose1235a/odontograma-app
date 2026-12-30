import React from 'react';
import { Icon } from '../../../shared/components/Icon';
import { Doctor } from '../../../shared/types/dental.types';

export interface SchedulingSesionState {
  tratamientoId: string;
  tratamientoNombre: string;
  sesionId: string;
  num: number;
  fecha: string;
  hora: string;
  duracionMin: number;
  doctor: string;
  box: string;
  obs: string;
}

export interface ModalProgramarSesionProps {
  schedulingSesion: SchedulingSesionState | null;
  onClose: () => void;
  pacienteNom: string;
  docList: Doctor[];
  setSchedulingSesion: React.Dispatch<React.SetStateAction<SchedulingSesionState | null>>;
  onSave: () => void;
}

export const ModalProgramarSesion: React.FC<ModalProgramarSesionProps> = ({
  schedulingSesion,
  onClose,
  pacienteNom,
  docList,
  setSchedulingSesion,
  onSave,
}) => {
  if (!schedulingSesion) return null;

  return (
    <div className="modal-overlay" style={{ zIndex: 1100 }}>
      <div className="modal" style={{ maxWidth: '560px', width: '95%' }}>
        <div className="modal-head">
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div
              style={{
                width: '36px',
                height: '36px',
                borderRadius: '8px',
                background: 'rgba(59, 130, 246, 0.12)',
                color: 'var(--primary)',
                display: 'grid',
                placeItems: 'center',
              }}
            >
              <Icon name="calendar" size="md" />
            </div>
            <div>
              <h3 style={{ margin: 0, fontSize: '15px', fontWeight: 700, color: 'var(--text)' }}>
                Asignar Fecha y Hora · Sesión {schedulingSesion.num}
              </h3>
              <p style={{ margin: 0, fontSize: '12px', color: 'var(--text-muted)' }}>
                {schedulingSesion.tratamientoNombre} — Paciente: {pacienteNom}
              </p>
            </div>
          </div>
          <button
            className="icon-btn"
            onClick={onClose}
            aria-label="Cerrar modal"
          >
            <Icon name="x" />
          </button>
        </div>

        <div className="modal-body">
          {/* Notificación informativa: Cero papeleo */}
          <div
            style={{
              background: 'rgba(59, 130, 246, 0.08)',
              border: '1px solid rgba(59, 130, 246, 0.22)',
              borderRadius: '8px',
              padding: '10px 14px',
              marginBottom: '14px',
              display: 'flex',
              alignItems: 'flex-start',
              gap: '10px',
              fontSize: '12px',
              color: 'var(--primary)',
              lineHeight: 1.4,
            }}
          >
            <Icon name="activity" size="sm" style={{ flexShrink: 0, marginTop: '2px' }} />
            <div>
              <strong>Agendamiento Directo (Cero Papeleo):</strong>
              <div style={{ fontSize: '11px', color: 'var(--text-soft)', marginTop: '2px' }}>
                El paciente ya cuenta con Historia Clínica y plan de tratamiento activo. Al guardar, se reservará el sillón dental y se sincronizará automáticamente en la Agenda sin requerir ningún formulario adicional.
              </div>
            </div>
          </div>

          <div className="form-grid">
            {/* Fecha */}
            <div className="field">
              <label>Fecha de la Sesión *</label>
              <input
                type="date"
                className="input"
                value={schedulingSesion.fecha}
                onChange={(e) =>
                  setSchedulingSesion({ ...schedulingSesion, fecha: e.target.value })
                }
                required
              />
            </div>

            {/* Hora de Inicio */}
            <div className="field">
              <label>Hora de Atención *</label>
              <select
                className="select"
                value={schedulingSesion.hora}
                onChange={(e) =>
                  setSchedulingSesion({ ...schedulingSesion, hora: e.target.value })
                }
              >
                <option value="08:30">08:30 hrs</option>
                <option value="09:00">09:00 hrs</option>
                <option value="09:30">09:30 hrs</option>
                <option value="10:00">10:00 hrs</option>
                <option value="10:30">10:30 hrs</option>
                <option value="11:00">11:00 hrs</option>
                <option value="11:30">11:30 hrs</option>
                <option value="12:00">12:00 hrs</option>
                <option value="14:00">14:00 hrs</option>
                <option value="14:30">14:30 hrs</option>
                <option value="15:00">15:00 hrs</option>
                <option value="15:30">15:30 hrs</option>
                <option value="16:00">16:00 hrs</option>
                <option value="16:30">16:30 hrs</option>
                <option value="17:00">17:00 hrs</option>
                <option value="17:30">17:30 hrs</option>
                <option value="18:00">18:00 hrs</option>
                <option value="18:30">18:30 hrs</option>
                <option value="19:00">19:00 hrs</option>
              </select>
            </div>

            {/* Duración */}
            <div className="field">
              <label>Duración Estimada</label>
              <select
                className="select"
                value={schedulingSesion.duracionMin}
                onChange={(e) =>
                  setSchedulingSesion({ ...schedulingSesion, duracionMin: Number(e.target.value) })
                }
              >
                <option value={15}>15 min (Control rápido)</option>
                <option value={30}>30 min (Control estándar)</option>
                <option value={45}>45 min (Ajuste / Cementado)</option>
                <option value={60}>60 min (Sesión intensiva)</option>
              </select>
            </div>

            {/* Consultorio / Sillón */}
            <div className="field">
              <label>Consultorio / Sillón Dental</label>
              <select
                className="select"
                value={schedulingSesion.box}
                onChange={(e) =>
                  setSchedulingSesion({ ...schedulingSesion, box: e.target.value })
                }
              >
                <option value="Consultorio 01 (Principal - General)">Consultorio 01 (Principal)</option>
                <option value="Consultorio 02 (Cirugía & Periodoncia)">Consultorio 02 (Cirugía)</option>
                <option value="Consultorio 03 (Estética & Prótesis)">Consultorio 03 (Estética)</option>
                <option value="Consultorio 04 (Ortodoncia)">Consultorio 04 (Ortodoncia)</option>
                <option value="Consultorio 05 (Odontopediatría)">Consultorio 05 (Odontopediatría)</option>
              </select>
            </div>

            {/* Profesional Asignado */}
            <div className="field full">
              <label>Profesional Responsable de la Sesión</label>
              <select
                className="select"
                value={schedulingSesion.doctor}
                onChange={(e) =>
                  setSchedulingSesion({ ...schedulingSesion, doctor: e.target.value })
                }
              >
                {docList.map((d) => (
                  <option key={d.id} value={d.nombre}>
                    {d.nombre} — {d.esp} ({d.cop})
                  </option>
                ))}
              </select>
            </div>

            {/* Observaciones o Plan de la Sesión */}
            <div className="field full">
              <label>Objetivo Clínico o Indicaciones de la Sesión</label>
              <input
                className="input"
                value={schedulingSesion.obs}
                onChange={(e) =>
                  setSchedulingSesion({ ...schedulingSesion, obs: e.target.value })
                }
                placeholder="Ej: Cambio de arcos, evaluación de espacios o toma de periapical..."
              />
            </div>
          </div>
        </div>

        <div className="modal-foot">
          <button
            type="button"
            className="btn btn-secondary"
            onClick={onClose}
          >
            Cancelar
          </button>
          <button
            type="button"
            className="btn btn-primary"
            onClick={onSave}
          >
            <Icon name="check" size="sm" />
            <span>Confirmar y Bloquear en Agenda</span>
          </button>
        </div>
      </div>
    </div>
  );
};

