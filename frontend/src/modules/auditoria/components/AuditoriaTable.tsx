import React from 'react';
import { Icon } from '../../../shared/components/Icon';
import { Pagination } from '../../../shared/components/Pagination';
import { EventoAuditoria } from '../../../shared/types/dental.types';

interface AuditoriaTableProps {
  events: EventoAuditoria[];
  totalFiltered: number;
  currentPage: number;
  pageSize: number;
  onPageChange: (page: number) => void;
  onPageSizeChange: (size: number) => void;
}

export const AuditoriaTable: React.FC<AuditoriaTableProps> = ({
  events,
  totalFiltered,
  currentPage,
  pageSize,
  onPageChange,
  onPageSizeChange,
}) => {
  const getActionBadge = (accion: EventoAuditoria['accion']) => {
    switch (accion) {
      case 'Creó':
        return 'ok';
      case 'Modificó':
        return 'warn';
      case 'Anuló':
        return 'danger';
      case 'Acceso':
        return 'info';
      case 'Cierre':
        return 'purple';
      default:
        return '';
    }
  };

  return (
    <div className="card mt">
      <div className="card-head">
        <h3>
          <Icon name="shield" />
          <span>Registro de Trazabilidad y Operaciones</span>
        </h3>
        <span className="sub">{totalFiltered} eventos filtrados</span>
      </div>
      <div className="table-wrap">
        <table className="data">
          <thead>
            <tr>
              <th>Fecha / Hora</th>
              <th>Usuario</th>
              <th>Acción</th>
              <th>Módulo</th>
              <th>Afectado</th>
              <th>Detalle Operativo</th>
              <th>IP / Dispositivo</th>
            </tr>
          </thead>
          <tbody>
            {events.map((ev) => (
              <tr key={ev.id}>
                <td>
                  <div>
                    <b>{ev.fecha}</b>
                    <span className="sub" style={{ display: 'block' }}>
                      {ev.hora}
                    </span>
                  </div>
                </td>
                <td>
                  <div>
                    <b style={{ color: 'var(--text)' }}>{ev.usuario}</b>
                    <span className="sub" style={{ display: 'block' }}>
                      {ev.rol}
                    </span>
                  </div>
                </td>
                <td>
                  <span className={`badge ${getActionBadge(ev.accion)}`}>
                    {ev.accion}
                  </span>
                </td>
                <td>
                  <span className="badge" style={{ fontSize: '11px' }}>
                    {ev.modulo}
                  </span>
                </td>
                <td>
                  <span style={{ fontWeight: 600 }}>{ev.paciente}</span>
                </td>
                <td style={{ fontSize: '12.5px', maxWidth: '300px' }}>
                  {ev.detalle}
                </td>
                <td>
                  <div>
                    <span style={{ fontSize: '11.5px', color: 'var(--text-soft)' }}>
                      {ev.ip}
                    </span>
                    <span className="sub" style={{ display: 'block', fontSize: '10.5px' }}>
                      {ev.dispositivo}
                    </span>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {totalFiltered > 0 && (
        <Pagination
          currentPage={currentPage}
          totalItems={totalFiltered}
          pageSize={pageSize}
          onPageChange={onPageChange}
          onPageSizeChange={onPageSizeChange}
          pageSizeOptions={[6, 12]}
          labelSingular="registro"
          labelPlural="registros"
        />
      )}
    </div>
  );
};

