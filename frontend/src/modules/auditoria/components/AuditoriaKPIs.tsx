import React from 'react';
import { Icon } from '../../../shared/components/Icon';
import { EventoAuditoria } from '../../../shared/types/dental.types';

interface AuditoriaKPIsProps {
  auditoria: EventoAuditoria[];
}

export const AuditoriaKPIs: React.FC<AuditoriaKPIsProps> = ({ auditoria }) => {
  const clinicosCount = auditoria.filter((a) => a.modulo === 'Tratamiento').length;
  const cajaCount = auditoria.filter((a) => a.modulo === 'Pagos').length;
  const seguridadCount = auditoria.filter((a) => a.modulo === 'Seguridad').length;

  return (
    <div className="corp-kpis-grid">
      <div className="corp-kpi-card" style={{ borderTop: '3px solid #2563eb' }}>
        <div className="corp-kpi-top">
          <div className="corp-kpi-ic primary">
            <Icon name="activity" size="lg" />
          </div>
          <span className="badge ok">100% Auditado</span>
        </div>
        <div>
          <div className="corp-kpi-lbl">Eventos Totales</div>
          <div className="corp-kpi-val">{auditoria.length}</div>
        </div>
        <div className="corp-kpi-footer">
          <span className="corp-kpi-trend up">
            <Icon name="check" size="sm" /> Trazabilidad activa
          </span>
          <span style={{ color: 'var(--text-muted)' }}>En vivo</span>
        </div>
      </div>

      <div className="corp-kpi-card" style={{ borderTop: '3px solid #10b981' }}>
        <div className="corp-kpi-top">
          <div className="corp-kpi-ic ok">
            <Icon name="clipboard" size="lg" />
          </div>
          <span className="badge ok">Clínico</span>
        </div>
        <div>
          <div className="corp-kpi-lbl">Operaciones Clínicas</div>
          <div className="corp-kpi-val">{clinicosCount}</div>
        </div>
        <div className="corp-kpi-footer">
          <span className="corp-kpi-trend up">
            <Icon name="activity" size="sm" /> Fichas y recetas
          </span>
          <span style={{ color: 'var(--text-muted)' }}>Atenciones</span>
        </div>
      </div>

      <div className="corp-kpi-card" style={{ borderTop: '3px solid #8b5cf6' }}>
        <div className="corp-kpi-top">
          <div className="corp-kpi-ic purple">
            <Icon name="dollar" size="lg" />
          </div>
          <span className="badge ok">Contable</span>
        </div>
        <div>
          <div className="corp-kpi-lbl">Operaciones de Caja</div>
          <div className="corp-kpi-val">{cajaCount}</div>
        </div>
        <div className="corp-kpi-footer">
          <span className="corp-kpi-trend up">
            <Icon name="check" size="sm" /> Comprobantes SUNAT
          </span>
          <span style={{ color: 'var(--text-muted)' }}>Caja</span>
        </div>
      </div>

      <div className="corp-kpi-card" style={{ borderTop: '3px solid #f59e0b' }}>
        <div className="corp-kpi-top">
          <div className="corp-kpi-ic warn">
            <Icon name="shield" size="lg" />
          </div>
          <span className="badge ok">Seguro</span>
        </div>
        <div>
          <div className="corp-kpi-lbl">Control de Accesos</div>
          <div className="corp-kpi-val">{seguridadCount}</div>
        </div>
        <div className="corp-kpi-footer">
          <span className="corp-kpi-trend up">
            <Icon name="check" size="sm" /> Inicios de sesión
          </span>
          <span style={{ color: 'var(--text-muted)' }}>RBAC</span>
        </div>
      </div>
    </div>
  );
};

