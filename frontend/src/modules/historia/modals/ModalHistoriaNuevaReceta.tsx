import React from 'react';
import { Icon } from '../../../shared/components/Icon';
import { Doctor, Paciente } from '../../../shared/types/dental.types';

export interface ModalHistoriaNuevaRecetaProps {
  isOpen: boolean;
  onClose: () => void;
  paciente: Paciente | null;
  doctors: Doctor[];
  doctor: string;
  setDoctor: (d: string) => void;
  medNombre: string;
  setMedNombre: (m: string) => void;
  medDosis: string;
  setMedDosis: (d: string) => void;
  medFrecuencia: string;
  setMedFrecuencia: (f: string) => void;
  medDuracion: string;
  setMedDuracion: (d: string) => void;
  medIndicacion: string;
  setMedIndicacion: (i: string) => void;
  onSubmit: (e: React.FormEvent) => void;
}

export const ModalHistoriaNuevaReceta: React.FC<ModalHistoriaNuevaRecetaProps> = ({
  isOpen,
  onClose,
  paciente,
  doctors,
  doctor,
  setDoctor,
  medNombre,
  setMedNombre,
  medDosis,
  setMedDosis,
  medFrecuencia,
  setMedFrecuencia,
  medDuracion,
  setMedDuracion,
  medIndicacion,
  setMedIndicacion,
  onSubmit,
}) => {
  if (!isOpen) return null;

  return (
    <div className="modal-overlay">
      <div className="modal" style={{ maxWidth: '640px' }}>
        <div className="modal-head">
          <h3>
            <Icon name="file" size="lg" style={{ color: 'var(--primary)' }} />
            <span>Emitir Prescripción Médica Oficial</span>
          </h3>
          <button className="icon-btn" onClick={onClose}>
            <Icon name="x" />
          </button>
        </div>

        <form onSubmit={onSubmit}>
          <div className="modal-body">
            <div className="form-grid">
              <div className="field full">
                <label>Paciente</label>
                <input className="input" value={paciente?.nom || ''} disabled />
              </div>

              <div className="field full">
                <label>Odontólogo Prescriptor</label>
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

              <div className="field full">
                <label>Nombre del Medicamento & Concentración</label>
                <input
                  className="input"
                  value={medNombre}
                  onChange={(e) => setMedNombre(e.target.value)}
                  placeholder="Ej: Amoxicilina 500mg cápsulas"
                  required
                />
              </div>

              <div className="field">
                <label>Dosis</label>
                <input
                  className="input"
                  value={medDosis}
                  onChange={(e) => setMedDosis(e.target.value)}
                  placeholder="Ej: 1 cápsula vía oral"
                  required
                />
              </div>

              <div className="field">
                <label>Frecuencia</label>
                <input
                  className="input"
                  value={medFrecuencia}
                  onChange={(e) => setMedFrecuencia(e.target.value)}
                  placeholder="Ej: Cada 8 horas"
                  required
                />
              </div>

              <div className="field">
                <label>Duración</label>
                <input
                  className="input"
                  value={medDuracion}
                  onChange={(e) => setMedDuracion(e.target.value)}
                  placeholder="Ej: Por 7 días"
                  required
                />
              </div>

              <div className="field full">
                <label>Indicaciones Adicionales</label>
                <input
                  className="input"
                  value={medIndicacion}
                  onChange={(e) => setMedIndicacion(e.target.value)}
                  placeholder="Ej: Tomar con abundantes líquidos tras los alimentos"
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
              <span>Emitir Receta</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

