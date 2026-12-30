import React from 'react';
import { Icon } from '../../../shared/components/Icon';

export interface AgendaKpisProps {
  totalCitasDia: number;
  ocupacionPct: number;
  ingresosProyectados: number;
  totalConfirmadas: number;
  totalPorConfirmar: number;
  totalRealizadas: number;
  totalCanceladas: number;
}

export const AgendaKpis: React.FC<AgendaKpisProps> = ({
  totalCitasDia,
  ocupacionPct,
  ingresosProyectados,
  totalConfirmadas,
  totalPorConfirmar,
  totalRealizadas,
  totalCanceladas,
}) => {
  return (
    <div className="agenda-kpis-grid">
      <div className="agenda-kpi-card">
        <div className="agenda-kpi-top">
          <div className="agenda-kpi-ic primary">
            <Icon name="calendar" size="lg" />
          </div>
          <span className="badge ok">Jornada Activa</span>
        </div>
        <div>
          <div className="agenda-kpi-lbl">Total Citas del Día</div>
          <div className="agenda-kpi-val">{totalCitasDia}</div>
        </div>
        <div className="agenda-kpi-footer">
          <span>Ocupación estimada: {ocupacionPct}%</span>
          <span style={{ color: 'var(--primary)', fontWeight: 700 }}>
            S/ {ingresosProyectados.toFixed(2)}
          </span>
        </div>
      </div>

      <div className="agenda-kpi-card">
        <div className="agenda-kpi-top">
          <div className="agenda-kpi-ic ok">
            <Icon name="check" size="lg" />
          </div>
          <span className="badge ok">
            {totalCitasDia > 0 ? Math.round((totalConfirmadas / totalCitasDia) * 100) : 0}% confirmadas
          </span>
        </div>
        <div>
          <div className="agenda-kpi-lbl">Citas Confirmadas</div>
          <div className="agenda-kpi-val">{totalConfirmadas}</div>
        </div>
        <div className="agenda-kpi-footer">
          <span>Listos para atención</span>
          <span style={{ color: 'var(--ok)', fontWeight: 700 }}>Asistencia Asegurada</span>
        </div>
      </div>

      <div className="agenda-kpi-card">
        <div className="agenda-kpi-top">
          <div className="agenda-kpi-ic warn">
            <Icon name="clock" size="lg" />
          </div>
          <span className="badge warn">
            {totalPorConfirmar > 0 ? `${totalPorConfirmar} pendientes` : 'Al día'}
          </span>
        </div>
        <div>
          <div className="agenda-kpi-lbl">Por Confirmar</div>
          <div className="agenda-kpi-val">{totalPorConfirmar}</div>
        </div>
        <div className="agenda-kpi-footer">
          <span>Gestión de recepción</span>
          <span style={{ color: 'var(--warn)', fontWeight: 700 }}>Prioridad Contacto</span>
        </div>
      </div>

      <div className="agenda-kpi-card">
        <div className="agenda-kpi-top">
          <div className="agenda-kpi-ic purple">
            <Icon name="activity" size="lg" />
          </div>
          <span className="badge ok">{totalRealizadas} realizadas</span>
        </div>
        <div>
          <div className="agenda-kpi-lbl">Realizadas / Concluidas</div>
          <div className="agenda-kpi-val">{totalRealizadas}</div>
        </div>
        <div className="agenda-kpi-footer">
          <span>Con historia clínica al día</span>
          <span style={{ color: 'var(--text-soft)', fontWeight: 700 }}>
            {totalCanceladas > 0 ? `${totalCanceladas} cancelada(s)` : '0 cancelaciones'}
          </span>
        </div>
      </div>
    </div>
  );
};

