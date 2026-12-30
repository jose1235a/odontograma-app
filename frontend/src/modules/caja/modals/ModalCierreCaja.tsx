import React from 'react';
import { Icon } from '../../../shared/components/Icon';
import { formatMoney } from '../../../shared/types/dental.types';
import { useTenant } from '../../../shared/context/TenantContext';

interface ModalCierreCajaProps {
  isOpen: boolean;
  onClose: () => void;
  totalEfectivo: number;
  totalTarjeta: number;
  totalDigital: number;
  totalIngresos: number;
  efectivoDeclarado: string;
  setEfectivoDeclarado: (val: string) => void;
  tarjetaDeclarado: string;
  setTarjetaDeclarado: (val: string) => void;
  digitalDeclarado: string;
  setDigitalDeclarado: (val: string) => void;
  obsCierre: string;
  setObsCierre: (val: string) => void;
  onShowToast?: (msg: string, type?: 'ok' | 'warn' | 'err') => void;
}

export const ModalCierreCaja: React.FC<ModalCierreCajaProps> = ({
  isOpen,
  onClose,
  totalEfectivo,
  totalTarjeta,
  totalDigital,
  totalIngresos,
  efectivoDeclarado,
  setEfectivoDeclarado,
  tarjetaDeclarado,
  setTarjetaDeclarado,
  digitalDeclarado,
  setDigitalDeclarado,
  obsCierre,
  setObsCierre,
  onShowToast,
}) => {
  const { activeTenant } = useTenant();
  if (!isOpen) return null;

  return (
    <div className="modal-overlay">
      <div className="modal" style={{ maxWidth: '540px' }}>
        <div className="modal-head">
          <h3>
            <Icon name="card" size="lg" />
            <span>Arqueo y Cierre de Caja del Día</span>
          </h3>
          <button className="icon-btn" onClick={onClose}>
            <Icon name="x" />
          </button>
        </div>
        <div className="modal-body">
          <div className="card" style={{ padding: '16px', marginBottom: '16px', background: 'var(--surface-2)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
              <span className="sub">Sede:</span>
              <b>{activeTenant.nombreCorto || activeTenant.nombre}</b>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
              <span className="sub">Cajero(a) a cargo:</span>
              <b>Jorge Linares (Caja Turno Mañana)</b>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span className="sub">Fecha de corte:</span>
              <b>24/10/2026 — 13:00 hrs</b>
            </div>
          </div>

          {/* Tabla de Arqueo Detallado por Medio de Pago */}
          <div style={{ marginBottom: '14px' }}>
            <div style={{ fontSize: '12px', fontWeight: 700, color: 'var(--text)', marginBottom: '8px', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
              Desglose Físico por Pasarela / Denominación
            </div>
            <div className="table-wrap">
              <table className="data" style={{ fontSize: '12.5px' }}>
                <thead>
                  <tr>
                    <th>Medio de Pago</th>
                    <th style={{ textAlign: 'right' }}>Sistema</th>
                    <th style={{ textAlign: 'right' }}>Real Declarado</th>
                    <th style={{ textAlign: 'right' }}>Diferencia</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><b>Efectivo Físico</b></td>
                    <td style={{ textAlign: 'right' }}>{formatMoney(totalEfectivo)}</td>
                    <td style={{ textAlign: 'right' }}>
                      <input
                        type="number"
                        className="input"
                        style={{ width: '90px', padding: '4px 6px', textAlign: 'right', fontSize: '12px' }}
                        value={efectivoDeclarado}
                        onChange={(e) => setEfectivoDeclarado(e.target.value)}
                      />
                    </td>
                    <td style={{ textAlign: 'right', fontWeight: 700, color: Number(efectivoDeclarado) - totalEfectivo === 0 ? 'var(--ok)' : 'var(--danger)' }}>
                      {formatMoney(Number(efectivoDeclarado || 0) - totalEfectivo)}
                    </td>
                  </tr>
                  <tr>
                    <td><b>Tarjetas POS</b></td>
                    <td style={{ textAlign: 'right' }}>{formatMoney(totalTarjeta)}</td>
                    <td style={{ textAlign: 'right' }}>
                      <input
                        type="number"
                        className="input"
                        style={{ width: '90px', padding: '4px 6px', textAlign: 'right', fontSize: '12px' }}
                        value={tarjetaDeclarado}
                        onChange={(e) => setTarjetaDeclarado(e.target.value)}
                      />
                    </td>
                    <td style={{ textAlign: 'right', fontWeight: 700, color: Number(tarjetaDeclarado) - totalTarjeta === 0 ? 'var(--ok)' : 'var(--danger)' }}>
                      {formatMoney(Number(tarjetaDeclarado || 0) - totalTarjeta)}
                    </td>
                  </tr>
                  <tr>
                    <td><b>Yape / Plin / BCP</b></td>
                    <td style={{ textAlign: 'right' }}>{formatMoney(totalDigital)}</td>
                    <td style={{ textAlign: 'right' }}>
                      <input
                        type="number"
                        className="input"
                        style={{ width: '90px', padding: '4px 6px', textAlign: 'right', fontSize: '12px' }}
                        value={digitalDeclarado}
                        onChange={(e) => setDigitalDeclarado(e.target.value)}
                      />
                    </td>
                    <td style={{ textAlign: 'right', fontWeight: 700, color: Number(digitalDeclarado) - totalDigital === 0 ? 'var(--ok)' : 'var(--danger)' }}>
                      {formatMoney(Number(digitalDeclarado || 0) - totalDigital)}
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* Total Arqueo y Observaciones */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', padding: '12px', background: 'var(--primary-soft)', border: '1px solid var(--primary)', borderRadius: '8px', fontSize: '14px' }}>
              <b>Total Arqueado en Sistema:</b>
              <b style={{ color: 'var(--primary-2)', fontSize: '15px' }}>{formatMoney(totalIngresos)}</b>
            </div>

            <div className="form-group" style={{ margin: 0 }}>
              <label className="form-label" style={{ fontSize: '12px' }}>Observaciones del Cierre de Caja:</label>
              <input
                type="text"
                className="input"
                value={obsCierre}
                onChange={(e) => setObsCierre(e.target.value)}
                placeholder="Ej. Cierre de caja sin descuadres..."
              />
            </div>
          </div>
        </div>
        <div className="modal-foot">
          <button className="btn" onClick={onClose}>
            Cancelar
          </button>
          <button
            type="button"
            className="btn btn-secondary"
            onClick={() => {
              onShowToast?.('Arqueo de caja exportado a Excel exitosamente.', 'ok');
            }}
          >
            <Icon name="download" size="sm" />
            <span>Exportar Excel</span>
          </button>
          <button
            className="btn btn-primary"
            onClick={() => {
              onClose();
              onShowToast?.('Arqueo de caja guardado y reporte PDF generado exitosamente.', 'ok');
            }}
          >
            <Icon name="file" size="sm" />
            <span>Guardar y Exportar PDF</span>
          </button>
        </div>
      </div>
    </div>
  );
};

