import React from 'react';
import { Icon } from '../../../shared/components/Icon';
import { Insumo } from '../../../shared/types/dental.types';

interface ModalAjusteStockProps {
  item: Insumo | null;
  onClose: () => void;
  cantidadAjuste: number;
  setCantidadAjuste: React.Dispatch<React.SetStateAction<number>>;
  motivoAjuste: string;
  setMotivoAjuste: (m: string) => void;
  stockResultante: number;
  estadoResultante: string;
  onConfirmAjuste: (e: React.FormEvent) => void;
}

export const ModalAjusteStock: React.FC<ModalAjusteStockProps> = ({
  item,
  onClose,
  cantidadAjuste,
  setCantidadAjuste,
  motivoAjuste,
  setMotivoAjuste,
  stockResultante,
  estadoResultante,
  onConfirmAjuste,
}) => {
  if (!item) return null;

  return (
    <div className="modal-overlay">
      <div className="modal ajuste-stock-modal">
        <div className="modal-head">
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div
              style={{
                width: '36px',
                height: '36px',
                borderRadius: '8px',
                background: 'rgba(16, 185, 129, 0.12)',
                color: 'var(--ok)',
                display: 'grid',
                placeItems: 'center',
              }}
            >
              <Icon name="plus" size="md" />
            </div>
            <div>
              <h3 style={{ margin: 0, fontSize: '15px', fontWeight: 700, color: 'var(--text)' }}>
                Ingreso de Insumos al Inventario
              </h3>
              <p style={{ margin: 0, fontSize: '11.5px', color: 'var(--text-muted)' }}>
                {item.nombre} ({item.codigo_insumo || item.id})
              </p>
            </div>
          </div>
          <button
            type="button"
            className="icon-btn"
            onClick={onClose}
            aria-label="Cerrar modal"
          >
            <Icon name="x" />
          </button>
        </div>

        <form onSubmit={onConfirmAjuste}>
          <div
            className="modal-body"
            style={{
              padding: '16px 20px',
              display: 'flex',
              flexDirection: 'column',
              gap: '14px',
            }}
          >
            {/* Banner Informativo de Consumo Automático */}
            <div
              style={{
                background: 'rgba(59, 130, 246, 0.08)',
                border: '1px solid rgba(59, 130, 246, 0.25)',
                padding: '10px 14px',
                borderRadius: '8px',
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                fontSize: '12px',
                color: 'var(--text-soft)',
                lineHeight: 1.4,
              }}
            >
              <Icon name="shield" size="sm" style={{ color: 'var(--primary)', flexShrink: 0 }} />
              <span>
                <b>Consumo Automático:</b> Los materiales se descuentan automáticamente del inventario al realizar tratamientos y procedimientos en la ficha clínica del paciente.
              </span>
            </div>

            {/* Resumen del Insumo */}
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(3, 1fr)',
                gap: '8px',
                background: 'var(--surface-2)',
                padding: '10px 12px',
                borderRadius: '8px',
                border: '1px solid var(--border)',
              }}
            >
              <div>
                <span
                  style={{
                    fontSize: '10.5px',
                    color: 'var(--text-muted)',
                    textTransform: 'uppercase',
                    fontWeight: 600,
                  }}
                >
                  Stock Actual
                </span>
                <div style={{ fontSize: '14px', fontWeight: 800, color: 'var(--text)' }}>
                  {item.stockActual}{' '}
                  <span style={{ fontSize: '11px', fontWeight: 500, color: 'var(--text-muted)' }}>
                    {item.unidad}
                  </span>
                </div>
              </div>
              <div>
                <span
                  style={{
                    fontSize: '10.5px',
                    color: 'var(--text-muted)',
                    textTransform: 'uppercase',
                    fontWeight: 600,
                  }}
                >
                  Mínimo Crítico
                </span>
                <div style={{ fontSize: '13px', fontWeight: 700, color: 'var(--text-soft)' }}>
                  {item.stockMinimo}{' '}
                  <span style={{ fontSize: '11px', fontWeight: 500, color: 'var(--text-muted)' }}>
                    {item.unidad}
                  </span>
                </div>
              </div>
              <div>
                <span
                  style={{
                    fontSize: '10.5px',
                    color: 'var(--text-muted)',
                    textTransform: 'uppercase',
                    fontWeight: 600,
                  }}
                >
                  Ubicación
                </span>
                <div
                  style={{
                    fontSize: '11.5px',
                    fontWeight: 600,
                    color: 'var(--text)',
                    whiteSpace: 'nowrap',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '4px',
                  }}
                >
                  <Icon name="pin" size="xs" style={{ color: 'var(--text-muted)' }} />
                  <span>{item.ubicacion || 'Almacén Central'}</span>
                </div>
              </div>
            </div>

            {/* Campo de Cantidad a Reponer & Atajos Rápidos */}
            <div>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  marginBottom: '6px',
                }}
              >
                <label style={{ fontSize: '12px', fontWeight: 700, color: 'var(--text)' }}>
                  Cantidad a Ingresar (+):
                </label>
                <span style={{ fontSize: '11px', color: 'var(--text-muted)' }}>
                  Unidad de medida: <b>{item.unidad}</b>
                </span>
              </div>

              <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                <button
                  type="button"
                  className="btn btn-secondary btn-sm"
                  style={{
                    width: '36px',
                    height: '36px',
                    padding: 0,
                    fontWeight: 800,
                    fontSize: '16px',
                    display: 'grid',
                    placeItems: 'center',
                  }}
                  onClick={() => setCantidadAjuste((prev) => Math.max(1, prev - 1))}
                >
                  -
                </button>
                <input
                  type="number"
                  className="input"
                  style={{
                    textAlign: 'center',
                    fontSize: '16px',
                    fontWeight: 800,
                    height: '36px',
                    flex: 1,
                    color: 'var(--ok)',
                  }}
                  min={1}
                  value={cantidadAjuste}
                  onChange={(e) => setCantidadAjuste(Math.max(1, parseInt(e.target.value) || 1))}
                  autoFocus
                  required
                />
                <button
                  type="button"
                  className="btn btn-secondary btn-sm"
                  style={{
                    width: '36px',
                    height: '36px',
                    padding: 0,
                    fontWeight: 800,
                    fontSize: '16px',
                    display: 'grid',
                    placeItems: 'center',
                  }}
                  onClick={() => setCantidadAjuste((prev) => prev + 1)}
                >
                  +
                </button>
              </div>

              {/* Atajos Rápidos (Presets) */}
              <div className="quick-chips-row">
                <span
                  style={{
                    fontSize: '11px',
                    color: 'var(--text-muted)',
                    alignSelf: 'center',
                    marginRight: '4px',
                  }}
                >
                  Atajos de Cantidad (+):
                </span>
                {[5, 10, 20, 50, 100].map((val) => (
                  <button
                    key={val}
                    type="button"
                    className="quick-chip"
                    onClick={() => setCantidadAjuste(val)}
                  >
                    +{val}
                  </button>
                ))}
              </div>
            </div>

            {/* Previsualización en Vivo del Stock Resultante */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '10px 14px',
                borderRadius: '8px',
                background: 'var(--surface-3)',
                border: '1px solid var(--border)',
              }}
            >
              <span style={{ fontSize: '12px', fontWeight: 600, color: 'var(--text-soft)' }}>
                Stock Resultante tras el Ingreso:
              </span>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <b style={{ fontSize: '15px', color: 'var(--text)' }}>
                  {stockResultante} {item.unidad}
                </b>
                <span
                  className={`badge ${
                    estadoResultante === 'Crítico'
                      ? 'danger'
                      : estadoResultante === 'Bajo'
                      ? 'warn'
                      : 'ok'
                  }`}
                  style={{ fontSize: '10px' }}
                >
                  {estadoResultante}
                </span>
              </div>
            </div>

            {/* Motivo / Justificación de la reposición */}
            <div>
              <label
                style={{
                  display: 'block',
                  fontSize: '11.5px',
                  fontWeight: 700,
                  marginBottom: '4px',
                  color: 'var(--text)',
                }}
              >
                Tipo de Ingreso:
              </label>
              <select
                className="select"
                value={motivoAjuste}
                onChange={(e) => setMotivoAjuste(e.target.value)}
                style={{ fontSize: '12.5px' }}
              >
                <option value="Compra a Proveedor">Compra a Proveedor (Pedido regular)</option>
                <option value="Compra Urgente">Compra Urgente / Farmacia local</option>
                <option value="Recarga de Almacén">Recarga desde Almacén Central</option>
                <option value="Traslado de Sede">Traslado recibido de otra Sede</option>
                <option value="Muestra Gratuita">Muestra Gratis / Regalo de Laboratorio</option>
                <option value="Ajuste de Conteo">Ajuste o Corrección de Conteo</option>
              </select>
            </div>
          </div>

          <div
            className="modal-foot"
            style={{
              display: 'flex',
              justifyContent: 'flex-end',
              gap: '8px',
              padding: '12px 20px',
              borderTop: '1px solid var(--border)',
            }}
          >
            <button
              type="button"
              className="btn btn-secondary"
              onClick={onClose}
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="btn btn-primary"
              style={{
                background: 'var(--ok)',
                borderColor: 'var(--ok)',
                color: '#fff',
                fontWeight: 700,
              }}
            >
              <Icon name="check" size="sm" />
              <span>Confirmar Ingreso (+{cantidadAjuste} {item.unidad})</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

