import React from 'react';
import { Icon } from '../../../shared/components/Icon';
import { Paciente } from '../../../shared/types/dental.types';

export interface ModalFotoPacienteAmpliadaProps {
  isOpen: boolean;
  onClose: () => void;
  paciente: Paciente;
  pacienteFoto: string | null;
  onRemovePhoto: () => void;
  onTriggerUpload: () => void;
}

export const ModalFotoPacienteAmpliada: React.FC<ModalFotoPacienteAmpliadaProps> = ({
  isOpen,
  onClose,
  paciente,
  pacienteFoto,
  onRemovePhoto,
  onTriggerUpload,
}) => {
  if (!isOpen || !pacienteFoto) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div
        className="modal"
        style={{ maxWidth: '640px', width: '92%', padding: '22px' }}
        onClick={(e) => e.stopPropagation()}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px' }}>
          <div>
            <h3 style={{ margin: 0, fontSize: '16.5px', fontWeight: 700, color: 'var(--text)' }}>
              Fotografía Clínica del Paciente
            </h3>
            <span className="sub" style={{ fontSize: '12px' }}>
              {paciente.nom} · HC-{paciente.id.toString().padStart(5, '0')} · {paciente.tipo}: {paciente.doc}
            </span>
          </div>
          <button
            type="button"
            className="icon-btn"
            onClick={onClose}
            aria-label="Cerrar visor de foto"
          >
            <Icon name="x" size="sm" />
          </button>
        </div>

        <div
          style={{
            borderRadius: '16px',
            overflow: 'hidden',
            border: '1px solid var(--border)',
            background: 'var(--surface-2)',
            display: 'grid',
            placeItems: 'center',
            maxHeight: '65vh',
            padding: '8px',
          }}
        >
          <img
            src={pacienteFoto}
            alt={paciente.nom}
            style={{
              width: '100%',
              height: 'auto',
              maxHeight: '58vh',
              objectFit: 'contain',
              borderRadius: '10px',
              display: 'block',
            }}
          />
        </div>

        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginTop: '16px',
            flexWrap: 'wrap',
            gap: '10px',
          }}
        >
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={onRemovePhoto}
            style={{ color: 'var(--danger)', border: '1px solid rgba(239, 68, 68, 0.3)' }}
          >
            <Icon name="trash" size="xs" />
            <span>Quitar Foto</span>
          </button>

          <div style={{ display: 'flex', gap: '8px' }}>
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={onTriggerUpload}
            >
              <Icon name="camera" size="xs" />
              <span>Subir Nueva Foto</span>
            </button>
            <button
              type="button"
              className="btn btn-primary btn-sm"
              onClick={onClose}
            >
              <span>Cerrar</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

