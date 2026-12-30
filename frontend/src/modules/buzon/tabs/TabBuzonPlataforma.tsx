import React from 'react';
import { Icon } from '../../../shared/components/Icon';
import { ComunicadoPlataforma } from '../../../shared/types/dental.types';

interface TabBuzonPlataformaProps {
  tipoDevFilter: string;
  setTipoDevFilter: (tipo: string) => void;
  filteredComunicados: ComunicadoPlataforma[];
  expandedDevId: string | null;
  setExpandedDevId: (id: string | null) => void;
  onToggleLeidoComunicado: (id: string) => void;
  onShowToast?: (msg: string, type?: 'ok' | 'warn' | 'err') => void;
}

export const TabBuzonPlataforma: React.FC<TabBuzonPlataformaProps> = ({
  tipoDevFilter,
  setTipoDevFilter,
  filteredComunicados,
  expandedDevId,
  setExpandedDevId,
  onToggleLeidoComunicado,
  onShowToast,
}) => {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
      {/* Barra de Filtros */}
      <div className="card card-pad" style={{ display: 'flex', gap: '14px', alignItems: 'center', flexWrap: 'wrap' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flex: 1 }}>
          <span style={{ fontSize: '13px', fontWeight: 600, color: 'var(--text-muted)' }}>Tipo de Novedad:</span>
          <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
            {[
              { id: 'todos', label: 'Todas las Novedades' },
              { id: 'release', label: 'Nuevas Versiones (Releases)' },
              { id: 'mantenimiento', label: 'Mantenimiento de Servidores' },
              { id: 'sunat', label: 'SUNAT & Tributario' },
              { id: 'seguridad', label: 'Seguridad & Parches' },
            ].map((t) => (
              <button
                key={t.id}
                type="button"
                className={`btn btn-sm ${tipoDevFilter === t.id ? 'btn-primary' : 'btn-ghost'}`}
                onClick={() => setTipoDevFilter(t.id)}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Listado de Comunicados de Plataforma */}
      <div className="comunicados-list">
        {filteredComunicados.map((item) => {
          const isExpanded = expandedDevId === item.id;

          return (
            <div key={item.id} className={`comunicado-card ${!item.leido ? 'no-leido' : ''}`}>
              <div className="comunicado-head">
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
                  <span
                    className={`badge ${
                      item.tipo === 'release'
                        ? 'info'
                        : item.tipo === 'mantenimiento'
                        ? 'warn'
                        : item.tipo === 'sunat'
                        ? 'ok'
                        : 'purple'
                    }`}
                    style={{ textTransform: 'uppercase', fontSize: '11px', fontWeight: 700 }}
                  >
                    {item.tipo}
                  </span>

                  {item.versionSoftware && (
                    <span className="comunicado-version-badge">
                      <Icon name="tag" size="sm" />
                      <span>{item.versionSoftware}</span>
                    </span>
                  )}

                  <span
                    className={`badge ${
                      item.prioridad === 'urgente'
                        ? 'danger'
                        : item.prioridad === 'importante'
                        ? 'warn'
                        : 'ok'
                    }`}
                  >
                    Impacto: {item.prioridad}
                  </span>

                  <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>
                    Emitido: {item.fechaPublicacion} por <b>{item.autorDesarrollador}</b>
                  </span>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <button
                    type="button"
                    className={`btn btn-sm ${item.leido ? 'btn-ghost' : 'btn-secondary'}`}
                    onClick={() => {
                      onToggleLeidoComunicado(item.id);
                      onShowToast?.(
                        item.leido ? 'Marcado como no leído' : 'Comunicado marcado como leído',
                        'ok'
                      );
                    }}
                  >
                    <Icon
                      name="check"
                      size="sm"
                      style={{ color: item.leido ? 'var(--ok)' : 'var(--text-muted)' }}
                    />
                    <span>{item.leido ? 'Leído' : 'Marcar como Leído'}</span>
                  </button>
                </div>
              </div>

              <div>
                <h3 className="comunicado-title">{item.titulo}</h3>
                <p className="comunicado-resumen mt">{item.resumen}</p>
              </div>

              {/* Contenedor expandible de detalles / Changelog */}
              {isExpanded && (
                <div className="comunicado-detalles-box">
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '6px',
                      marginBottom: '8px',
                      fontWeight: 700,
                      color: 'var(--primary)',
                    }}
                  >
                    <Icon name="file" size="sm" />
                    <span>Detalles Técnicos &amp; Changelog Completo</span>
                  </div>
                  <p style={{ margin: 0 }}>{item.contenidoDetallado}</p>

                  {item.enlaceDocumentacion && (
                    <div style={{ marginTop: '12px' }}>
                      <a
                        href={item.enlaceDocumentacion}
                        target="_blank"
                        rel="noreferrer"
                        className="btn btn-secondary btn-sm"
                        style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}
                      >
                        <Icon name="download" size="sm" />
                        <span>Ver Documentación de la Versión</span>
                      </a>
                    </div>
                  )}
                </div>
              )}

              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  paddingTop: '10px',
                  borderTop: '1px solid var(--border)',
                }}
              >
                <button
                  type="button"
                  className="btn btn-ghost btn-sm"
                  onClick={() => setExpandedDevId(isExpanded ? null : item.id)}
                >
                  <Icon name="chevron" size="sm" />
                  <span>
                    {isExpanded
                      ? 'Ocultar Changelog y Detalles'
                      : 'Ver Changelog y Notas de la Versión'}
                  </span>
                </button>

                <div style={{ fontSize: '11.5px', color: 'var(--text-muted)' }}>
                  Plataforma Dental FJL SaaS · Canal Seguro de Actualizaciones
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

