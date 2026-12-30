import React from 'react';

interface FichaPacienteModalTabPagosProps {
  isMoroso: boolean;
}

export const FichaPacienteModalTabPagos: React.FC<FichaPacienteModalTabPagosProps> = ({
  isMoroso,
}) => {
  return (
    <div className="tabpane on">
      <div className="pf-balance-card">
        <div>
          <span
            style={{
              fontSize: '11.5px',
              color: 'var(--text-muted)',
              textTransform: 'uppercase',
              letterSpacing: '0.5px',
              fontWeight: 600,
            }}
          >
            Total Facturado a la Fecha
          </span>
          <div
            style={{ fontSize: '20px', fontWeight: 800, color: 'var(--text)', marginTop: '2px' }}
          >
            S/ 2,160.00
          </div>
          <span style={{ fontSize: '12px', color: 'var(--ok)', fontWeight: 600 }}>
            S/ 1,680.00 pagados
          </span>
        </div>
        <div style={{ textAlign: 'right' }}>
          <span
            style={{
              fontSize: '11.5px',
              color: 'var(--text-muted)',
              textTransform: 'uppercase',
              letterSpacing: '0.5px',
              fontWeight: 600,
            }}
          >
            Saldo Pendiente de Cobro
          </span>
          <div
            style={{
              fontSize: '22px',
              fontWeight: 800,
              color: isMoroso ? 'var(--danger)' : 'var(--ok)',
              marginTop: '2px',
            }}
          >
            {isMoroso ? 'S/ 480.00' : 'S/ 0.00'}
          </div>
          <span
            style={{ fontSize: '11px', color: isMoroso ? 'var(--danger)' : 'var(--text-muted)' }}
          >
            {isMoroso ? '1 cuota en mora · Notificar' : 'Cuentas al día'}
          </span>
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
            <tr>
              <td>24/10/2026 09:12</td>
              <td>Control mensual de ortodoncia</td>
              <td>
                <span className="badge">Boleta B001-000425</span>
              </td>
              <td>Efectivo</td>
              <td>
                <span className="badge ok">Pagado</span>
              </td>
              <td style={{ textAlign: 'right', fontWeight: 700 }}>S/ 120.00</td>
            </tr>
            <tr>
              <td>23/10/2026 17:20</td>
              <td>Obturación en pieza 26 con resina A2</td>
              <td>
                <span className="badge">Boleta B001-000420</span>
              </td>
              <td>Tarjeta Visa</td>
              <td>
                <span className="badge ok">Pagado</span>
              </td>
              <td style={{ textAlign: 'right', fontWeight: 700 }}>S/ 280.00</td>
            </tr>
            <tr>
              <td>18/09/2026 17:00</td>
              <td>Control mensual de ortodoncia</td>
              <td>
                <span className="badge">Boleta B001-000380</span>
              </td>
              <td>Yape / Plin</td>
              <td>
                <span className="badge ok">Pagado</span>
              </td>
              <td style={{ textAlign: 'right', fontWeight: 700 }}>S/ 120.00</td>
            </tr>
            <tr>
              <td>15/08/2026 12:30</td>
              <td>Instalación de brackets metálicos</td>
              <td>
                <span className="badge">Factura F001-000035</span>
              </td>
              <td>Transferencia BCP</td>
              <td>
                <span className="badge ok">Pagado</span>
              </td>
              <td style={{ textAlign: 'right', fontWeight: 700 }}>S/ 1,800.00</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
};

