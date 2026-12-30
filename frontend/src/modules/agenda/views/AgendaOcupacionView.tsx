import React from 'react';
import { Icon } from '../../../shared/components/Icon';
import { Doctor } from '../../../shared/types/dental.types';
import { AgendaEvent } from '../types/agenda.types';

export interface AgendaOcupacionViewProps {
  formattedDateDisplay: string;
  ocupacionPct: number;
  displayDoctors: Doctor[];
  dayCitas: AgendaEvent[];
  horasJornada: string[];
  ingresosProyectados: number;
  totalRealizadas: number;
  totalConfirmadas: number;
  totalPorConfirmar: number;
}

export const AgendaOcupacionView: React.FC<AgendaOcupacionViewProps> = ({
  formattedDateDisplay,
  ocupacionPct,
  displayDoctors,
  dayCitas,
  horasJornada,
  ingresosProyectados,
  totalRealizadas,
  totalConfirmadas,
  totalPorConfirmar,
}) => {
  return (
    <div className="agenda-ocupacion-grid">
      <div className="card ocupacion-card">
        <div className="card-head">
          <h3>
            <Icon name="activity" />
            <span>Ocupación de Consultorios Clínicos — {formattedDateDisplay}</span>
          </h3>
          <span className="badge ok">{ocupacionPct}% Ocupación General</span>
        </div>

        <div className="boxes-occupancy-list">
          {displayDoctors.map((doc, idx) => {
            const boxCitas = dayCitas.filter((c) => c.doctor === doc.id && c.estado !== 'Cancelada');
            const boxHours = boxCitas.length;
            const pct = Math.min(100, Math.round((boxHours / horasJornada.length) * 100));

            return (
              <div key={doc.id} className="box-occupancy-item">
                <div className="box-occupancy-header">
                  <div>
                    <b className="box-name">
                      Consultorio 0{idx + 1} — {doc.box || doc.esp}
                    </b>
                    <span className="box-sub">
                      {doc.nombre} ({doc.esp})
                    </span>
                  </div>
                  <div className="box-stat-numbers">
                    <span className="box-hours-txt">
                      {boxHours} de {horasJornada.length} slots ocupados
                    </span>
                    <span className="box-pct-txt">{pct}%</span>
                  </div>
                </div>

                <div className="occupancy-progress-bar">
                  <div
                    className={`occupancy-progress-fill ${pct >= 80 ? 'high' : pct >= 50 ? 'med' : 'low'}`}
                    style={{ width: `${pct}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="card financial-summary-card">
        <div className="card-head">
          <h3>
            <Icon name="card" />
            <span>Rendimiento Financiero de la Agenda</span>
          </h3>
        </div>

        <div className="financial-stats-list">
          <div className="fin-stat-row">
            <span className="fin-lbl">Ingresos Proyectados Hoy:</span>
            <b className="fin-val ok">S/ {ingresosProyectados.toFixed(2)}</b>
          </div>
          <div className="fin-stat-row">
            <span className="fin-lbl">Ticket Promedio por Cita:</span>
            <b className="fin-val">
              S/ {dayCitas.length > 0 ? (ingresosProyectados / dayCitas.length).toFixed(2) : '0.00'}
            </b>
          </div>
          <div className="fin-stat-row">
            <span className="fin-lbl">Citas Realizadas:</span>
            <b className="fin-val ok">{totalRealizadas}</b>
          </div>
          <div className="fin-stat-row">
            <span className="fin-lbl">Citas Pendientes de Atención:</span>
            <b className="fin-val warn">{totalConfirmadas + totalPorConfirmar}</b>
          </div>
        </div>

        <div className="agenda-tips-box">
          <Icon name="shield" size="sm" style={{ color: 'var(--primary)' }} />
          <div>
            <b>Optimización Asistencial:</b>
            <p>
              Para maximizar la rentabilidad de sillones, programa pacientes de ortodoncia y profilaxis en horas valle (12:00 - 15:00 hrs).
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

