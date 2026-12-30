import React from 'react';
import { Icon } from '../../../shared/components/Icon';
import { Paciente } from '../../../shared/types/dental.types';

interface OdontogramaToolbarProps {
  hidePatientPicker?: boolean;
  embedded?: boolean;
  pacientes: Paciente[];
  currentPacienteId: number;
  setCurrentPacienteId: (id: number) => void;
  currentPaciente: Paciente;
  dentition: 'perm' | 'temp';
  setDentition: (d: 'perm' | 'temp') => void;
  setSelectedTooth: (t: number) => void;
  onResetAll?: () => void;
  onSave: () => void;
  onOpenLegend?: () => void;
}

export const OdontogramaToolbar: React.FC<OdontogramaToolbarProps> = ({
  hidePatientPicker = false,
  embedded = false,
  pacientes,
  currentPacienteId,
  setCurrentPacienteId,
  currentPaciente,
  dentition,
  setDentition,
  setSelectedTooth,
  onResetAll,
  onSave,
  onOpenLegend,
}) => {
  return (
    <div className="odo-toolbar-card">
      {!hidePatientPicker ? (
        <div className="odo-toolbar-left">
          {!embedded ? (
            <div className="odo-patient-picker">
              <span className="odo-label">Paciente en Consulta:</span>
              <select
                className="select"
                style={{ minWidth: '240px' }}
                value={currentPacienteId}
                onChange={(e) => setCurrentPacienteId(Number(e.target.value))}
              >
                {pacientes.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.nom} ({p.tipo}: {p.doc})
                  </option>
                ))}
              </select>
            </div>
          ) : (
            <div className="odo-patient-badge">
              <div className="odo-patient-avatar">
                <Icon name="user" size="sm" />
              </div>
              <div>
                <span className="odo-patient-name">{currentPaciente.nom}</span>
                <span className="odo-patient-meta">
                  {currentPaciente.tipo}: {currentPaciente.doc} · HC #{currentPaciente.id.toString().padStart(5, '0')}
                </span>
              </div>
            </div>
          )}
        </div>
      ) : (
        <div className="odo-toolbar-left">
          {/* Selector de Dentición prominente */}
          <div className="odo-dentition-tabs">
            <button
              type="button"
              className={`odo-tab-btn ${dentition === 'perm' ? 'active' : ''}`}
              onClick={() => {
                setDentition('perm');
                setSelectedTooth(16);
              }}
            >
              Permanente (Adulto - 32)
            </button>
            <button
              type="button"
              className={`odo-tab-btn ${dentition === 'temp' ? 'active' : ''}`}
              onClick={() => {
                setDentition('temp');
                setSelectedTooth(55);
              }}
            >
              Temporal (Niños - 20)
            </button>
          </div>
        </div>
      )}

      <div className="odo-toolbar-right">
        {!hidePatientPicker && (
          <div className="odo-dentition-tabs">
            <button
              type="button"
              className={`odo-tab-btn ${dentition === 'perm' ? 'active' : ''}`}
              onClick={() => {
                setDentition('perm');
                setSelectedTooth(16);
              }}
            >
              Permanente (Adulto - 32)
            </button>
            <button
              type="button"
              className={`odo-tab-btn ${dentition === 'temp' ? 'active' : ''}`}
              onClick={() => {
                setDentition('temp');
                setSelectedTooth(55);
              }}
            >
              Temporal (Niños - 20)
            </button>
          </div>
        )}

        {/* Botones de acción */}
        {onOpenLegend && (
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={onOpenLegend}
            title="Abrir catálogo y leyenda de tratamientos odontológicos"
          >
            <Icon name="palette" size="sm" style={{ color: 'var(--primary)' }} />
            <span>Leyenda de Tratamientos</span>
          </button>
        )}

        <button type="button" className="btn btn-primary btn-sm" onClick={onSave}>
          <Icon name="save" size="sm" />
          <span>Guardar Odontograma</span>
        </button>
      </div>
    </div>
  );
};

