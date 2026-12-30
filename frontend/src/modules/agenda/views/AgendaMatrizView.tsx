import React from 'react';
import { Icon } from '../../../shared/components/Icon';
import { Doctor } from '../../../shared/types/dental.types';
import { AgendaEvent, getBadgeType } from '../types/agenda.types';

export interface AgendaMatrizViewProps {
  filteredCitas: AgendaEvent[];
  dayCitasLength: number;
  showAllSedes: boolean;
  activeTenantName: string;
  displayDoctors: Doctor[];
  horasJornada: string[];
  fechaAgenda: string;
  onOpenNewCita: (prefill?: { doctorId?: string; hora?: string; fecha?: string }) => void;
  onSelectCita: (cita: AgendaEvent) => void;
}

export const AgendaMatrizView: React.FC<AgendaMatrizViewProps> = ({
  filteredCitas,
  dayCitasLength,
  showAllSedes,
  activeTenantName,
  displayDoctors,
  horasJornada,
  fechaAgenda,
  onOpenNewCita,
  onSelectCita,
}) => {
  return (
    <div className="agenda-matrix-wrap card">
      <div className="agenda-matrix-header-info">
        <div className="matrix-legend-row">
          <span className="legend-chip ok">
            <span className="dot ok" /> Realizada
          </span>
          <span className="legend-chip info">
            <span className="dot info" /> Confirmada
          </span>
          <span className="legend-chip warn">
            <span className="dot warn" /> Por Confirmar
          </span>
          <span className="legend-chip danger">
            <span className="dot danger" /> Cancelada
          </span>
          <span className="legend-chip slot-vacant-chip">
            <span className="dot dot-vacant" /> Slot Disponible (Clic para agendar)
          </span>
        </div>
        <span className="matrix-counter-txt">
          Mostrando {filteredCitas.length} de {dayCitasLength} citas programadas{' '}
          {showAllSedes ? 'en todas las sedes' : `en ${activeTenantName}`}
        </span>
      </div>

      <div
        className="agenda-matrix"
        style={{
          gridTemplateColumns: `80px repeat(${displayDoctors.length}, minmax(220px, 1fr))`,
        }}
      >
        {/* Cabecera Hora */}
        <div className="ag-matrix-h time-col">
          <span>HORARIO</span>
        </div>

        {/* Cabeceras de Especialistas y Boxes */}
        {displayDoctors.map((doc, idx) => (
          <div className="ag-matrix-h doc-col" key={doc.id}>
            <div className="ag-doc-badge-avatar">
              {doc.nombre
                .split(' ')
                .map((n) => n[0])
                .slice(0, 2)
                .join('')}
            </div>
            <div className="ag-doc-meta">
              <b className="ag-doc-name">{doc.nombre}</b>
              <span className="ag-doc-box">
                <Icon name="tooth" size="sm" />
                <span>
                  Consultorio {idx + 1} · {doc.esp}
                </span>
              </span>
            </div>
          </div>
        ))}

        {/* Celdas Horarias */}
        {horasJornada.map((h) => (
          <React.Fragment key={h}>
            <div className="ag-matrix-time">
              <span className="time-val">{h}</span>
              <span className="time-sub">hrs</span>
            </div>

            {displayDoctors.map((doc) => {
              const citaSlot = filteredCitas.find((c) => c.hora === h && c.doctor === doc.id);

              return (
                <div
                  className={`ag-matrix-slot ${citaSlot ? 'occupied' : 'vacant'}`}
                  key={`${h}-${doc.id}`}
                  onClick={() => {
                    if (!citaSlot) {
                      onOpenNewCita({
                        doctorId: doc.id,
                        hora: h,
                        fecha: fechaAgenda,
                      });
                    }
                  }}
                >
                  {citaSlot ? (
                    <div
                      className={`ag-corp-card ${getBadgeType(citaSlot.estado)}`}
                      onClick={(e) => {
                        e.stopPropagation();
                        onSelectCita(citaSlot);
                      }}
                      title={`Clic para gestionar cita de ${citaSlot.paciente}`}
                    >
                      <div className="ag-corp-head">
                        <span className="ag-corp-pat">{citaSlot.paciente}</span>
                        <span
                          className={`badge ${getBadgeType(citaSlot.estado)}`}
                          style={{ fontSize: '9.5px', padding: '1px 6px' }}
                        >
                          {citaSlot.estado}
                        </span>
                      </div>

                      <span className="ag-corp-treat">{citaSlot.tratamiento}</span>

                      <div className="ag-corp-foot">
                        <span className="ag-corp-hc">
                          {citaSlot.hc} · {citaSlot.duracionMin}m
                        </span>
                        <span className="ag-corp-cost">S/ {citaSlot.costo.toFixed(2)}</span>
                      </div>
                    </div>
                  ) : (
                    <div className="slot-empty-prompt">
                      <Icon name="plus" size="sm" />
                      <span>Agendar {h}</span>
                    </div>
                  )}
                </div>
              );
            })}
          </React.Fragment>
        ))}
      </div>
    </div>
  );
};

