import React from 'react';
import { Icon } from '../../../shared/components/Icon';

interface ExcelIntegrityRulesProps {
  validateDni: boolean;
  setValidateDni: (val: boolean) => void;
  overwriteDuplicates: boolean;
  setOverwriteDuplicates: (val: boolean) => void;
  sanitizePhones: boolean;
  setSanitizePhones: (val: boolean) => void;
  atomicTransaction: boolean;
  setAtomicTransaction: (val: boolean) => void;
}

export const ExcelIntegrityRules: React.FC<ExcelIntegrityRulesProps> = ({
  validateDni,
  setValidateDni,
  overwriteDuplicates,
  setOverwriteDuplicates,
  sanitizePhones,
  setSanitizePhones,
  atomicTransaction,
  setAtomicTransaction,
}) => {
  return (
    <div className="card excel-params-card">
      <div className="card-head">
        <h3>
          <Icon name="shield" size="sm" />
          <span>Reglas de Integridad &amp; Inserción</span>
        </h3>
        <span className="sub">Control de consistencia</span>
      </div>

      <div className="params-list">
        <label className="param-item">
          <input
            type="checkbox"
            checked={validateDni}
            onChange={(e) => setValidateDni(e.target.checked)}
          />
          <div className="param-text">
            <b>Validar duplicados por DNI / RUC</b>
            <span>Omite la inserción si el documento de identidad ya existe en la base de datos de la clínica.</span>
          </div>
        </label>

        <label className="param-item">
          <input
            type="checkbox"
            checked={overwriteDuplicates}
            onChange={(e) => setOverwriteDuplicates(e.target.checked)}
          />
          <div className="param-text">
            <b>Actualizar datos si el registro ya existe</b>
            <span>Sobrescribe teléfonos, correos y domicilios existentes con los datos del archivo importado.</span>
          </div>
        </label>

        <label className="param-item">
          <input
            type="checkbox"
            checked={sanitizePhones}
            onChange={(e) => setSanitizePhones(e.target.checked)}
          />
          <div className="param-text">
            <b>Normalizar teléfonos móviles (+51)</b>
            <span>Limpia guiones y espacios garantizando 9 dígitos numéricos para integraciones con WhatsApp API.</span>
          </div>
        </label>

        <label className="param-item">
          <input
            type="checkbox"
            checked={atomicTransaction}
            onChange={(e) => setAtomicTransaction(e.target.checked)}
          />
          <div className="param-text">
            <b>Transacción Atómica (Rollback de Seguridad)</b>
            <span>Revierte completamente la operación en caso de detectar incongruencias críticas en alguna fila.</span>
          </div>
        </label>
      </div>

      <div className="backend-readiness-notice">
        <Icon name="database" size="sm" style={{ color: 'var(--primary-2)' }} />
        <div>
          <b>Módulo preparado para conexión de Backend</b>
          <p>
            Este módulo expone la interfaz para el endpoint REST <code>POST /api/v1/import/excel</code> con parseo <code>multipart/form-data</code>.
          </p>
        </div>
      </div>
    </div>
  );
};

