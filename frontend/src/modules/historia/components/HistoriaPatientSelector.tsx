import React from 'react';
import { Icon } from '../../../shared/components/Icon';
import { Paciente } from '../../../shared/types/dental.types';
import { HistoriaTabType } from '../types/historia.types';

export interface HistoriaPatientSelectorProps {
  pacientes: Paciente[];
  selectedPacienteId: number;
  onSelectPaciente: (id: number) => void;
  currentPaciente?: Paciente;
  activeTab: HistoriaTabType;
  onSetActiveTab: (tab: HistoriaTabType) => void;
}

export const HistoriaPatientSelector: React.FC<HistoriaPatientSelectorProps> = ({
  pacientes,
  selectedPacienteId,
  onSelectPaciente,
  currentPaciente,
  activeTab,
  onSetActiveTab,
}) => {
  return (
    <div className="hc-patient-selector-card">
      <div className="hc-selector-left">
        <div className="hc-selector-label">
          <Icon name="users" size="sm" style={{ color: 'var(--primary)' }} />
          <span>Expediente Activo del Paciente:</span>
        </div>
        <select
          className="select hc-patient-dropdown"
          value={selectedPacienteId}
          onChange={(e) => onSelectPaciente(Number(e.target.value))}
        >
          {pacientes.map((p) => (
            <option key={p.id} value={p.id}>
              HC-{p.id.toString().padStart(5, '0')} — {p.nom} ({p.tipo}: {p.doc})
            </option>
          ))}
        </select>
      </div>

      {currentPaciente && (
        <div className="hc-patient-summary-strip">
          <div className="hc-patient-meta-item">
            <span className="lbl">Edad / Sexo:</span>
            <b>
              {currentPaciente.edad} años ({currentPaciente.sex === 'F' ? 'Mujer' : 'Varón'})
            </b>
          </div>
          <div className="hc-patient-meta-item">
            <span className="lbl">WhatsApp:</span>
            <b>{currentPaciente.tel}</b>
          </div>
          <div className="hc-patient-meta-item">
            <span className="lbl">Estado Clínico:</span>
            <span
              className={`badge ${
                currentPaciente.est === 'Activo'
                  ? 'ok'
                  : currentPaciente.est === 'Moroso'
                  ? 'warn'
                  : ''
              }`}
            >
              {currentPaciente.est}
            </span>
          </div>
          {activeTab !== 'odontograma' ? (
            <button
              className="btn btn-secondary btn-sm"
              onClick={() => onSetActiveTab('odontograma')}
              title="Ver Odontograma Dental del Paciente"
            >
              <Icon name="tooth" size="sm" style={{ color: 'var(--primary)' }} />
              <span>Ver Odontograma FDI</span>
            </button>
          ) : (
            <button
              className="btn btn-secondary btn-sm"
              onClick={() => onSetActiveTab('evoluciones')}
              title="Ver Evoluciones Clínicas (SOAP)"
            >
              <Icon name="clipboard" size="sm" style={{ color: 'var(--primary)' }} />
              <span>Ver Notas SOAP</span>
            </button>
          )}
        </div>
      )}
    </div>
  );
};

