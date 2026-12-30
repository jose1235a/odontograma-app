import React from 'react';
import { Icon } from '../../../shared/components/Icon';
import { ConfigFormData } from '../types/configuracion.types';

interface TabConfigNotificacionesProps {
  formData: ConfigFormData;
  onToggle: (key: keyof ConfigFormData) => void;
}

export const TabConfigNotificaciones: React.FC<TabConfigNotificacionesProps> = ({
  formData,
  onToggle,
}) => {
  return (
    <div className="grid g2">
      <div className="config-section-card">
        <div className="config-section-title">
          <Icon name="message" style={{ color: 'var(--ok)' }} />
          <span>Recordatorios Automatizados vía WhatsApp Business Cloud</span>
        </div>
        <p className="config-section-sub">
          Reduce la tasa de ausentismo médico enviando recordatorios inteligentes con botones de confirmación y cancelación.
        </p>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
          <div className="list-row-pro">
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontWeight: 600, fontSize: '14px' }}>Recordatorio automático 24 horas antes</div>
              <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>
                Envía un mensaje interactivo con el nombre del doctor, fecha, hora y sede de atención
              </div>
            </div>
            <label className="switch-pro">
              <input
                type="checkbox"
                checked={formData.whatsappReminder}
                onChange={() => onToggle('whatsappReminder')}
              />
              <span className="slider" />
            </label>
          </div>

          <div className="field full">
            <label>Plantilla de Mensaje WhatsApp</label>
            <textarea
              className="textarea"
              rows={4}
              defaultValue="Hola {paciente}, le recordamos su cita odontológica en Dental FC con el {doctor} el día {fecha} a las {hora}. Para confirmar responda con SI."
            />
            <span className="sub" style={{ fontSize: '11px', marginTop: '4px', display: 'block' }}>
              Variables permitidas: {'{paciente}'}, {'{doctor}'}, {'{fecha}'}, {'{hora}'}, {'{sede}'}
            </span>
          </div>
        </div>
      </div>

      <div className="config-section-card">
        <div className="config-section-title">
          <Icon name="activity" style={{ color: 'var(--primary-2)' }} />
          <span>Consentimientos Digitales y Alertas Operativas</span>
        </div>
        <p className="config-section-sub">
          Captura firmas digitales y mantén informada a la gerencia de la clínica en tiempo real.
        </p>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
          <div className="list-row-pro">
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontWeight: 600, fontSize: '13.5px' }}>Firma digital en tableta (iPad / Android)</div>
              <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>
                Habilitar captura de firma biométrica táctil para consentimientos informados en consultorio
              </div>
            </div>
            <label className="switch-pro">
              <input
                type="checkbox"
                checked={formData.tabletConsent}
                onChange={() => onToggle('tabletConsent')}
              />
              <span className="slider" />
            </label>
          </div>

          <div className="list-row-pro">
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontWeight: 600, fontSize: '13.5px' }}>Alerta de Stock Crítico de Insumos</div>
              <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>
                Notificar de inmediato al asistente y administrador cuando un insumo caiga por debajo del stock mínimo
              </div>
            </div>
            <label className="switch-pro">
              <input
                type="checkbox"
                checked={formData.stockAlert}
                onChange={() => onToggle('stockAlert')}
              />
              <span className="slider" />
            </label>
          </div>

          <div className="list-row-pro">
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontWeight: 600, fontSize: '13.5px' }}>Resumen Diario Nocturno al Director Médico</div>
              <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>
                Envío de correo a las 20:30 hrs con recaudación de caja, pacientes atendidos y citas reprogramadas
              </div>
            </div>
            <label className="switch-pro">
              <input
                type="checkbox"
                checked={formData.dailyDigest}
                onChange={() => onToggle('dailyDigest')}
              />
              <span className="slider" />
            </label>
          </div>
        </div>
      </div>
    </div>
  );
};

