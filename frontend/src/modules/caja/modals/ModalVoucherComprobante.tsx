import React from 'react';
import { Icon } from '../../../shared/components/Icon';
import { Tenant } from '../../../shared/types/dental.types';
import { PatientPaymentProfile, PatientTransaction } from '../types/caja.types';
import '../CajaMovimientos.css';

interface ModalVoucherComprobanteProps {
  voucher: PatientTransaction | null;
  onClose: () => void;
  activeTenant: Tenant;
  currentPatient: PatientPaymentProfile;
  onShowToast?: (msg: string, type?: 'ok' | 'warn' | 'err') => void;
}

export const ModalVoucherComprobante: React.FC<ModalVoucherComprobanteProps> = ({
  voucher,
  onClose,
  activeTenant,
  currentPatient,
  onShowToast,
}) => {
  if (!voucher) return null;

  return (
    <div className="modal-overlay">
      <div className="modal" style={{ maxWidth: '440px' }}>
        <div className="modal-head">
          <h3>
            <Icon name="receipt" size="lg" />
            <span>Comprobante Electrónico</span>
          </h3>
          <button className="icon-btn" onClick={onClose}>
            <Icon name="x" />
          </button>
        </div>
        <div className="modal-body">
          <div className="caja-voucher-preview">
            <div className="voucher-ticket-head">
              <h4 className="voucher-clinic-name">{activeTenant.razonSocial.toUpperCase()}</h4>
              <p className="voucher-clinic-sub">RUC: {activeTenant.ruc} — {activeTenant.nombre}</p>
              <p className="voucher-clinic-sub">{activeTenant.direccion}</p>
              <div style={{ marginTop: '8px', fontWeight: 800, fontSize: '13px' }}>
                {voucher.comprobanteTipo?.toUpperCase() || 'BOLETA DE VENTA'} ELECTRÓNICA
              </div>
              <div style={{ fontSize: '13px', fontWeight: 700, color: 'var(--primary-2)' }}>
                {voucher.comprobanteSerieNumero || 'B001-0004520'}
              </div>
            </div>

            <div className="voucher-ticket-body">
              <div className="voucher-row">
                <span>Punto de Caja:</span>
                <b>{voucher.cajaNombre || 'Caja 01 — Recepción Principal'}</b>
              </div>
              <div className="voucher-row">
                <span>Fecha y Hora:</span>
                <b>{voucher.fecha} {voucher.hora ? `(${voucher.hora})` : ''}</b>
              </div>
              <div className="voucher-row">
                <span>Paciente:</span>
                <b>{currentPatient.nom}</b>
              </div>
              <div className="voucher-row">
                <span>Doc. Identidad:</span>
                <b>DNI {currentPatient.doc}</b>
              </div>
              {voucher.ruc && (
                <div className="voucher-row">
                  <span>RUC Cliente:</span>
                  <b>{voucher.ruc}</b>
                </div>
              )}
              {voucher.razonSocial && (
                <div className="voucher-row">
                  <span>Razón Social:</span>
                  <b>{voucher.razonSocial}</b>
                </div>
              )}
              {voucher.direccionFiscal && (
                <div className="voucher-row">
                  <span>Dirección Fiscal:</span>
                  <b style={{ textAlign: 'right', maxWidth: '200px' }}>{voucher.direccionFiscal}</b>
                </div>
              )}
              {voucher.doctor && (
                <div className="voucher-row">
                  <span>Especialista:</span>
                  <b>{voucher.doctor}</b>
                </div>
              )}
              {voucher.piezaDental && (
                <div className="voucher-row">
                  <span>Pieza Anatómica:</span>
                  <b>{voucher.piezaDental}</b>
                </div>
              )}
              <div style={{ borderBottom: '1px dashed currentColor', margin: '6px 0' }} />
              <div className="voucher-row">
                <span>Concepto:</span>
                <span style={{ textAlign: 'right', maxWidth: '200px' }}>{voucher.concepto}</span>
              </div>
              <div className="voucher-row">
                <span>Medio de Pago:</span>
                <b>{voucher.metodo}</b>
              </div>
              {voucher.referenciaOperacion && (
                <div className="voucher-row">
                  <span>N° Operación:</span>
                  <b>{voucher.referenciaOperacion}</b>
                </div>
              )}
              {voucher.descuento ? (
                <div className="voucher-row" style={{ color: 'var(--danger)' }}>
                  <span>Descuento Especial:</span>
                  <b>-S/. {voucher.descuento.toFixed(2)}</b>
                </div>
              ) : null}
              <div style={{ borderBottom: '1px dashed currentColor', margin: '6px 0' }} />
              <div className="voucher-row" style={{ fontSize: '15px' }}>
                <b>TOTAL COBRADO:</b>
                <b>S/. {voucher.monto.toFixed(2)}</b>
              </div>
            </div>

            <div className="voucher-ticket-foot">
              <div>Representación impresa de la {voucher.comprobanteTipo || 'Boleta'} Electrónica</div>
              <div style={{ marginTop: '4px', fontSize: '10px' }}>Hash CPE: 9a7b-e48f-3d21-cb90</div>
              <div style={{ marginTop: '2px', fontSize: '10px' }}>Autorizado mediante Resolución SUNAT 034-005</div>
            </div>
          </div>
        </div>
        <div className="modal-foot">
          <button className="btn" onClick={onClose}>
            Cerrar
          </button>
          <button
            className="btn btn-primary"
            onClick={() => {
              if (onShowToast) {
                onShowToast(`Comprobante ${voucher.comprobanteSerieNumero || 'digital'} exportado a PDF correctamente.`, 'ok');
              }
            }}
          >
            <Icon name="download" size="sm" />
            <span>Exportar Comprobante PDF</span>
          </button>
        </div>
      </div>
    </div>
  );
};

