import React from 'react';
import { Icon } from '../../../shared/components/Icon';
import { Doctor } from '../../../shared/types/dental.types';
import { AgendaEvent, getBadgeType } from '../types/agenda.types';

export interface ModalDetalleCitaProps {
  selectedCita: AgendaEvent | null;
  onClose: () => void;
  doctors: Doctor[];
  onUpdateCitaStatus: (citaId: string, nuevoEstado: AgendaEvent['estado']) => void;
  onEditCita?: (cita: AgendaEvent) => void;
  onOpenPatientFicha?: (pacienteNombre: string) => void;
  onOpenHistoria?: (pacienteNombre: string) => void;
}

export const ModalDetalleCita: React.FC<ModalDetalleCitaProps> = ({
  selectedCita,
  onClose,
  doctors,
  onUpdateCitaStatus,
  onEditCita,
  onOpenPatientFicha,
  onOpenHistoria,
}) => {
  if (!selectedCita) return null;

  return (
    <div className="modal-overlay">
      <div className="modal cita-detail-modal">
        <div className="modal-head">
          <div className="cita-modal-title-group">
            <div className="modal-icon-badge">
              <Icon name="calendar" size="md" />
            </div>
            <div>
              <h3 className="modal-title">Gestión de Cita Odontológica</h3>
              <span className="modal-sub">
                Código: <b>{selectedCita.id}</b> · {selectedCita.fecha} a las {selectedCita.hora} hrs
              </span>
            </div>
          </div>
          <button type="button" className="icon-btn" onClick={onClose} aria-label="Cerrar modal">
            <Icon name="x" size="sm" />
          </button>
        </div>

        <div className="modal-body">
          {/* Información del Paciente */}
          <div className="cita-patient-summary-box">
            <div className="cita-pat-avatar">
              {selectedCita.paciente
                .split(' ')
                .map((n) => n[0])
                .slice(0, 2)
                .join('')}
            </div>
            <div className="cita-pat-info">
              <h4 className="pat-name">{selectedCita.paciente}</h4>
              <div className="pat-meta">
                <span className="badge">{selectedCita.hc}</span>
                {selectedCita.telefono && (
                  <span className="pat-tel">
                    <Icon name="phone" size="sm" />
                    {selectedCita.telefono}
                  </span>
                )}
              </div>
            </div>
            <div className="cita-pat-right">
              <span className={`badge ${getBadgeType(selectedCita.estado)}`}>
                {selectedCita.estado}
              </span>
            </div>
          </div>

          {/* Datos de la Cita */}
          <div className="cita-details-grid">
            <div className="cita-detail-field">
              <span className="field-label">Tratamiento Asignado:</span>
              <div className="field-value-box">
                <Icon name="tooth" size="sm" />
                <b>{selectedCita.tratamiento}</b>
              </div>
            </div>

            <div className="cita-detail-field">
              <span className="field-label">Profesional Responsable:</span>
              <div className="field-value-box">
                <Icon name="user" size="sm" />
                <span>
                  {doctors.find((d) => d.id === selectedCita.doctor)?.nombre || selectedCita.doctor}
                </span>
              </div>
            </div>

            <div className="cita-detail-field">
              <span className="field-label">Consultorio / Sillón:</span>
              <div className="field-value-box">
                <Icon name="layers" size="sm" />
                <span>{selectedCita.box}</span>
              </div>
            </div>

            <div className="cita-detail-field">
              <span className="field-label">Arancel / Costo:</span>
              <div className="field-value-box">
                <Icon name="card" size="sm" />
                <b style={{ color: 'var(--ok)' }}>S/ {selectedCita.costo.toFixed(2)}</b>
              </div>
            </div>
          </div>

          {selectedCita.notas && (
            <div className="cita-notes-block">
              <span className="field-label">Observaciones Clínicas:</span>
              <p className="notes-content">"{selectedCita.notas}"</p>
            </div>
          )}

          {/* Botonera de Cambio Rápido de Estado */}
          <div className="cita-quick-status-actions">
            <span className="field-label">Cambiar Estado de la Cita:</span>
            <div className="status-buttons-row">
              <button
                type="button"
                className={`btn btn-sm ${selectedCita.estado === 'Confirmada' ? 'btn-primary' : 'btn-secondary'}`}
                onClick={() => onUpdateCitaStatus(selectedCita.id, 'Confirmada')}
              >
                <Icon name="check" size="sm" />
                <span>Confirmar Cita</span>
              </button>

              <button
                type="button"
                className={`btn btn-sm ${
                  selectedCita.estado === 'Realizada' || selectedCita.estado === 'Atendida'
                    ? 'btn-primary'
                    : 'btn-secondary'
                }`}
                onClick={() => onUpdateCitaStatus(selectedCita.id, 'Realizada')}
                style={
                  selectedCita.estado === 'Realizada' || selectedCita.estado === 'Atendida'
                    ? { background: '#10b981', borderColor: '#10b981', color: '#fff' }
                    : {}
                }
              >
                <Icon name="check" size="sm" />
                <span>Marcar Realizada</span>
              </button>

              <button
                type="button"
                className={`btn btn-sm ${selectedCita.estado === 'Por confirmar' ? 'btn-primary' : 'btn-secondary'}`}
                onClick={() => onUpdateCitaStatus(selectedCita.id, 'Por confirmar')}
              >
                <Icon name="clock" size="sm" />
                <span>Por Confirmar</span>
              </button>

              <button
                type="button"
                className={`btn btn-sm ${selectedCita.estado === 'Cancelada' ? 'btn-primary' : 'btn-secondary'}`}
                onClick={() => onUpdateCitaStatus(selectedCita.id, 'Cancelada')}
              >
                <Icon name="x" size="sm" />
                <span>Cancelar</span>
              </button>
            </div>
          </div>
        </div>

        <div className="modal-foot">
          {onEditCita && (
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => {
                const c = selectedCita;
                onClose();
                onEditCita(c);
              }}
              title="Modificar fecha, hora, doctor o procedimientos de la cita"
            >
              <Icon name="edit" size="sm" />
              <span>Editar Cita</span>
            </button>
          )}


          {onOpenPatientFicha && (
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => {
                const pat = selectedCita.paciente;
                onClose();
                onOpenPatientFicha(pat);
              }}
            >
              <Icon name="user" size="sm" />
              <span>Ver Expediente</span>
            </button>
          )}

          {onOpenHistoria && (
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => {
                const pat = selectedCita.paciente;
                onClose();
                onOpenHistoria(pat);
              }}
            >
              <Icon name="tooth" size="sm" />
              <span>Historia Clínica</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

