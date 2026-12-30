import React from 'react';
import { Icon } from '../../../shared/components/Icon';
import { Doctor } from '../../../shared/types/dental.types';
import { AgendaEvent, getBadgeType } from '../types/agenda.types';

export interface AgendaListaViewProps {
  filteredCitas: AgendaEvent[];
  formattedDateDisplay: string;
  fechaAgenda: string;
  doctors: Doctor[];
  showAllSedes: boolean;
  onOpenNewCita: (prefill?: { doctorId?: string; hora?: string; fecha?: string }) => void;
  onSelectCita: (cita: AgendaEvent) => void;
}

export const AgendaListaView: React.FC<AgendaListaViewProps> = ({
  filteredCitas,
  formattedDateDisplay,
  fechaAgenda,
  doctors,
  showAllSedes,
  onOpenNewCita,
  onSelectCita,
}) => {
  return (
    <div className="corp-card card">
      <div className="corp-card-head">
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <Icon name="list" />
          <h3 style={{ margin: 0 }}>Listado Cronológico de Citas — {formattedDateDisplay}</h3>
        </div>
        <span className="badge badge-info">{filteredCitas.length} registros</span>
      </div>

      <div className="corp-agenda-list">
        {filteredCitas.length === 0 ? (
          <div className="agenda-empty-state">
            <Icon name="calendar" size="lg" />
            <h4>No hay citas registradas con los filtros aplicados</h4>
            <p>Prueba cambiando de fecha, doctor o limpiando el texto de búsqueda.</p>
            <button
              type="button"
              className="btn btn-primary btn-sm"
              onClick={() => onOpenNewCita({ fecha: fechaAgenda })}
            >
              <Icon name="plus" size="sm" />
              <span>Programar Cita Aquí</span>
            </button>
          </div>
        ) : (
          filteredCitas.map((cita) => {
            const docObj = doctors.find((d) => d.id === cita.doctor);

            return (
              <div
                key={cita.id}
                className="corp-agenda-row"
                onClick={() => onSelectCita(cita)}
              >
                <div className="corp-time-box">
                  <span className="h">{cita.hora}</span>
                  <span className="p">{cita.duracionMin} min</span>
                </div>

                <div className="corp-avatar">
                  {cita.paciente
                    .split(' ')
                    .map((n) => n[0])
                    .slice(0, 2)
                    .join('')}
                </div>

                <div className="corp-pat-info">
                  <div className="corp-pat-line">
                    <span className="corp-pat-name">{cita.paciente}</span>
                    <span className="badge" style={{ fontSize: '10.5px' }}>
                      {cita.hc}
                    </span>
                    {cita.telefono && (
                      <span className="corp-pat-tel">
                        <Icon name="phone" size="sm" />
                        {cita.telefono}
                      </span>
                    )}
                  </div>

                  <div className="corp-meta-line">
                    <b className="treat-text">{cita.tratamiento}</b>
                    <span className="meta-sep">•</span>
                    <span className="doc-text">{docObj?.nombre || cita.doctor}</span>
                    <span className="meta-sep">•</span>
                    <span className="corp-box-badge">{cita.box}</span>
                    {showAllSedes && cita.sedeNombre && (
                      <>
                        <span className="meta-sep">•</span>
                        <span className="badge" style={{ fontSize: '10px' }}>
                          {cita.sedeNombre}
                        </span>
                      </>
                    )}
                    {cita.notas && (
                      <>
                        <span className="meta-sep">•</span>
                        <span className="notes-text">"{cita.notas}"</span>
                      </>
                    )}
                  </div>
                </div>

                <div className="corp-row-actions">
                  <span className="ag-corp-cost">S/ {cita.costo.toFixed(2)}</span>

                  <span className={`badge ${getBadgeType(cita.estado)}`}>
                    {cita.estado}
                  </span>

                  <button
                    type="button"
                    className="btn btn-sm btn-primary"
                    onClick={(e) => {
                      e.stopPropagation();
                      onSelectCita(cita);
                    }}
                  >
                    <span>Gestionar</span>
                  </button>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};

