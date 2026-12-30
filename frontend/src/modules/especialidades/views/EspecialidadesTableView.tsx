import React from 'react';
import { Icon } from '../../../shared/components/Icon';
import { Especialidad } from '../../../shared/types/dental.types';

interface EspecialidadesTableViewProps {
  especialidades: Especialidad[];
  currentPage: number;
  pageSize: number;
  onSelectEspecialidadForDoctors: (esp: Especialidad) => void;
  onToggleEstado: (id: string) => void;
  onOpenEdit: (esp: Especialidad) => void;
  onDelete: (id: string, nombre: string) => void;
}

export const EspecialidadesTableView: React.FC<EspecialidadesTableViewProps> = ({
  especialidades,
  currentPage,
  pageSize,
  onSelectEspecialidadForDoctors,
  onToggleEstado,
  onOpenEdit,
  onDelete,
}) => {
  const pagedEsps = especialidades.slice((currentPage - 1) * pageSize, currentPage * pageSize);

  return (
    <div className="card" style={{ padding: 0, overflow: 'hidden', border: '1px solid var(--border)' }}>
      <div className="table-wrap">
        <table className="data esp-table">
          <thead>
            <tr>
              <th className="col-sigla">Sigla</th>
              <th className="col-nombre">Especialidad</th>
              <th className="col-sede">Sede Clínica</th>
              <th className="col-box">Consultorio</th>
              <th className="col-price">Arancel Base</th>
              <th className="col-docs">Especialistas</th>
              <th className="col-status">Estado</th>
              <th className="col-actions">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {pagedEsps.map((esp) => (
              <tr key={esp.id} style={{ opacity: esp.activa ? 1 : 0.65 }}>
                <td className="col-sigla">
                  <div
                    style={{
                      width: '28px',
                      height: '28px',
                      borderRadius: '7px',
                      background: 'var(--primary)',
                      color: '#ffffff',
                      display: 'grid',
                      placeItems: 'center',
                      fontWeight: 800,
                      fontSize: '10px',
                      letterSpacing: '0.3px',
                      boxShadow: '0 2px 4px rgba(0,0,0,0.12)',
                      margin: '0 auto',
                    }}
                  >
                    {esp.sigla}
                  </div>
                </td>
                <td className="col-nombre">
                  <span
                    style={{
                      fontWeight: 650,
                      fontSize: '12px',
                      color: 'var(--text)',
                      display: 'block',
                      whiteSpace: 'nowrap',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                    }}
                    title={esp.descripcion || esp.nombre}
                  >
                    {esp.nombre}
                  </span>
                </td>
                <td className="col-sede">
                  <span className="badge" style={{ background: 'var(--surface-2)', border: '1px solid var(--border)', fontSize: '10.5px', padding: '2px 5px' }}>
                    <Icon name="building" size="sm" style={{ marginRight: '3px' }} />
                    {esp.sedeNombre || 'Sede Central'}
                  </span>
                </td>
                <td className="col-box">
                  <span
                    style={{
                      fontSize: '11.5px',
                      color: 'var(--text-soft)',
                      whiteSpace: 'nowrap',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                      display: 'block',
                    }}
                    title={esp.consultorioSugerido}
                  >
                    {esp.consultorioSugerido ? esp.consultorioSugerido.split('(')[0].trim() : 'Consultorio'}
                  </span>
                </td>
                <td className="col-price" style={{ fontWeight: 700, color: 'var(--text)', fontSize: '12.5px' }}>
                  S/ {esp.arancelBase.toFixed(2)}
                </td>
                <td className="col-docs">
                  <button
                    type="button"
                    className="badge"
                    style={{
                      fontWeight: 600,
                      background: 'var(--primary-soft)',
                      color: 'var(--primary)',
                      border: '1px solid rgba(37, 99, 235, 0.2)',
                      cursor: 'pointer',
                      fontSize: '10.5px',
                      padding: '2px 6px',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '3px',
                      margin: '0 auto',
                    }}
                    onClick={() => onSelectEspecialidadForDoctors(esp)}
                    title="Abrir modal con los especialistas de esta rama"
                  >
                    <Icon name="user" size="sm" />
                    <span>{esp.doctoresCount} {esp.doctoresCount === 1 ? 'médico' : 'médicos'}</span>
                  </button>
                </td>
                <td className="col-status">
                  <span className={`badge ${esp.activa ? 'ok' : 'warn'}`} style={{ fontSize: '10px', padding: '2px 5px' }}>
                    {esp.activa ? 'Habilitada' : 'Pausada'}
                  </span>
                </td>
                <td className="col-actions">
                  <div className="row-actions-2-1">
                    <button
                      type="button"
                      className="act-btn primary"
                      onClick={() => onOpenEdit(esp)}
                      title="Editar especialidad y arancel"
                    >
                      <Icon name="edit" size="sm" />
                      <span>Editar</span>
                    </button>

                    <button
                      type="button"
                      className={`act-btn ${esp.activa ? 'warn' : 'primary'}`}
                      onClick={() => onToggleEstado(esp.id)}
                      title={esp.activa ? 'Pausar citas de esta especialidad' : 'Habilitar especialidad'}
                    >
                      <Icon name={esp.activa ? 'pause' : 'check'} size="sm" />
                      <span>{esp.activa ? 'Pausar' : 'Activar'}</span>
                    </button>

                    <button
                      type="button"
                      className="act-btn"
                      style={{ color: 'var(--danger)', borderColor: 'rgba(239, 68, 68, 0.3)' }}
                      onClick={() => onDelete(esp.id, esp.nombre)}
                      title="Eliminar especialidad del catálogo"
                    >
                      <Icon name="trash" size="sm" />
                      <span>Eliminar</span>
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

