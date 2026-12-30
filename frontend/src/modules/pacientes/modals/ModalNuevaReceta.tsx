import React from 'react';
import { Icon } from '../../../shared/components/Icon';
import { Doctor } from '../../../shared/types/dental.types';

export interface ModalNuevaRecetaProps {
  isOpen: boolean;
  onClose: () => void;
  pacienteNom: string;
  docList: Doctor[];
  doctor: string;
  setDoctor: (d: string) => void;
  nombre: string;
  setNombre: (n: string) => void;
  dosis: string;
  setDosis: (d: string) => void;
  frecuencia: string;
  setFrecuencia: (f: string) => void;
  duracion: string;
  setDuracion: (du: string) => void;
  indicacion: string;
  setIndicacion: (i: string) => void;
  onSubmit: (e: React.FormEvent) => void;
}

export const ModalNuevaReceta: React.FC<ModalNuevaRecetaProps> = ({
  isOpen,
  onClose,
  pacienteNom,
  docList,
  doctor,
  setDoctor,
  nombre,
  setNombre,
  dosis,
  setDosis,
  frecuencia,
  setFrecuencia,
  duracion,
  setDuracion,
  indicacion,
  setIndicacion,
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
          <button className="icon-btn" onClick={onClose} aria-label="Cerrar">
            <Icon name="x" />
          </button>
        </div>

        <form onSubmit={onSubmit}>
          <div className="modal-body">
            <div className="form-grid">
              <div className="field full">
                <label>Paciente</label>
                <input className="input" value={pacienteNom} disabled />
              </div>

              <div className="field full">
                <label>Odontólogo Prescriptor</label>
                <select
                  className="select"
                  value={doctor}
                  onChange={(e) => setDoctor(e.target.value)}
                >
                  {docList.map((d) => (
                    <option key={d.id} value={d.nombre}>
                      {d.nombre} ({d.cop}) — {d.esp}
                    </option>
                  ))}
                </select>
              </div>

              <div className="field full">
                <label style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap' }}>
                  <span>Medicamento en DCI (Denominación Común Internacional) *</span>
                  <span style={{ fontSize: '11px', color: 'var(--primary)', fontWeight: 600 }}>
                    Obligatorio Ley N° 29459 (DIGEMID/MINSA)
                  </span>
                </label>
                <input
                  className="input"
                  value={nombre}
                  onChange={(e) => setNombre(e.target.value)}
                  placeholder="Ej: Amoxicilina 500mg cápsulas (DCI obligatorio) / Opcional: Nombre de marca"
                  required
                />
                <span style={{ fontSize: '11px', color: 'var(--text-muted)', marginTop: '4px', display: 'block' }}>
                  * Por normativa sanitaria DIGEMID, el profesional debe consignar obligatoriamente la denominación genérica (DCI) y concentración.
                </span>
              </div>

              <div className="field">
                <label>Dosis</label>
                <input
                  className="input"
                  value={dosis}
                  onChange={(e) => setDosis(e.target.value)}
                  placeholder="Ej: 1 cápsula vía oral"
                  required
                />
              </div>

              <div className="field">
                <label>Frecuencia</label>
                <input
                  className="input"
                  value={frecuencia}
                  onChange={(e) => setFrecuencia(e.target.value)}
                  placeholder="Ej: Cada 8 horas"
                  required
                />
              </div>

              <div className="field">
                <label>Duración</label>
                <input
                  className="input"
                  value={duracion}
                  onChange={(e) => setDuracion(e.target.value)}
                  placeholder="Ej: Por 7 días"
                  required
                />
              </div>

              <div className="field full">
                <label>Indicaciones Adicionales</label>
                <input
                  className="input"
                  value={indicacion}
                  onChange={(e) => setIndicacion(e.target.value)}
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

