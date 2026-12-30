import React from 'react';
import { Icon } from '../../../shared/components/Icon';
import { TareaInterna } from '../../../shared/types/dental.types';
import { WeekPatientData } from '../types/dashboard.types';

interface DashboardActivityTasksProps {
  slide: 'atenciones' | 'tareas';
  setSlide: (s: 'atenciones' | 'tareas') => void;
  chartMode: 'pacientes' | 'ingresos';
  setChartMode: (m: 'pacientes' | 'ingresos') => void;
  weekPatients: WeekPatientData[];
  tareas: TareaInterna[];
  setTareas: React.Dispatch<React.SetStateAction<TareaInterna[]>>;
}

export const DashboardActivityTasks: React.FC<DashboardActivityTasksProps> = ({
  slide,
  setSlide,
  chartMode,
  setChartMode,
  weekPatients,
  tareas,
  setTareas,
}) => {
  return (
    <div className="corp-card">
      <div className="corp-card-head">
        <h3>
          <Icon name={slide === 'atenciones' ? 'activity' : 'clipboard'} />
          <span>
            {slide === 'atenciones'
              ? 'Flujo Semanal de Atenciones'
              : 'Tareas Internas del Personal'}
          </span>
        </h3>
        <div className="seg">
          <button
            className={slide === 'atenciones' ? 'on' : ''}
            onClick={() => setSlide('atenciones')}
          >
            <span>Atenciones</span>
          </button>
          <button
            className={slide === 'tareas' ? 'on' : ''}
            onClick={() => setSlide('tareas')}
          >
            <span>Tareas ({tareas.filter((t) => t.estado !== 'completada').length})</span>
          </button>
        </div>
      </div>

      <div style={{ padding: '14px 18px' }}>
        {slide === 'atenciones' ? (
          /* Gráfico de Barras Operativo con Switch Pacientes/Ingresos */
          <div className="corp-bars-wrap">
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginBottom: '8px',
              }}
            >
              <span style={{ fontSize: '11.5px', color: 'var(--text-muted)', fontWeight: 600 }}>
                {chartMode === 'pacientes' ? 'Citas atendidas por día' : 'Facturación diaria'}
              </span>
              <div className="seg" style={{ transform: 'scale(0.88)', transformOrigin: 'right center' }}>
                <button
                  type="button"
                  className={chartMode === 'pacientes' ? 'on' : ''}
                  onClick={() => setChartMode('pacientes')}
                  style={{ height: '26px', padding: '0 8px', fontSize: '11.5px' }}
                >
                  <span>Pacientes</span>
                </button>
                <button
                  type="button"
                  className={chartMode === 'ingresos' ? 'on' : ''}
                  onClick={() => setChartMode('ingresos')}
                  style={{ height: '26px', padding: '0 8px', fontSize: '11.5px' }}
                >
                  <span>Ingresos (S/)</span>
                </button>
              </div>
            </div>

            <div className="corp-bars-container">
              {weekPatients.map((w, idx) => (
                <div className="corp-bar-col" key={idx}>
                  <span className="corp-bar-val">
                    {chartMode === 'pacientes' ? w.count : `S/${(w.money / 1000).toFixed(1)}k`}
                  </span>
                  <div
                    className={`corp-bar-track ${w.isPeak ? 'peak' : ''}`}
                    style={{ height: `${w.height}%` }}
                    title={`${w.count} pacientes el ${w.day}`}
                  />
                  <span className="corp-bar-day">{w.day}</span>
                </div>
              ))}
            </div>

            <div className="corp-bars-foot">
              <div>
                <span style={{ color: 'var(--text-muted)' }}>Total semana: </span>
                <b style={{ color: 'var(--text)' }}>
                  {chartMode === 'pacientes' ? '93 atenciones' : 'S/ 24,500.00'}
                </b>
              </div>
              <div>
                <span style={{ fontSize: '11.5px', color: 'var(--text-muted)' }}>
                  {chartMode === 'pacientes' ? (
                    <>Pico de atención: <b>Jueves (22)</b></>
                  ) : (
                    <>Pico de recaudación: <b>Jueves (S/ 6.1k)</b></>
                  )}
                </span>
              </div>
            </div>
          </div>
        ) : (
          /* Panel de Tareas Internas (Tabla Tareas en BD) */
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {tareas.map((t) => (
              <div
                key={t.id}
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'flex-start',
                  gap: '12px',
                  padding: '10px 12px',
                  background: 'var(--surface-2)',
                  border: '1px solid var(--border)',
                  borderRadius: '8px',
                }}
              >
                <div style={{ display: 'flex', gap: '10px', alignItems: 'flex-start' }}>
                  <button
                    type="button"
                    className="btn-check-task"
                    style={{
                      background: t.estado === 'completada' ? 'var(--ok)' : 'transparent',
                      border:
                        t.estado === 'completada'
                          ? '1.5px solid var(--ok)'
                          : '1.5px solid var(--border-strong)',
                      width: '20px',
                      height: '20px',
                      borderRadius: '4px',
                      cursor: 'pointer',
                      display: 'grid',
                      placeItems: 'center',
                      marginTop: '2px',
                      padding: 0,
                      flexShrink: 0,
                    }}
                    onClick={() => {
                      setTareas((prev) =>
                        prev.map((item) =>
                          item.id === t.id
                            ? {
                                ...item,
                                estado: item.estado === 'completada' ? 'pendiente' : 'completada',
                              }
                            : item
                        )
                      );
                    }}
                  >
                    {t.estado === 'completada' && (
                      <Icon name="check" size="sm" style={{ color: '#fff', transform: 'scale(0.8)' }} />
                    )}
                  </button>
                  <div>
                    <div
                      style={{
                        fontSize: '12.5px',
                        fontWeight: 600,
                        color: 'var(--text)',
                        textDecoration: t.estado === 'completada' ? 'line-through' : 'none',
                        opacity: t.estado === 'completada' ? 0.6 : 1,
                      }}
                    >
                      {t.titulo}
                    </div>
                    <div style={{ fontSize: '11px', color: 'var(--text-muted)', marginTop: '2px' }}>
                      {t.asignadoA} · Vence: {t.fechaLimite}
                    </div>
                  </div>
                </div>
                <span
                  className={`badge ${
                    t.prioridad === 'Alta' ? 'danger' : t.prioridad === 'Media' ? 'warn' : 'info'
                  }`}
                  style={{ fontSize: '10.5px' }}
                >
                  {t.prioridad}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

