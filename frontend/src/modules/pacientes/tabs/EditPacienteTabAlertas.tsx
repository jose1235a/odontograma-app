import React from 'react';
import { Icon } from '../../../shared/components/Icon';

interface EditPacienteTabAlertasProps {
  alergias: string;
  setAlergias: (val: string) => void;
  addAlergiaPreset: (tag: string) => void;
  enfermedades: string;
  setEnfermedades: (val: string) => void;
  addEnfermedadPreset: (tag: string) => void;
  medicamentos: string;
  setMedicamentos: (val: string) => void;
  motivoConsulta: string;
  setMotivoConsulta: (val: string) => void;
}

export const EditPacienteTabAlertas: React.FC<EditPacienteTabAlertasProps> = ({
  alergias,
  setAlergias,
  addAlergiaPreset,
  enfermedades,
  setEnfermedades,
  addEnfermedadPreset,
  medicamentos,
  setMedicamentos,
  motivoConsulta,
  setMotivoConsulta,
}) => {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
      <div
        style={{
          padding: '12px 14px',
          borderRadius: '8px',
          background: 'rgba(239, 68, 68, 0.08)',
          border: '1px solid rgba(239, 68, 68, 0.25)',
          display: 'flex',
          alignItems: 'flex-start',
          gap: '10px',
        }}
      >
        <Icon name="alert" size="md" style={{ color: 'var(--danger)', marginTop: '2px' }} />
        <div style={{ fontSize: '13px' }}>
          <b style={{ color: 'var(--danger)' }}>Anamnesis Clínica & Alertas Críticas</b>
          <p style={{ margin: '2px 0 0', color: 'var(--text-muted)', fontSize: '12px' }}>
            Información crítica disponible para el odontólogo antes de procedimientos clínicos invasivos.
          </p>
        </div>
      </div>

      <div className="field full">
        <label style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span>Alergias Conocidas</span>
          <span style={{ fontSize: '11px', color: 'var(--text-muted)' }}>Presets rápidos:</span>
        </label>
        <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', marginBottom: '8px' }}>
          {['Penicilina', 'Látex', 'AINEs (Ibuprofeno)', 'Anestesia local', 'Sulfas', 'Ninguna'].map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => addAlergiaPreset(item)}
              style={{
                fontSize: '11px',
                padding: '3px 8px',
                borderRadius: '12px',
                border: '1px solid var(--border)',
                background: 'var(--surface-2)',
                color: 'var(--text)',
                cursor: 'pointer',
              }}
            >
              + {item}
            </button>
          ))}
        </div>
        <input
          className="input"
          value={alergias}
          onChange={(e) => setAlergias(e.target.value)}
          placeholder="Ej: Intolerancia al látex, alérgica a Penicilina"
        />
      </div>

      <div className="field full">
        <label style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span>Enfermedades Sistémicas / Crónicas</span>
          <span style={{ fontSize: '11px', color: 'var(--text-muted)' }}>Presets rápidos:</span>
        </label>
        <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', marginBottom: '8px' }}>
          {['Hipertensión Arterial', 'Diabetes Mellitus', 'Cardiopatía', 'Asma', 'Hepatitis', 'Ninguna'].map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => addEnfermedadPreset(item)}
              style={{
                fontSize: '11px',
                padding: '3px 8px',
                borderRadius: '12px',
                border: '1px solid var(--border)',
                background: 'var(--surface-2)',
                color: 'var(--text)',
                cursor: 'pointer',
              }}
            >
              + {item}
            </button>
          ))}
        </div>
        <input
          className="input"
          value={enfermedades}
          onChange={(e) => setEnfermedades(e.target.value)}
          placeholder="Ej: Hipertensión controlada, Diabetes tipo II"
        />
      </div>

      <div className="field full">
        <label>Medicación Habitual Actual</label>
        <input
          className="input"
          value={medicamentos}
          onChange={(e) => setMedicamentos(e.target.value)}
          placeholder="Ej: Enalapril 10mg/día, Aspirina 100mg"
        />
      </div>

      <div className="field full">
        <label>Motivo Inicial de Consulta</label>
        <textarea
          className="input"
          rows={2}
          value={motivoConsulta}
          onChange={(e) => setMotivoConsulta(e.target.value)}
          placeholder="Ej: Control de ortodoncia, dolor dental..."
        />
      </div>
    </div>
  );
};

