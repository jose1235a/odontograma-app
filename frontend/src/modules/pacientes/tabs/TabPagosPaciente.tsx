import React from 'react';
import { Icon } from '../../../shared/components/Icon';
import { Paciente } from '../../../shared/types/dental.types';

export interface TabPagosPacienteProps {
  paciente?: Paciente;
  pacienteNom: string;
  isMoroso: boolean;
  onShowToast?: (msg: string, type?: 'ok' | 'warn' | 'err' | 'info') => void;
}

export const TabPagosPaciente: React.FC<TabPagosPacienteProps> = ({
  paciente: _paciente,
  pacienteNom,
  isMoroso,
  onShowToast,
}) => {
  return (
    <div className="card pf-content-card">
      <div className="pf-section-intro">
        <div>
          <h4>Estado de Cuenta &amp; Historial de Transacciones</h4>
          <p>Control cronológico de cuotas, comprobantes y arqueo del paciente.</p>
        </div>
      </div>

      <div className="pf-pagos-kpi-grid">
        <div className="pf-stat-box">
          <span className="stat-label">Total Facturado</span>
          <b className="stat-value">{isMoroso ? 'S/ 2,400.00' : 'S/ 1,920.00'}</b>
          <span className="stat-sub">Presupuesto contratado</span>
        </div>

        <div className="pf-stat-box is-ok">
          <span className="stat-label">Total Cancelado</span>
          <b className="stat-value">S/ 1,920.00</b>
          <span className="stat-sub">{isMoroso ? '80% abonado a la fecha' : '100% abonado (Al día)'}</span>
        </div>

        <div className={`pf-stat-box ${isMoroso ? 'is-warning' : 'is-ok'}`}>
          <span className="stat-label">Saldo Pendiente</span>
          <b className="stat-value">{isMoroso ? 'S/ 480.00' : 'S/ 0.00'}</b>
          <span className="stat-sub">{isMoroso ? '1 cuota en mora · Vence 20/10' : 'Sin deudas pendientes'}</span>
        </div>

        <div className="pf-stat-box">
          <span className="stat-label">Último Pago</span>
          <b className="stat-value">S/ 280.00</b>
          <span className="stat-sub">23/10/2026 · Tarjeta Visa</span>
        </div>
      </div>

      <div className="table-wrap">
        <table className="data pf-table">
          <thead>
            <tr>
              <th>Fecha</th>
              <th>Concepto de Cobro</th>
              <th>Comprobante</th>
              <th>Método de Pago</th>
              <th>Estado</th>
              <th style={{ textAlign: 'right' }}>Monto</th>
            </tr>
          </thead>
          <tbody>
            {isMoroso && (
              <tr style={{ background: 'rgba(239, 68, 68, 0.04)' }}>
                <td>
                  <b>24/10/2026</b> <span style={{ color: 'var(--text-muted)', fontSize: '11px' }}>09:12</span>
                </td>
                <td>
                  <b style={{ color: 'var(--danger)' }}>Cuota 04 - Control de ortodoncia</b>
                  <div style={{ fontSize: '11px', color: 'var(--text-muted)' }}>Vencimiento: 20/10/2026 (4 días en mora)</div>
                </td>
                <td><span className="badge danger">Por Emitir</span></td>
                <td><span style={{ color: 'var(--text-muted)', fontStyle: 'italic' }}>Pendiente</span></td>
                <td><span className="badge danger">En Mora</span></td>
                <td style={{ textAlign: 'right', fontWeight: 800, color: 'var(--danger)' }}>S/ 480.00</td>
              </tr>
            )}
            <tr>
              <td>23/10/2026 <span style={{ color: 'var(--text-muted)', fontSize: '11px' }}>17:20</span></td>
              <td>Obturación en pieza 26 con resina A2</td>
              <td><span className="badge">Boleta B001-000420</span></td>
              <td>Tarjeta Visa</td>
              <td><span className="badge ok">Pagado</span></td>
              <td style={{ textAlign: 'right', fontWeight: 700 }}>S/ 280.00</td>
            </tr>
            <tr>
              <td>18/09/2026 <span style={{ color: 'var(--text-muted)', fontSize: '11px' }}>17:00</span></td>
              <td>Cuota 03 - Control mensual de ortodoncia</td>
              <td><span className="badge">Boleta B001-000380</span></td>
              <td>Yape / Plin</td>
              <td><span className="badge ok">Pagado</span></td>
              <td style={{ textAlign: 'right', fontWeight: 700 }}>S/ 120.00</td>
            </tr>
            <tr>
              <td>18/08/2026 <span style={{ color: 'var(--text-muted)', fontSize: '11px' }}>10:15</span></td>
              <td>Cuota 02 - Control mensual de ortodoncia</td>
              <td><span className="badge">Boleta B001-000350</span></td>
              <td>Efectivo</td>
              <td><span className="badge ok">Pagado</span></td>
              <td style={{ textAlign: 'right', fontWeight: 700 }}>S/ 120.00</td>
            </tr>
            <tr>
              <td>15/08/2026 <span style={{ color: 'var(--text-muted)', fontSize: '11px' }}>12:30</span></td>
              <td>Cuota 01 - Inicial brackets metálicos</td>
              <td><span className="badge">Factura F001-000035</span></td>
              <td>Transferencia BCP</td>
              <td><span className="badge ok">Pagado</span></td>
              <td style={{ textAlign: 'right', fontWeight: 700 }}>S/ 1,400.00</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
};

