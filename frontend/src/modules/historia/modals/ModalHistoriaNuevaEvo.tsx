import React from 'react';
import { Icon } from '../../../shared/components/Icon';
import { Doctor, Paciente } from '../../../shared/types/dental.types';

export interface ModalHistoriaNuevaEvoProps {
  isOpen: boolean;
  onClose: () => void;
  paciente: Paciente | null;
  doctors: Doctor[];
  doctor: string;
  setDoctor: (d: string) => void;
  motivo: string;
  setMotivo: (m: string) => void;
  subjetivo: string;
  setSubjetivo: (s: string) => void;
  objetivo: string;
  setObjetivo: (o: string) => void;
  apreciacion: string;
  setApreciacion: (a: string) => void;
  plan: string;
  setPlan: (p: string) => void;
  onSubmit: (e: React.FormEvent) => void;
}

export const ModalHistoriaNuevaEvo: React.FC<ModalHistoriaNuevaEvoProps> = ({
  isOpen,
  onClose,
  paciente,
  doctors,
  doctor,
  setDoctor,
  motivo,
  setMotivo,
  subjetivo,
  setSubjetivo,
  objetivo,
  setObjetivo,
  apreciacion,
  setApreciacion,
  plan,
  setPlan,
  onSubmit,
}) => {
  if (!isOpen) return null;

  return (
    <div className="modal-overlay">
      <div className="modal wide" style={{ maxWidth: '780px' }}>
        <div className="modal-head">
          <h3>
            <Icon name="clipboard" size="lg" style={{ color: 'var(--primary)' }} />
            <span>Registrar Nota de Evolución Clínica (SOAP)</span>
          </h3>
          <button className="icon-btn" onClick={onClose}>
            <Icon name="x" />
          </button>
        </div>

        <form onSubmit={onSubmit}>
          <div className="modal-body" style={{ maxHeight: 'calc(88vh - 140px)', overflowY: 'auto' }}>
            <div className="form-grid">
              <div className="field full">
                <label>Paciente / Expediente</label>
                <input
                  className="input"
                  value={paciente ? `HC-${paciente.id.toString().padStart(5, '0')} — ${paciente.nom}` : ''}
                  disabled
                />
              </div>

              <div className="field">
                <label>Odontólogo Responsable</label>
                <select
                  className="select"
                  value={doctor}
                  onChange={(e) => setDoctor(e.target.value)}
                >
                  {doctors.map((d) => (
                    <option key={d.id} value={d.nombre}>
                      {d.nombre} ({d.cop})
                    </option>
                  ))}
                </select>
              </div>

              <div className="field">
                <label>Motivo de Consulta de la Sesión</label>
                <input
                  className="input"
                  value={motivo}
                  onChange={(e) => setMotivo(e.target.value)}
                  placeholder="Ej: Control de ortodoncia / Obturación pieza 26"
                  required
                />
              </div>

              <div className="field full">
                <label style={{ color: '#0284c7' }}><b>[S] Subjetivo:</b> Síntomas referidos por el paciente</label>
                <textarea
                  className="textarea"
                  value={subjetivo}
                  onChange={(e) => setSubjetivo(e.target.value)}
                  placeholder="Paciente refiere que ya no siente dolor al frío, masticación normal..."
                  rows={2}
                  required
                />
              </div>

              <div className="field full">
                <label style={{ color: '#059669' }}><b>[O] Objetivo:</b> Hallazgos clínicos del examen intraoral</label>
                <textarea
                  className="textarea"
                  value={objetivo}
                  onChange={(e) => setObjetivo(e.target.value)}
                  placeholder="Arcadas alineadas, resina íntegra, encías sin sangrado..."
                  rows={2}
                  required
                />
              </div>

              <div className="field full">
                <label style={{ color: '#d97706' }}><b>[A] Apreciación:</b> Diagnóstico estomatológico</label>
                <textarea
                  className="textarea"
                  value={apreciacion}
                  onChange={(e) => setApreciacion(e.target.value)}
                  placeholder="Evolución clínica favorable, oclusión estable..."
                  rows={2}
                  required
                />
              </div>

              <div className="field full">
                <label style={{ color: '#7c3aed' }}><b>[P] Plan:</b> Procedimiento efectuado y próxima cita</label>
                <textarea
                  className="textarea"
                  value={plan}
                  onChange={(e) => setPlan(e.target.value)}
                  placeholder="Se realizó profilaxis y ajuste. Próximo control en 30 días..."
                  rows={2}
                  required
                />
              </div>
            </div>
          </div>

          <div className="modal-foot">
            <button type="button" className="btn" onClick={onClose}>
              Cancelar
            </button>
            <button type="submit" className="btn btn-primary">
              <Icon name="check" size="sm" />
              <span>Guardar Nota Clínica</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

