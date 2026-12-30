import React from 'react';
import { Icon } from '../../../shared/components/Icon';
import { PatientPaymentProfile, PatientTransaction } from '../types/caja.types';
import '../CajaCuentaEstado.css';

interface CajaRecentPaymentsCardProps {
  currentPatient: PatientPaymentProfile;
  currentPatientTransactions: PatientTransaction[];
  onOpenVoucher: (tx: PatientTransaction) => void;
  onDeleteTx?: (id: string) => void;
  onAnularTx?: (id: string) => void;
  onNavigate?: (view: any) => void;
  onShowToast?: (msg: string, type?: 'ok' | 'warn' | 'err') => void;
}

export const CajaRecentPaymentsCard: React.FC<CajaRecentPaymentsCardProps> = ({
  currentPatient,
  currentPatientTransactions,
  onOpenVoucher,
  onDeleteTx,
  onAnularTx,
  onNavigate,
  onShowToast,
}) => {
  return (
    <div className="card caja-recent-payments-card">
      <div className="caja-recent-head">
        <h3>
          <Icon name="receipt" size="sm" />
          <span>Abonos Recientes — {currentPatient.nom}</span>
        </h3>
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          <button
            type="button"
            className="icon-btn"
            style={{ width: '28px', height: '28px' }}
            onClick={() => {
              onShowToast?.(`Exportando estado de abonos de ${currentPatient.nom} a Excel...`, 'ok');
            }}
            title="Exportar abonos del paciente a Excel"
          >
            <Icon name="download" size="xs" />
          </button>
          <button
            type="button"
            className="icon-btn"
            style={{ width: '28px', height: '28px' }}
            onClick={() => {
              onShowToast?.(`Generando reporte de abonos de ${currentPatient.nom} en PDF...`, 'ok');
            }}
            title="Exportar comprobantes y abonos a PDF"
          >
            <Icon name="file" size="xs" />
          </button>
          {onNavigate && (
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              style={{ padding: '3px 8px', fontSize: '11.5px' }}
              onClick={() => onNavigate('reportes')}
              title="Abrir Central de Reportes e Informes"
            >
              <Icon name="file" size="xs" />
              <span>Ver en Reportes</span>
            </button>
          )}
        </div>
      </div>

      <div className="caja-recent-list">
        {currentPatientTransactions.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '24px', color: 'var(--text-muted)', fontSize: '13px' }}>
            No hay abonos previos registrados para este paciente.
          </div>
        ) : (
          currentPatientTransactions.slice(0, 4).map((tx) => (
            <div key={tx.id} className="caja-recent-item">
              <div className="caja-recent-item-main">
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                  <span className="caja-tx-date">{tx.fecha}</span>
                  {tx.comprobanteSerieNumero && (
                    <span className="caja-tx-comp-badge">{tx.comprobanteSerieNumero}</span>
                  )}
                  <span className={`caja-tx-method-pill ${tx.metodo.toLowerCase()}`}>{tx.metodo}</span>
                  {tx.estado === 'Anulada' && (
                    <span
                      className="badge err"
                      style={{ fontSize: '10px', fontWeight: 700 }}
                      title={tx.obs || 'Comprobante anulado formalmente'}
                    >
                      ANULADA (NC)
                    </span>
                  )}
                </div>
                <span className="caja-recent-item-concept">{tx.concepto}</span>
              </div>
              <div className="caja-recent-item-amount">
                <span
                  className="caja-tx-monto"
                  style={
                    tx.estado === 'Anulada'
                      ? { textDecoration: 'line-through', opacity: 0.6, color: 'var(--danger)' }
                      : undefined
                  }
                >
                  S/. {tx.monto.toFixed(2)}
                </span>
                <div className="caja-table-actions">
                  <button
                    type="button"
                    className="icon-btn"
                    onClick={() => onOpenVoucher(tx)}
                    title="Ver Comprobante Digital / Exportar PDF"
                    style={{ width: '28px', height: '28px' }}
                  >
                    <Icon name="eye" size="sm" />
                  </button>
                  {tx.estado === 'Anulada' ? (
                    <span
                      style={{
                        fontSize: '11px',
                        color: 'var(--danger)',
                        fontWeight: 600,
                        padding: '2px 6px',
                        background: 'rgba(239, 68, 68, 0.08)',
                        borderRadius: '4px',
                      }}
                      title="Comprobante anulado e inmutable según R.S. 007-99/SUNAT"
                    >
                      Nota de Crédito
                    </span>
                  ) : (
                    <button
                      type="button"
                      className="icon-btn"
                      onClick={() => {
                        const confirmAnulacion = window.confirm(
                          `¿Confirma la anulación de la transacción ${tx.comprobanteSerieNumero || tx.id} por S/. ${tx.monto.toFixed(2)}?\n\nConforme a normativa SUNAT (R.S. 007-99), se emitirá una referencia de Nota de Crédito y el registro contable se mantendrá como histórico inmutable.`
                        );
                        if (confirmAnulacion) {
                          if (onAnularTx) {
                            onAnularTx(tx.id);
                          } else if (onDeleteTx) {
                            onDeleteTx(tx.id);
                          }
                        }
                      }}
                      title="Anular Transacción / Emitir Nota de Crédito (R.S. 007-99/SUNAT)"
                      style={{ width: '28px', height: '28px', color: 'var(--danger)' }}
                    >
                      <Icon name="slash" size="sm" />
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

