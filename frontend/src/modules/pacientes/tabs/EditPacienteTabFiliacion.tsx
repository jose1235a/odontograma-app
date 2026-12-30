import React from 'react';
import { Icon } from '../../../shared/components/Icon';
import { Sexo, TipoDocumento } from '../../../shared/types/dental.types';
import { Tenant } from '../../../shared/types/dental.types';

interface EditPacienteTabFiliacionProps {
  tenants: Tenant[];
  activeTenant: Tenant;
  selectedTenantId: string;
  setSelectedTenantId: (id: string) => void;
  nombres: string;
  setNombres: (val: string) => void;
  apellidos: string;
  setApellidos: (val: string) => void;
  tipo: TipoDocumento;
  setTipo: (val: TipoDocumento) => void;
  doc: string;
  setDoc: (val: string) => void;
  fechaNac: string;
  onFechaNacChange: (val: string) => void;
  edad: number;
  setEdad: (val: number) => void;
  sex: Sexo;
  setSex: (val: Sexo) => void;
  tel: string;
  setTel: (val: string) => void;
  mail: string;
  setMail: (val: string) => void;
  dir: string;
  setDir: (val: string) => void;
}

export const EditPacienteTabFiliacion: React.FC<EditPacienteTabFiliacionProps> = ({
  tenants,
  activeTenant,
  selectedTenantId,
  setSelectedTenantId,
  nombres,
  setNombres,
  apellidos,
  setApellidos,
  tipo,
  setTipo,
  doc,
  setDoc,
  fechaNac,
  onFechaNacChange,
  edad,
  setEdad,
  sex,
  setSex,
  tel,
  setTel,
  mail,
  setMail,
  dir,
  setDir,
}) => {
  return (
    <div className="form-grid">
      {/* Selector de Sede / Sucursal de Adscripción */}
      <div
        className="field full"
        style={{
          background: 'var(--surface-2)',
          padding: '10px 14px',
          borderRadius: '8px',
          border: '1px solid var(--border)',
          marginBottom: '4px',
        }}
      >
        <label
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
            fontWeight: 700,
            color: 'var(--primary)',
            marginBottom: '4px',
          }}
        >
          <Icon name="building" size="sm" />
          <span>Sede / Clínica de Adscripción del Paciente *</span>
        </label>
        <select
          className="select"
          value={selectedTenantId}
          onChange={(e) => setSelectedTenantId(e.target.value)}
          required
        >
          {tenants.map((t) => (
            <option key={t.id} value={t.id}>
              {t.nombre} {t.id === activeTenant.id ? '(Sede Activa)' : ''}
            </option>
          ))}
        </select>
        <span
          style={{
            fontSize: '11px',
            color: 'var(--text-muted)',
            marginTop: '4px',
            display: 'block',
          }}
        >
          Expediente clínico e historial de citas adscritos a esta sede.
        </span>
      </div>

      <div className="field">
        <label>Nombres del Paciente *</label>
        <input
          className="input"
          value={nombres}
          onChange={(e) => setNombres(e.target.value)}
          required
        />
      </div>

      <div className="field">
        <label>Apellidos Completos *</label>
        <input
          className="input"
          value={apellidos}
          onChange={(e) => setApellidos(e.target.value)}
          required
        />
      </div>

      <div className="field">
        <label>Tipo de Documento</label>
        <select
          className="select"
          value={tipo}
          onChange={(e) => setTipo(e.target.value as TipoDocumento)}
        >
          <option value="DNI">DNI (Documento Nacional - Perú)</option>
          <option value="CEX">Carné de Extranjería (CEX)</option>
          <option value="PAS">Pasaporte</option>
        </select>
      </div>

      <div className="field">
        <label>Número de Documento *</label>
        <input
          className="input"
          value={doc}
          onChange={(e) => setDoc(e.target.value)}
          required
        />
      </div>

      <div className="field">
        <label>Fecha de Nacimiento</label>
        <input
          type="date"
          className="input"
          value={fechaNac}
          onChange={(e) => onFechaNacChange(e.target.value)}
          required
        />
      </div>

      <div className="field">
        <div style={{ display: 'flex', gap: '12px' }}>
          <div style={{ flex: 1 }}>
            <label>Edad (Años)</label>
            <input
              type="number"
              min="0"
              max="120"
              className="input"
              value={edad}
              onChange={(e) => setEdad(Number(e.target.value))}
              required
            />
          </div>
          <div style={{ flex: 1 }}>
            <label>Sexo Biológico</label>
            <select
              className="select"
              value={sex}
              onChange={(e) => setSex(e.target.value as Sexo)}
            >
              <option value="F">Femenino</option>
              <option value="M">Masculino</option>
              <option value="Otro">Otro</option>
            </select>
          </div>
        </div>
      </div>

      <div className="field">
        <label>Teléfono Móvil / WhatsApp *</label>
        <input
          type="tel"
          className="input"
          value={tel}
          onChange={(e) => setTel(e.target.value)}
          required
        />
      </div>

      <div className="field">
        <label>Correo Electrónico</label>
        <input
          type="email"
          className="input"
          value={mail}
          onChange={(e) => setMail(e.target.value)}
        />
      </div>

      <div className="field full">
        <label>Dirección de Residencia Fiscal</label>
        <input
          className="input"
          value={dir}
          onChange={(e) => setDir(e.target.value)}
        />
      </div>
    </div>
  );
};

