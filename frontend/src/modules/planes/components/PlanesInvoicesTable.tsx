import React from 'react';
import { Icon } from '../../../shared/components/Icon';

interface PlanesInvoicesTableProps {
  onExportExcel: () => void;
  onExportPdf: () => void;
  onDownloadInvoice: (folio: string) => void;
}

export const PlanesInvoicesTable: React.FC<PlanesInvoicesTableProps> = ({
  onExportExcel,
  onExportPdf,
  onDownloadInvoice,
}) => {
  return (
    <div className="card mt">
      <div className="card-head">
        <div>
          <h3>
            <Icon name="card" />
            <span>Historial de Comprobantes de Suscripción SaaS</span>
          </h3>
          <span className="sub">Recibos y comprobantes de suscripción emitidos por Dental FJL</span>
        </div>
        <div style={{ display: 'flex', gap: '8px' }}>
          <button className="btn btn-sm" onClick={onExportExcel}>
            <Icon name="download" size="sm" />
            <span>Exportar Excel</span>
          </button>
          <button className="btn btn-sm" onClick={onExportPdf}>
            <Icon name="file" size="sm" />
            <span>Exportar PDF</span>
          </button>
        </div>
      </div>

      <div className="table-wrap">
        <table className="data">
          <thead>
            <tr>
              <th>Nº Comprobante</th>
              <th>Fecha de Emisión</th>
              <th>Concepto del Servicio</th>
              <th>Método de Pago</th>
              <th>Importe Total</th>
              <th>Estado</th>
              <th style={{ textAlign: 'center' }}>Descarga</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>
                <b style={{ fontFamily: 'var(--font-mono)', color: 'var(--text)' }}>
                  REC-2026-04821
                </b>
              </td>
              <td>24/10/2026</td>
              <td>Suscripción Plan Clínico Pro (Octubre - Noviembre 2026)</td>
              <td>Visa •••• 4821</td>
              <td>
                <b style={{ fontFamily: 'var(--font-mono)' }}>S/ 199.00</b>
              </td>
              <td>
                <span className="badge ok">
                  <Icon name="check" size="sm" />
                  <span>Pagado</span>
                </span>
              </td>
              <td style={{ textAlign: 'center' }}>
                <button
                  className="icon-btn"
                  title="Descargar Comprobante (PDF)"
                  onClick={() => onDownloadInvoice('REC-2026-04821')}
                >
                  <Icon name="download" size="sm" />
                </button>
              </td>
            </tr>
            <tr>
              <td>
                <b style={{ fontFamily: 'var(--font-mono)', color: 'var(--text)' }}>
                  REC-2026-04109
                </b>
              </td>
              <td>24/09/2026</td>
              <td>Suscripción Plan Clínico Pro (Septiembre - Octubre 2026)</td>
              <td>Visa •••• 4821</td>
              <td>
                <b style={{ fontFamily: 'var(--font-mono)' }}>S/ 199.00</b>
              </td>
              <td>
                <span className="badge ok">
                  <Icon name="check" size="sm" />
                  <span>Pagado</span>
                </span>
              </td>
              <td style={{ textAlign: 'center' }}>
                <button
                  className="icon-btn"
                  title="Descargar Comprobante (PDF)"
                  onClick={() => onDownloadInvoice('REC-2026-04109')}
                >
                  <Icon name="download" size="sm" />
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
};

