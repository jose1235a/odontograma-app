import React from 'react';
import { Icon } from '../../../shared/components/Icon';
import { EstadoPaciente } from '../../../shared/types/dental.types';

interface EditPacienteTabSeguroProps {
  contactoEmergenciaNom: string;
  setContactoEmergenciaNom: (val: string) => void;
  contactoEmergenciaTel: string;
  setContactoEmergenciaTel: (val: string) => void;
  contactoEmergenciaParentesco: string;
  setContactoEmergenciaParentesco: (val: string) => void;
  edad: number;
  apoderadoNom: string;
  setApoderadoNom: (val: string) => void;
  apoderadoDoc: string;
  setApoderadoDoc: (val: string) => void;
  apoderadoTel: string;
  setApoderadoTel: (val: string) => void;
  aseguradora: string;
  setAseguradora: (val: string) => void;
  polizaSeguro: string;
  setPolizaSeguro: (val: string) => void;
  tagsStr: string;
  setTagsStr: (val: string) => void;
  est: EstadoPaciente;
  setEst: (val: EstadoPaciente) => void;
  isFav: boolean;
  setIsFav: (val: boolean) => void;
}

export const EditPacienteTabSeguro: React.FC<EditPacienteTabSeguroProps> = ({
  contactoEmergenciaNom,
  setContactoEmergenciaNom,
  contactoEmergenciaTel,
  setContactoEmergenciaTel,
  contactoEmergenciaParentesco,
  setContactoEmergenciaParentesco,
  edad,
  apoderadoNom,
  setApoderadoNom,
  apoderadoDoc,
  setApoderadoDoc,
  apoderadoTel,
  setApoderadoTel,
  aseguradora,
  setAseguradora,
  polizaSeguro,
  setPolizaSeguro,
  tagsStr,
  setTagsStr,
  est,
  setEst,
  isFav,
  setIsFav,
}) => {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
      {/* Contacto de Emergencia */}
      <div
        style={{
          border: '1px solid var(--border)',
          borderRadius: '8px',
          padding: '14px',
          background: 'var(--surface-2)',
        }}
      >
        <h4
          style={{
            margin: '0 0 10px 0',
            fontSize: '13px',
            color: 'var(--text)',
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
          }}
        >
          <Icon name="phone" size="sm" style={{ color: 'var(--ok)' }} />
          <span>Contacto de Emergencia</span>
        </h4>
        <div className="form-grid">
          <div className="field">
            <label>Nombre del Contacto</label>
            <input
              className="input"
              value={contactoEmergenciaNom}
              onChange={(e) => setContactoEmergenciaNom(e.target.value)}
              placeholder="Ej: Carlos Mendoza"
            />
          </div>
          <div className="field">
            <label>Teléfono de Emergencia</label>
            <input
              className="input"
              value={contactoEmergenciaTel}
              onChange={(e) => setContactoEmergenciaTel(e.target.value)}
              placeholder="Ej: 981 234 567"
            />
          </div>
          <div className="field full">
            <label>Parentesco</label>
            <select
              className="select"
              value={contactoEmergenciaParentesco}
              onChange={(e) => setContactoEmergenciaParentesco(e.target.value)}
            >
              <option value="Cónyuge / Pareja">Cónyuge / Pareja</option>
              <option value="Padre / Madre">Padre / Madre</option>
              <option value="Hermano/a">Hermano/a</option>
              <option value="Hijo/a">Hijo/a</option>
              <option value="Familiar">Otro Familiar</option>
              <option value="Tutor Legal">Tutor Legal</option>
            </select>
          </div>
        </div>
      </div>

      {/* Apoderado / Menor de edad */}
      {edad < 18 && (
        <div
          style={{
            border: '1px solid var(--border)',
            borderRadius: '8px',
            padding: '14px',
            background: 'rgba(59, 130, 246, 0.05)',
          }}
        >
          <h4
            style={{
              margin: '0 0 10px 0',
              fontSize: '13px',
              color: 'var(--primary)',
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
            }}
          >
            <Icon name="users" size="sm" />
            <span>Apoderado o Representante Legal (Paciente menor: {edad} años)</span>
          </h4>
          <div className="form-grid">
            <div className="field">
              <label>Nombre del Apoderado</label>
              <input
                className="input"
                value={apoderadoNom}
                onChange={(e) => setApoderadoNom(e.target.value)}
                placeholder="Ej: Patricia Alarcón R."
              />
            </div>
            <div className="field">
              <label>DNI / Documento del Apoderado</label>
              <input
                className="input"
                value={apoderadoDoc}
                onChange={(e) => setApoderadoDoc(e.target.value)}
                placeholder="Ej: 09847123"
              />
            </div>
            <div className="field full">
              <label>Teléfono del Apoderado</label>
              <input
                className="input"
                value={apoderadoTel}
                onChange={(e) => setApoderadoTel(e.target.value)}
                placeholder="Ej: 994 555 123"
              />
            </div>
          </div>
        </div>
      )}

      {/* Aseguradora y Póliza */}
      <div
        style={{
          border: '1px solid var(--border)',
          borderRadius: '8px',
          padding: '14px',
          background: 'var(--surface)',
        }}
      >
        <h4
          style={{
            margin: '0 0 10px 0',
            fontSize: '13px',
            color: 'var(--text)',
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
          }}
        >
          <Icon name="shield" size="sm" style={{ color: 'var(--primary)' }} />
          <span>Convenio o Cobertura de Seguro Dental</span>
        </h4>
        <div className="form-grid">
          <div className="field">
            <label>Aseguradora / Entidad</label>
            <select
              className="select"
              value={aseguradora}
              onChange={(e) => setAseguradora(e.target.value)}
            >
              <option value="Particular (Sin seguro)">Particular (Sin seguro)</option>
              <option value="Pacífico Seguros">Pacífico Seguros Dental</option>
              <option value="Rímac Seguros">Rímac EPS / Dental</option>
              <option value="Sanitas Perú">Sanitas EPS Odontología</option>
              <option value="Mapfre">Mapfre Dental</option>
              <option value="La Positiva">La Positiva Seguros</option>
              <option value="Plan Corporativo FJL">Plan Corporativo FJL Dental</option>
            </select>
          </div>
          <div className="field">
            <label>N° Póliza / Afiliación</label>
            <input
              className="input"
              value={polizaSeguro}
              onChange={(e) => setPolizaSeguro(e.target.value)}
              placeholder="Ej: POL-992384-01"
            />
          </div>
        </div>
      </div>

      {/* Clasificación y Estado */}
      <div className="form-grid">
        <div className="field">
          <label>Etiquetas Clínicas (separadas por coma)</label>
          <input
            className="input"
            value={tagsStr}
            onChange={(e) => setTagsStr(e.target.value)}
            placeholder="VIP, Ortodoncia, Sensibilidad"
          />
        </div>

        <div className="field">
          <label>Estado Clínico</label>
          <select
            className="select"
            value={est}
            onChange={(e) => setEst(e.target.value as EstadoPaciente)}
          >
            <option value="Activo">Activo</option>
            <option value="Inactivo">Inactivo</option>
            <option value="Moroso">Moroso (Pendiente de cobro)</option>
          </select>
        </div>

        <div className="field full">
          <label
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              cursor: 'pointer',
              marginTop: '4px',
            }}
          >
            <input
              type="checkbox"
              checked={isFav}
              onChange={(e) => setIsFav(e.target.checked)}
              style={{ width: '16px', height: '16px', cursor: 'pointer' }}
            />
            <span style={{ fontSize: '13px', fontWeight: 600, color: 'var(--text)' }}>
              Marcar como Paciente Destacado / VIP (Atención Preferencial)
            </span>
          </label>
        </div>
      </div>
    </div>
  );
};

