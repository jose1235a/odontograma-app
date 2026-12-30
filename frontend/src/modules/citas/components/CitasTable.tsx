import React from 'react';
import { Icon } from '../../../shared/components/Icon';
import { Pagination } from '../../../shared/components/Pagination';
import { AgendaEvent } from '../../agenda/AgendaModule';
import { Doctor } from '../../../shared/types/dental.types';

export interface CitasTableProps {
  citas: AgendaEvent[];
  doctors: Doctor[];
  currentPage: number;
  pageSize: number;
  totalFilteredCitas: number;
  onPageChange: (page: number) => void;
  onPageSizeChange: (size: number) => void;
  onOpenPatientFicha?: (pacienteNom: string) => void;
  onUpdateCitaStatus: (id: string, nuevoEstado: 'Confirmada' | 'Por confirmar' | 'Realizada' | 'Cancelada' | 'Programada') => void;
  onEditCita?: (cita: AgendaEvent) => void;
  onShowToast?: (msg: string) => void;
}

export const CitasTable: React.FC<CitasTableProps> = ({
  citas,
  doctors,
  currentPage,
  pageSize,
  totalFilteredCitas,
  onPageChange,
  onPageSizeChange,
  onOpenPatientFicha,
  onUpdateCitaStatus,
  onEditCita,
  onShowToast,
}) => {
  const getDocName = (docId: string) => {
    const d = doctors.find((doc) => doc.id === docId);
    return d ? d.nombre : docId;
  };

  return (
    <div className="citas-table-card">
      <div style={{ overflowX: 'auto' }}>
        <table className="citas-table">
          <thead>
            <tr>
              <th style={{ width: '130px' }}>Fecha y Hora</th>
              <th>Paciente Odontológico &amp; HC</th>
              <th>Procedimiento / Tratamiento</th>
              <th>Odontólogo a Cargo</th>
              <th>Box / Sillón</th>
              <th style={{ textAlign: 'right' }}>Arancel</th>
              <th style={{ textAlign: 'center', width: '150px' }}>Estado de la Cita</th>
              <th style={{ textAlign: 'center', width: '150px' }}>Acciones Clínicas</th>
            </tr>
          </thead>
          <tbody>
            {citas.length === 0 ? (
              <tr>
                <td colSpan={8} style={{ textAlign: 'center', padding: '36px 20px', color: 'var(--text-muted)' }}>
                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
                    <Icon name="calendar" size="lg" />
                    <b>No se encontraron citas con los filtros seleccionados</b>
                    <span style={{ fontSize: '12px' }}>Prueba cambiando el estado, profesional o término de búsqueda.</span>
                  </div>
                </td>
              </tr>
            ) : (
              citas.map((cita) => {
                return (
                  <tr key={cita.id}>
                    <td>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
                        <b style={{ color: 'var(--text)', fontSize: '13.5px' }}>{cita.hora}</b>
                        <span style={{ fontSize: '11px', color: 'var(--text-muted)' }}>{cita.fecha}</span>
                      </div>
                    </td>

                    <td>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
                        <span
                          style={{ fontWeight: 700, color: 'var(--brand)', cursor: 'pointer' }}
                          onClick={() => onOpenPatientFicha?.(cita.paciente)}
                          title="Ver ficha clínica del paciente"
                        >
                          {cita.paciente}
                        </span>
                        <span style={{ fontSize: '11px', color: 'var(--text-muted)' }}>
                          {cita.hc} · Tel: {cita.telefono || 'S/N'}
                        </span>
                      </div>
                    </td>

                    <td>
                      <span style={{ fontWeight: 600, color: 'var(--text)' }}>
                        {cita.tratamiento}
                      </span>
                      {cita.notas && (
                        <div style={{ fontSize: '11px', color: 'var(--text-muted)', fontStyle: 'italic', marginTop: '2px' }}>
                          {cita.notas}
                        </div>
                      )}
                    </td>

                    <td>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                        <Icon name="user" size="xs" style={{ color: 'var(--brand)' }} />
                        <span style={{ fontSize: '12.5px', fontWeight: 600 }}>{getDocName(cita.doctor)}</span>
                      </div>
                    </td>

                    <td>
                      <span style={{ fontSize: '12px', color: 'var(--text-soft)', background: 'var(--surface-2)', padding: '2px 8px', borderRadius: '5px' }}>
                        {cita.box}
                      </span>
                    </td>

                    <td style={{ textAlign: 'right' }}>
                      <b style={{ color: 'var(--text)', fontSize: '13px' }}>
                        S/ {cita.costo.toFixed(2)}
                      </b>
                    </td>

                    <td style={{ textAlign: 'center' }}>
                      <select
                        className={`citas-status-select is-${(cita.estado || 'programada').toLowerCase().replace(/\s+/g, '-')}`}
                        value={cita.estado || 'Programada'}
                        onChange={(e) => {
                          const nuevo = e.target.value as any;
                          onUpdateCitaStatus(cita.id, nuevo);
                          onShowToast?.(`Estado de la cita de ${cita.paciente} actualizado a "${nuevo}".`);
                        }}
                        title="Clic para cambiar el estado de la cita rápidamente"
                      >
                        <option value="Programada">Programada</option>
                        <option value="Confirmada">Confirmada</option>
                        <option value="Por confirmar">Por confirmar</option>
                        <option value="Realizada">Realizada</option>
                        <option value="Cancelada">Cancelada</option>
                      </select>
                    </td>

                    <td style={{ textAlign: 'center' }}>
                      <div className="cita-actions-cluster" style={{ justifyContent: 'center' }}>
                        {/* Botón Editar Cita */}
                        <button
                          type="button"
                          className="btn btn-secondary btn-sm"
                          style={{
                            padding: '4px 8px',
                            fontSize: '11px',
                            fontWeight: 600,
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '4px',
                          }}
                          onClick={() => onEditCita?.(cita)}
                          title="Editar fecha, horario, doctor o procedimientos de la cita"
                        >
                          <Icon name="edit" size="xs" />
                          <span>Editar</span>
                        </button>

                        {/* Abrir Ficha del Paciente */}
                        <button
                          type="button"
                          className="btn btn-secondary btn-sm"
                          style={{ padding: '4px 8px', fontSize: '11px', display: 'inline-flex', alignItems: 'center', gap: '4px' }}
                          onClick={() => onOpenPatientFicha?.(cita.paciente)}
                          title="Abrir Ficha Clínica Odontológica"
                        >
                          <Icon name="file" size="xs" />
                          <span>Ficha</span>
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      {totalFilteredCitas > 0 && (
        <div style={{ padding: '12px 18px', borderTop: '1px solid var(--border)' }}>
          <Pagination
            currentPage={currentPage}
            totalItems={totalFilteredCitas}
            pageSize={pageSize}
            onPageChange={onPageChange}
            onPageSizeChange={onPageSizeChange}
            pageSizeOptions={[6, 12]}
            labelSingular="cita"
            labelPlural="citas"
          />
        </div>
      )}
    </div>
  );
};

