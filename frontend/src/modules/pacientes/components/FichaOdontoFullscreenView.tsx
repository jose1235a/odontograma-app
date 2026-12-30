import React from 'react';
import { Icon } from '../../../shared/components/Icon';
import { Paciente, OdontogramaData } from '../../../shared/types/dental.types';
import { OdontoAuditItem } from '../types/fichaPaciente.types';
import { OdontogramaModule } from '../../odontograma/OdontogramaModule';

interface FichaOdontoFullscreenViewProps {
  paciente: Paciente;
  patientOdontoData: OdontogramaData;
  odontoAuditLog: OdontoAuditItem[];
  onBackToExpediente: () => void;
  onSaveOdontograma: (newData: OdontogramaData) => void;
  onShowToast?: (msg: string, type?: 'ok' | 'warn' | 'err' | 'info') => void;
}

export const FichaOdontoFullscreenView: React.FC<FichaOdontoFullscreenViewProps> = ({
  paciente,
  patientOdontoData,
  odontoAuditLog,
  onBackToExpediente,
  onSaveOdontograma,
  onShowToast,
}) => {
  return (
    <div className="ficha-odonto-single-view" style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
      <div
        className="pf-top-bar"
        style={{
          background: 'var(--surface)',
          padding: '10px 18px',
          borderRadius: 'var(--radius, 10px)',
          border: '1px solid var(--border)',
          boxShadow: 'var(--shadow-sm)',
        }}
      >
        <div className="pf-top-bar-left" style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={onBackToExpediente}
            title="Volver al expediente del paciente"
          >
            <Icon name="arrow-left" size="sm" />
            <span>Volver al Expediente</span>
          </button>
          <div className="pf-top-divider" />
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
            <span style={{ fontWeight: 700, fontSize: '15px', color: 'var(--text)' }}>
              Odontograma Clínico FDI — {paciente.nom}
            </span>
            <span className="badge" style={{ padding: '4px 8px', fontSize: '12px' }}>
              HC-{paciente.id.toString().padStart(5, '0')}
            </span>
            <span className="badge" style={{ padding: '4px 8px', fontSize: '12px' }}>
              {paciente.tipo}: {paciente.doc}
            </span>
            <span className="badge" style={{ padding: '4px 8px', fontSize: '12px' }}>
              {paciente.edad} años
            </span>
            {paciente.alergias && paciente.alergias !== 'Ninguna' && (
              <span className="badge danger" style={{ padding: '4px 8px', fontSize: '12px', display: 'inline-flex', alignItems: 'center', gap: '5px' }}>
                <Icon name="alert" size="xs" />
                <span>Alergia: {paciente.alergias}</span>
              </span>
            )}
          </div>
        </div>

        <div className="pf-top-bar-actions" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={() => onShowToast?.('Exportando odontograma del paciente a formato PDF...', 'ok')}
            title="Descargar odontograma actual en PDF"
          >
            <Icon name="download" size="sm" />
            <span>Exportar PDF</span>
          </button>
        </div>
      </div>

      <OdontogramaModule
        embedded={true}
        hideHero={true}
        hideKpis={true}
        hidePatientPicker={true}
        hideSubTabs={true}
        pacientes={[paciente]}
        selectedPacienteId={paciente.id}
        initialData={patientOdontoData}
        auditLog={odontoAuditLog}
        onSave={onSaveOdontograma}
        onShowToast={onShowToast}
      />
    </div>
  );
};

