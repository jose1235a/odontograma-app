import React from 'react';
import { Icon } from '../../../shared/components/Icon';
import { Paciente } from '../../../shared/types/dental.types';

interface FichaPacienteTopBarProps {
  paciente: Paciente;
  onBack: () => void;
  onEditPaciente?: (paciente: Paciente) => void;
  onGoToOdontograma: () => void;
  onScheduleCita?: (pacienteNom: string) => void;
  onShowToast?: (msg: string, type?: 'ok' | 'warn' | 'err' | 'info') => void;
}

export const FichaPacienteTopBar: React.FC<FichaPacienteTopBarProps> = ({
  paciente,
  onBack,
  onEditPaciente,
  onGoToOdontograma,
  onScheduleCita,
  onShowToast,
}) => {
  return (
    <div className="pf-top-bar">
      <div className="pf-top-bar-left">
        <button
          type="button"
          className="btn btn-secondary btn-sm"
          onClick={onBack}
          title="Volver al Directorio de Pacientes"
        >
          <Icon name="arrow-left" size="sm" />
          <span>Volver a Pacientes</span>
        </button>
        <div className="pf-top-divider" />
        <nav className="pf-breadcrumbs">
          <span className="pf-breadcrumb-muted">Pacientes</span>
          <span className="pf-breadcrumb-sep">/</span>
          <span className="pf-breadcrumb-muted">Expediente Clínico</span>
          <span className="pf-breadcrumb-sep">/</span>
          <span className="pf-breadcrumb-current">{paciente.nom}</span>
        </nav>
      </div>

      <div className="pf-top-bar-actions">
        {onEditPaciente && (
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={() => onEditPaciente(paciente)}
            title="Editar datos de contacto y filiación"
          >
            <Icon name="edit" size="sm" />
            <span>Editar Datos</span>
          </button>
        )}
        <button
          type="button"
          className="btn btn-secondary btn-sm"
          onClick={() => onShowToast?.('Exportando resumen clínico del paciente a PDF...', 'ok')}
          title="Exportar ficha integral del paciente a PDF"
        >
          <Icon name="download" size="sm" />
          <span>Exportar PDF</span>
        </button>
        <button
          type="button"
          className="btn btn-secondary btn-sm"
          onClick={() => onShowToast?.('Exportando historial y atenciones a Excel...', 'ok')}
          title="Descargar historial de atenciones en Excel"
        >
          <Icon name="file" size="sm" />
          <span>Exportar Excel</span>
        </button>
        {onScheduleCita && (
          <button
            type="button"
            className="btn btn-primary btn-sm"
            onClick={() => onScheduleCita(paciente.nom)}
            title="Agendar nueva cita médica para este paciente"
          >
            <Icon name="calendar" size="sm" />
            <span>Agendar Cita</span>
          </button>
        )}
        <button
          type="button"
          className="btn btn-primary btn-sm pf-btn-odonto-cta"
          onClick={onGoToOdontograma}
          title="Ir a la pestaña del Odontograma Clínico FDI"
        >
          <Icon name="tooth" size="sm" />
          <span>Ver Odontograma</span>
        </button>
      </div>
    </div>
  );
};

