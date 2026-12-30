import React from 'react';
import { Icon } from '../../../shared/components/Icon';

export interface TabHistoriaAntecedentesProps {
  onShowToast?: (msg: string, type?: 'ok' | 'warn' | 'err' | 'info') => void;
}

export const TabHistoriaAntecedentes: React.FC<TabHistoriaAntecedentesProps> = ({ onShowToast: _onShowToast }) => {
  return (
    <div className="hc-tab-content">
      <div className="grid g2">
        <div className="card card-pad">
          <h3 style={{ margin: '0 0 14px 0', fontSize: '14px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Icon name="alert" size="sm" style={{ color: 'var(--danger)' }} />
            <span>Alergias & Factores de Riesgo Clínico</span>
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
              <span className="badge danger">Alérgica a Penicilina</span>
              <span className="badge warn">Hipersensibilidad Dentinaria</span>
              <span className="badge">Tolerancia normal a Lidocaína</span>
            </div>
            <p style={{ margin: '8px 0 0 0', fontSize: '12px', color: 'var(--text-muted)', lineHeight: 1.5 }}>
              Advertencia para el operador: No prescribir derivados betalactámicos (Amoxicilina, Ampicilina). Utilizar Clindamicina o Claritromicina en caso de infección activa.
            </p>
          </div>
        </div>

        <div className="card card-pad">
          <h3 style={{ margin: '0 0 14px 0', fontSize: '14px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Icon name="shield" size="sm" style={{ color: 'var(--primary)' }} />
            <span>Consentimientos Informados Escaneados</span>
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <div className="list-row" style={{ padding: '8px 0', borderBottom: '1px solid var(--border)' }}>
              <div className="grow">
                <div style={{ fontSize: '12.5px', fontWeight: 600 }}>Consentimiento Tratamiento de Ortodoncia Fija</div>
                <div className="sub">Firmado en físico y escaneado el 15/08/2026 · Huella y firma en custodia</div>
              </div>
              <span className="badge ok">Escaneado</span>
            </div>
            <div className="list-row" style={{ padding: '8px 0' }}>
              <div className="grow">
                <div style={{ fontSize: '12.5px', fontWeight: 600 }}>Protección de Datos Personales (Ley N° 29733)</div>
                <div className="sub">Documento físico suscrito y archivado digitalmente</div>
              </div>
              <span className="badge ok">Escaneado</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

