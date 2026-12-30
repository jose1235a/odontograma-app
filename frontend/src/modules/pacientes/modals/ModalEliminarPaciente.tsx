import React from 'react';
import { Icon } from '../../../shared/components/Icon';
import { Paciente } from '../../../shared/types/dental.types';

interface ModalEliminarPacienteProps {
  paciente: Paciente | null;
  onClose: () => void;
  onConfirm: () => void;
}

export const ModalEliminarPaciente: React.FC<ModalEliminarPacienteProps> = ({
  paciente,
  onClose,
  onConfirm,
}) => {
  if (!paciente) return null;

  return (
    <div className="modal-overlay">
      <div className="modal" style={{ maxWidth: '480px' }}>
        <div className="modal-head">
          <h3 style={{ color: 'var(--danger)', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Icon name="trash" size="lg" />
            <span>¿Archivar Expediente de Paciente?</span>
          </h3>
          <button className="icon-btn" onClick={onClose}>
            <Icon name="x" />
          </button>
        </div>
        <div className="modal-body">
          <p style={{ fontSize: '13.5px', color: 'var(--text)', margin: '0 0 10px 0', lineHeight: 1.5 }}>
            ¿Está seguro de archivar a <b>{paciente.nom}</b> (HC-{paciente.id.toString().padStart(5, '0')})?
          </p>
          <p style={{ fontSize: '12.5px', color: 'var(--text-muted)', margin: 0, lineHeight: 1.4 }}>
            Su historia clínica y registros contables quedarán preservados en auditoría conforme a la Ley General de Salud N° 26842, pero no figurará en la agenda activa.
          </p>
        </div>
        <div className="modal-foot">
          <button className="btn" onClick={onClose}>
            Cancelar
          </button>
          <button className="btn btn-danger" onClick={onConfirm}>
            <Icon name="trash" size="sm" />
            <span>Sí, Archivar Paciente</span>
          </button>
        </div>
      </div>
    </div>
  );
};

