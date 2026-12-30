import React from 'react';
import { Icon } from '../../../shared/components/Icon';
import { Especialidad } from '../../../shared/types/dental.types';

interface EspecialidadesCardsViewProps {
  especialidades: Especialidad[];
  currentPage: number;
  pageSize: number;
  onSelectEspecialidadForDoctors: (esp: Especialidad) => void;
  onToggleEstado: (id: string) => void;
  onOpenEdit: (esp: Especialidad) => void;
  onDelete: (id: string, nombre: string) => void;
}

export const EspecialidadesCardsView: React.FC<EspecialidadesCardsViewProps> = ({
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
    <div className="esp-grid">
      {pagedEsps.map((esp) => (
        <div
          key={esp.id}
          className={`esp-card ${!esp.activa ? 'is-inactive' : ''}`}
        >
          {/* Barra superior de acento con color institucional */}
          <div
            className="esp-card-stripe"
            style={{ background: 'var(--primary)' }}
          />

          <div className="esp-card-header">
            <div className="esp-identity">
              <div
                className="esp-badge-sigla"
                style={{ background: 'var(--primary)' }}
              >
                {esp.sigla}
              </div>
              <div className="esp-title-box">
                <h3 className="esp-title" title={esp.nombre}>
                  {esp.nombre}
                </h3>
                <div className="esp-sede-tag">
                  <Icon name="building" size="sm" />
                  <span>{esp.sedeNombre || 'Sede Principal'}</span>
                </div>
              </div>
            </div>

            <span className={`badge ${esp.activa ? 'ok' : 'warn'}`}>
              {esp.activa ? 'Habilitada' : 'Pausada'}
            </span>
          </div>

          <p className="esp-desc">{esp.descripcion}</p>

          {/* Métricas Operativas */}
          <div className="esp-metrics-row">
            <div
              className="esp-metric-item"
              onClick={() => onSelectEspecialidadForDoctors(esp)}
              style={{ cursor: 'pointer' }}
              title="Ver especialistas colegiados asignados a esta rama"
            >
              <span className="esp-metric-lbl" style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                <Icon name="user" size="sm" />
                <span>Especialistas</span>
              </span>
              <span className="esp-metric-val" style={{ color: 'var(--primary)' }}>
                {esp.doctoresCount} {esp.doctoresCount === 1 ? 'médico' : 'médicos'}
              </span>
            </div>
            <div className="esp-metric-item">
              <span className="esp-metric-lbl">Arancel Base</span>
              <span className="esp-metric-val money">S/ {esp.arancelBase.toFixed(2)}</span>
            </div>
            <div className="esp-metric-item">
              <span className="esp-metric-lbl">Consultorio</span>
              <span
                className="esp-metric-val"
                style={{ fontSize: '11px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}
                title={esp.consultorioSugerido}
              >
                {esp.consultorioSugerido ? esp.consultorioSugerido.split('(')[0].trim() : 'General'}
              </span>
            </div>
          </div>

          {/* Footer con Switch de Activación, Editar y Eliminar */}
          <div className="esp-card-footer">
            <label className="esp-toggle-label">
              <span
                className={`esp-switch ${esp.activa ? 'active' : ''}`}
                onClick={() => onToggleEstado(esp.id)}
              >
                <span className="esp-switch-handle" />
              </span>
              <span style={{ color: esp.activa ? 'var(--text)' : 'var(--text-muted)' }}>
                {esp.activa ? 'Atendiendo' : 'Pausada'}
              </span>
            </label>

            <div style={{ display: 'flex', gap: '6px', alignItems: 'center' }}>
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                style={{ padding: '3px 8px', fontSize: '11px', display: 'inline-flex', alignItems: 'center', gap: '4px' }}
                onClick={() => onOpenEdit(esp)}
                title="Editar Especialidad"
              >
                <Icon name="edit" size="sm" />
                <span>Editar</span>
              </button>
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                style={{ padding: '3px 8px', fontSize: '11px', color: 'var(--danger)', display: 'inline-flex', alignItems: 'center' }}
                onClick={() => onDelete(esp.id, esp.nombre)}
                title="Eliminar Especialidad"
              >
                <Icon name="trash" size="sm" />
              </button>
              <button
                type="button"
                className="btn btn-ghost btn-sm"
                style={{ fontSize: '11.5px', padding: '4px 6px', color: 'var(--primary)' }}
                onClick={() => onSelectEspecialidadForDoctors(esp)}
                title="Ver modal de especialistas asignados"
              >
                <Icon name="users" size="sm" />
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

