import React from 'react';
import { Icon } from '../../../shared/components/Icon';
import { ConfigFormData } from '../types/configuracion.types';

interface TabConfigSunatProps {
  formData: ConfigFormData;
  onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => void;
  onToggle: (key: keyof ConfigFormData) => void;
  onShowToast?: (msg: string) => void;
}

export const TabConfigSunat: React.FC<TabConfigSunatProps> = ({
  formData,
  onChange,
  onToggle,
  onShowToast,
}) => {
  return (
    <div className="grid g2">
      <div className="config-section-card">
        <div className="config-section-title">
          <Icon name="file" style={{ color: 'var(--primary-2)' }} />
          <span>Comprobantes Internos y Facturación Electrónica (Opcional)</span>
        </div>
        <p className="config-section-sub">
          Actualmente Dental FJL opera con recibos y comprobantes internos sin exigir RUC ni conexión SUNAT. Podrás activar un Proveedor Electrónico (PSE/OSE) más adelante cuando decidas utilizarlo.
        </p>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '14px 18px',
            borderRadius: '12px',
            background: formData.sunatHabilitado ? 'var(--ok-soft)' : 'var(--surface-2)',
            border: formData.sunatHabilitado ? '1px solid var(--ok)' : '1px solid var(--border)',
            marginBottom: '18px',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <span
              className="live-dot"
              style={!formData.sunatHabilitado ? { background: 'var(--warn)', boxShadow: 'none' } : undefined}
            />
            <div>
              <b
                style={{
                  color: formData.sunatHabilitado ? 'var(--ok)' : 'var(--text)',
                  display: 'block',
                  fontSize: '13.5px',
                }}
              >
                {formData.sunatHabilitado
                  ? 'Integración SUNAT (PSE/OSE) Habilitada'
                  : 'Integración SUNAT Desactivada (Próximamente)'}
              </b>
              <span style={{ fontSize: '12px', color: 'var(--text-soft)' }}>
                {formData.sunatHabilitado
                  ? 'Preparado para enlazar credenciales SOL/PSE cuando configures tu token'
                  : 'Operando con comprobantes internos para clínicas y odontólogos independientes'}
              </span>
            </div>
          </div>
          <label className="switch-pro" title="Activar o desactivar envío futuro a SUNAT">
            <input
              type="checkbox"
              checked={formData.sunatHabilitado}
              onChange={() => {
                onToggle('sunatHabilitado');
                onShowToast?.(
                  !formData.sunatHabilitado
                    ? 'Modo SUNAT habilitado en configuración (requerirá credenciales PSE al activar backend)'
                    : 'SUNAT desactivado: operando con comprobantes internos'
                );
              }}
            />
            <span className="slider" />
          </label>
        </div>

        <div className="form-grid" style={{ opacity: formData.sunatHabilitado ? 1 : 0.65 }}>
          <div className="field full">
            <label>Token de Autorización API SUNAT (Opcional / Futuro)</label>
            <input
              type="password"
              className="input"
              name="tokenSunat"
              placeholder="No requerido actualmente"
              value={formData.tokenSunat}
              onChange={onChange}
              disabled={!formData.sunatHabilitado}
            />
          </div>

          <div className="field">
            <label>Serie Boletas / Recibos Internos</label>
            <input
              type="text"
              className="input"
              name="serieBoleta"
              value={formData.serieBoleta}
              onChange={onChange}
            />
          </div>

          <div className="field">
            <label>Serie Facturas (Solo cuando uses SUNAT)</label>
            <input
              type="text"
              className="input"
              name="serieFactura"
              value={formData.serieFactura}
              onChange={onChange}
              disabled={!formData.sunatHabilitado}
            />
          </div>

          <div className="field full">
            <label>Serie Notas de Crédito (Solo SUNAT)</label>
            <input
              type="text"
              className="input"
              name="serieNotaCredito"
              value={formData.serieNotaCredito}
              onChange={onChange}
              disabled={!formData.sunatHabilitado}
            />
          </div>
        </div>
      </div>

      <div className="config-section-card">
        <div className="config-section-title">
          <Icon name="shield" style={{ color: 'var(--primary-2)' }} />
          <span>Estado Tributario y Automatismos de Cobro</span>
        </div>
        <p className="config-section-sub">
          Configura cómo se entregan los recibos internos al paciente mientras no se utilice facturación electrónica ante SUNAT.
        </p>

        <div
          style={{
            padding: '16px',
            borderRadius: '12px',
            background: 'var(--surface-2)',
            border: '1px solid var(--border)',
            marginBottom: '20px',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <span style={{ fontWeight: 600 }}>Estado de Conexión SUNAT:</span>
            <span className={`badge ${formData.sunatHabilitado ? 'ok' : 'warn'}`}>
              {formData.sunatHabilitado ? 'Configurado (Sandbox)' : 'En Espera (No usado aún)'}
            </span>
          </div>
          <p style={{ margin: '6px 0 0', fontSize: '12px', color: 'var(--text-muted)' }}>
            No necesitas RUC ni certificado digital tributario para usar Caja Diaria, Agenda o Historias Clínicas.
          </p>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div className="list-row-pro">
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontWeight: 600, fontSize: '13.5px' }}>Envío automático de recibo interno por correo</div>
              <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>
                Al registrar un cobro en caja, enviar una copia del comprobante de atención al paciente
              </div>
            </div>
            <label className="switch-pro">
              <input
                type="checkbox"
                checked={formData.autoSunatEmail}
                onChange={() => onToggle('autoSunatEmail')}
              />
              <span className="slider" />
            </label>
          </div>
        </div>
      </div>
    </div>
  );
};

