import React from 'react';
import { Icon } from '../../../shared/components/Icon';
import { AlertaTienda } from '../../../shared/types/dental.types';

interface TabBuzonTiendasProps {
  searchTiendas: string;
  setSearchTiendas: (s: string) => void;
  sedeFilter: string;
  setSedeFilter: (s: string) => void;
  catFilter: string;
  setCatFilter: (c: string) => void;
  prioridadFilter: string;
  setPrioridadFilter: (p: string) => void;
  filteredAlertas: AlertaTienda[];
  onArchivarAlerta: (id: string) => void;
  onToggleConfirmacionAlerta: (id: string) => void;
  onShowToast?: (msg: string, type?: 'ok' | 'warn' | 'err') => void;
}

export const TabBuzonTiendas: React.FC<TabBuzonTiendasProps> = ({
  searchTiendas,
  setSearchTiendas,
  sedeFilter,
  setSedeFilter,
  catFilter,
  setCatFilter,
  prioridadFilter,
  setPrioridadFilter,
  filteredAlertas,
  onArchivarAlerta,
  onToggleConfirmacionAlerta,
  onShowToast,
}) => {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
      {/* Barra de Filtros */}
      <div className="card card-pad" style={{ display: 'flex', gap: '14px', alignItems: 'center', flexWrap: 'wrap' }}>
        <div className="search" style={{ flex: 1, minWidth: '240px' }}>
          <Icon name="search" size="sm" />
          <input
            className="input"
            placeholder="Buscar alerta por título, contenido o autor..."
            value={searchTiendas}
            onChange={(e) => setSearchTiendas(e.target.value)}
          />
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <span style={{ fontSize: '13px', fontWeight: 600, color: 'var(--text-muted)' }}>Sede destino:</span>
          <select
            className="select"
            style={{ width: 'auto', minWidth: '170px' }}
            value={sedeFilter}
            onChange={(e) => setSedeFilter(e.target.value)}
          >
            <option value="todas">Todas las Sedes / General</option>
            <option value="Sede Surco">Solo Sede Surco</option>
            <option value="Sede Miraflores">Solo Sede Miraflores</option>
            <option value="Sede San Isidro">Solo Sede San Isidro</option>
          </select>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <span style={{ fontSize: '13px', fontWeight: 600, color: 'var(--text-muted)' }}>Categoría:</span>
          <select
            className="select"
            style={{ width: 'auto', minWidth: '140px' }}
            value={catFilter}
            onChange={(e) => setCatFilter(e.target.value)}
          >
            <option value="todas">Todas</option>
            <option value="caja">Caja &amp; Tesorería</option>
            <option value="mantenimiento">Mantenimiento</option>
            <option value="inventario">Inventario &amp; Stock</option>
            <option value="protocolo">Protocolos MINSA</option>
            <option value="operativa">Operativa</option>
          </select>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <span style={{ fontSize: '13px', fontWeight: 600, color: 'var(--text-muted)' }}>Prioridad:</span>
          <select
            className="select"
            style={{ width: 'auto', minWidth: '130px' }}
            value={prioridadFilter}
            onChange={(e) => setPrioridadFilter(e.target.value)}
          >
            <option value="todas">Todas</option>
            <option value="critica">Crítica</option>
            <option value="alta">Alta</option>
            <option value="media">Media</option>
            <option value="baja">Baja</option>
          </select>
        </div>
      </div>

      {/* Grilla de Tarjetas de Alertas */}
      {filteredAlertas.length > 0 ? (
        <div className="alertas-grid">
          {filteredAlertas.map((alerta) => (
            <div key={alerta.id} className={`alerta-card prioridad-${alerta.prioridad}`}>
              <div>
                <div className="alerta-head">
                  <div className="alerta-chips-row">
                    <span
                      className={`badge ${
                        alerta.prioridad === 'critica'
                          ? 'danger'
                          : alerta.prioridad === 'alta'
                          ? 'warn'
                          : alerta.prioridad === 'media'
                          ? 'info'
                          : 'ok'
                      }`}
                      style={{ textTransform: 'uppercase', fontSize: '10.5px' }}
                    >
                      {alerta.prioridad}
                    </span>

                    <span className="badge" style={{ fontSize: '11px' }}>
                      <Icon name="tag" size="sm" />
                      <span>{alerta.categoria}</span>
                    </span>

                    <span
                      className="badge"
                      style={{
                        background:
                          alerta.sucursalId === null
                            ? 'rgba(59, 130, 246, 0.12)'
                            : 'var(--surface-2)',
                        color: alerta.sucursalId === null ? 'var(--primary)' : 'var(--text)',
                        fontWeight: 700,
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '4px',
                      }}
                    >
                      <Icon name="pin" size="xs" />
                      <span>{alerta.sucursalNombre}</span>
                    </span>
                  </div>

                  <button
                    type="button"
                    className="btn-table-action"
                    onClick={() => onArchivarAlerta(alerta.id)}
                    title="Archivar comunicado"
                  >
                    <Icon name="x" size="sm" />
                  </button>
                </div>

                <h3 className="alerta-title">{alerta.titulo}</h3>
                <p className="alerta-body mt">{alerta.mensaje}</p>
              </div>

              <div className="alerta-meta-foot">
                <div className="alerta-meta-row">
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                    <Icon name="user" size="xs" />
                    <span>{alerta.autor}</span>
                  </span>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                    <Icon name="calendar" size="xs" />
                    <span>{alerta.fecha}</span>
                  </span>
                </div>

                {alerta.fechaVencimiento && (
                  <div className="alerta-meta-row" style={{ color: 'var(--text-muted)' }}>
                    <span>Vigencia: Hasta {alerta.fechaVencimiento}</span>
                    {alerta.requiereConfirmacion && (
                      <span
                        style={{
                          color: alerta.confirmada ? 'var(--ok)' : '#f97316',
                          fontWeight: 600,
                        }}
                      >
                        {alerta.confirmada ? 'Confirmado por sede' : 'Pendiente de confirmación'}
                      </span>
                    )}
                  </div>
                )}

                <div style={{ display: 'flex', gap: '8px', marginTop: '6px' }}>
                  <button
                    type="button"
                    className={`btn btn-sm ${alerta.confirmada ? 'btn-secondary' : 'btn-primary'}`}
                    style={{ flex: 1 }}
                    onClick={() => {
                      onToggleConfirmacionAlerta(alerta.id);
                      onShowToast?.(
                        alerta.confirmada
                          ? `Confirmación retirada para: ${alerta.titulo}`
                          : `Recepción confirmada en tienda para: ${alerta.titulo}`,
                        'ok'
                      );
                    }}
                  >
                    <Icon name="check" size="sm" />
                    <span>
                      {alerta.confirmada
                        ? 'Recepción Confirmada'
                        : 'Confirmar Recepción en Tienda'}
                    </span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div
          className="card card-pad"
          style={{ textAlign: 'center', padding: '48px 20px', color: 'var(--text-muted)' }}
        >
          <Icon name="check" size="lg" style={{ color: 'var(--ok)', marginBottom: '8px' }} />
          <h3 style={{ margin: 0, fontSize: '16px', color: 'var(--text)' }}>
            No hay alertas pendientes para este filtro
          </h3>
          <p style={{ margin: '4px 0 0', fontSize: '13px' }}>
            Todas las tiendas se encuentran operando con normalidad.
          </p>
        </div>
      )}
    </div>
  );
};

