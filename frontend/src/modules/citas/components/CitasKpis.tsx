import React from 'react';
import { Icon } from '../../../shared/components/Icon';

export interface CitasKpisProps {
  totalCitas: number;
  totalRealizadas: number;
  totalConfirmadas: number;
  totalPorConfirmar: number;
  totalCanceladas: number;
}

export const CitasKpis: React.FC<CitasKpisProps> = ({
  totalCitas,
  totalRealizadas,
  totalConfirmadas,
  totalPorConfirmar,
  totalCanceladas,
}) => {
  return (
    <div className="corp-kpis-grid citas-kpis-grid">
      <div className="corp-kpi-card">
        <div className="corp-kpi-top">
          <div className="corp-kpi-ic primary">
            <Icon name="calendar" size="lg" />
          </div>
          <span className="badge ok">Total</span>
        </div>
        <div>
          <div className="corp-kpi-lbl">Total Citas Registradas</div>
          <div className="corp-kpi-val">{totalCitas}</div>
        </div>
        <div className="corp-kpi-footer">
          <span className="corp-kpi-trend up">
            <Icon name="check" size="xs" /> Base activa
          </span>
          <span style={{ color: 'var(--text-muted)' }}>100% Sincronizado</span>
        </div>
      </div>

      <div className="corp-kpi-card" style={{ borderTop: '3px solid var(--ok)' }}>
        <div className="corp-kpi-top">
          <div className="corp-kpi-ic ok">
            <Icon name="check" size="lg" />
          </div>
          <span className="badge ok">Atendidas</span>
        </div>
        <div>
          <div className="corp-kpi-lbl">Citas Realizadas</div>
          <div className="corp-kpi-val" style={{ color: 'var(--ok)' }}>{totalRealizadas}</div>
        </div>
        <div className="corp-kpi-footer">
          <span className="corp-kpi-trend up">
            <Icon name="activity" size="xs" /> En box clínico
          </span>
          <span style={{ color: 'var(--text-muted)' }}>Concluidas</span>
        </div>
      </div>

      <div className="corp-kpi-card" style={{ borderTop: '3px solid var(--primary)' }}>
        <div className="corp-kpi-top">
          <div className="corp-kpi-ic primary">
            <Icon name="clock" size="lg" />
          </div>
          <span className="badge ok">Agendadas</span>
        </div>
        <div>
          <div className="corp-kpi-lbl">Citas Confirmadas</div>
          <div className="corp-kpi-val" style={{ color: 'var(--primary)' }}>{totalConfirmadas}</div>
        </div>
        <div className="corp-kpi-footer">
          <span className="corp-kpi-trend up">
            <Icon name="bell" size="xs" /> Notificadas
          </span>
          <span style={{ color: 'var(--text-muted)' }}>Confirmadas</span>
        </div>
      </div>

      <div className="corp-kpi-card" style={{ borderTop: '3px solid var(--warn)' }}>
        <div className="corp-kpi-top">
          <div className="corp-kpi-ic warn">
            <Icon name="alert" size="lg" />
          </div>
          <span className="badge warn">Pendientes</span>
        </div>
        <div>
          <div className="corp-kpi-lbl">Por Confirmar</div>
          <div className="corp-kpi-val" style={{ color: 'var(--warn)' }}>{totalPorConfirmar}</div>
        </div>
        <div className="corp-kpi-footer">
          <span className="corp-kpi-trend down">
            <Icon name="phone" size="xs" /> Llamada requerida
          </span>
          <span style={{ color: 'var(--text-muted)' }}>Recepción</span>
        </div>
      </div>

      <div className="corp-kpi-card" style={{ borderTop: '3px solid var(--err)' }}>
        <div className="corp-kpi-top">
          <div className="corp-kpi-ic" style={{ color: 'var(--err)', background: 'rgba(239, 68, 68, 0.08)', borderColor: 'rgba(239, 68, 68, 0.2)' }}>
            <Icon name="x" size="lg" />
          </div>
          <span className="badge danger">Canceladas</span>
        </div>
        <div>
          <div className="corp-kpi-lbl">Canceladas / Ausentes</div>
          <div className="corp-kpi-val" style={{ color: 'var(--err)' }}>{totalCanceladas}</div>
        </div>
        <div className="corp-kpi-footer">
          <span style={{ color: 'var(--text-muted)' }}>
            Reprogramación
          </span>
          <span style={{ color: 'var(--text-muted)' }}>Historial</span>
        </div>
      </div>
    </div>
  );
};

