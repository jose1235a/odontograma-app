import React from 'react';
import { Icon } from '../../../shared/components/Icon';

interface CajaFormMetodoPagoSectionProps {
  metodoPago: 'Yape' | 'Plin' | 'Efectivo' | 'Tarjeta' | 'Transferencia';
  setMetodoPago: (m: 'Yape' | 'Plin' | 'Efectivo' | 'Tarjeta' | 'Transferencia') => void;
  nroOperacion: string;
  setNroOperacion: (val: string) => void;
}

export const CajaFormMetodoPagoSection: React.FC<CajaFormMetodoPagoSectionProps> = ({
  metodoPago,
  setMetodoPago,
  nroOperacion,
  setNroOperacion,
}) => {
  return (
    <>
      {/* Método de Pago */}
      <div className="form-group">
        <label className="form-label" style={{ marginBottom: '6px' }}>
          Método de Pago *
        </label>
        <div className="metodo-pago-grid">
          <button
            type="button"
            className={`metodo-btn yape ${metodoPago === 'Yape' ? 'active' : ''}`}
            onClick={() => setMetodoPago('Yape')}
          >
            <div className="metodo-icon-wrapper yape-bg">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                width="16"
                height="16"
              >
                <rect x="5" y="2" width="14" height="20" rx="3" />
                <line x1="12" y1="18" x2="12" y2="18.01" />
              </svg>
            </div>
            <span className="metodo-name">Yape</span>
            {metodoPago === 'Yape' && <span className="metodo-check-dot" />}
          </button>

          <button
            type="button"
            className={`metodo-btn plin ${metodoPago === 'Plin' ? 'active' : ''}`}
            onClick={() => setMetodoPago('Plin')}
          >
            <div className="metodo-icon-wrapper plin-bg">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                width="16"
                height="16"
              >
                <polyline points="17 1 21 5 17 9" />
                <path d="M3 11V9a4 4 0 0 1 4-4h14" />
                <polyline points="7 23 3 19 7 15" />
                <path d="M21 13v2a4 4 0 0 1-4 4H3" />
              </svg>
            </div>
            <span className="metodo-name">Plin</span>
            {metodoPago === 'Plin' && <span className="metodo-check-dot" />}
          </button>

          <button
            type="button"
            className={`metodo-btn efectivo ${metodoPago === 'Efectivo' ? 'active' : ''}`}
            onClick={() => setMetodoPago('Efectivo')}
          >
            <div className="metodo-icon-wrapper efectivo-bg">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                width="16"
                height="16"
              >
                <rect x="2" y="6" width="20" height="12" rx="2" />
                <circle cx="12" cy="12" r="2" />
                <path d="M6 12h.01M18 12h.01" />
              </svg>
            </div>
            <span className="metodo-name">Efectivo</span>
            {metodoPago === 'Efectivo' && <span className="metodo-check-dot" />}
          </button>

          <button
            type="button"
            className={`metodo-btn tarjeta ${metodoPago === 'Tarjeta' ? 'active' : ''}`}
            onClick={() => setMetodoPago('Tarjeta')}
          >
            <div className="metodo-icon-wrapper tarjeta-bg">
              <Icon name="card" size="sm" />
            </div>
            <span className="metodo-name">Tarjeta POS</span>
            {metodoPago === 'Tarjeta' && <span className="metodo-check-dot" />}
          </button>

          <button
            type="button"
            className={`metodo-btn transferencia ${metodoPago === 'Transferencia' ? 'active' : ''}`}
            onClick={() => setMetodoPago('Transferencia')}
          >
            <div className="metodo-icon-wrapper transferencia-bg">
              <Icon name="building" size="sm" />
            </div>
            <span className="metodo-name">Transf.</span>
            {metodoPago === 'Transferencia' && <span className="metodo-check-dot" />}
          </button>
        </div>
      </div>

      {/* N° de Operación / Referencia */}
      <div className="form-group caja-ref-box">
        {metodoPago !== 'Efectivo' ? (
          <>
            <label className="form-label" htmlFor="pay-referencia-input">
              N° de Operación / Voucher POS / Ref. *
            </label>
            <input
              id="pay-referencia-input"
              type="text"
              className="input"
              placeholder={
                metodoPago === 'Yape'
                  ? 'Ej. 748192 (6 dígitos código Yape)'
                  : metodoPago === 'Plin'
                    ? 'Ej. 518392 (6 dígitos código Plin)'
                    : metodoPago === 'Tarjeta'
                      ? 'Ej. Lote 021 - Op. 004812 (Voucher POS)'
                      : 'Ej. BCP / BBVA N° Op. 09182374'
              }
              value={nroOperacion}
              onChange={(e) => setNroOperacion(e.target.value)}
              required
            />
          </>
        ) : (
          <div className="caja-efectivo-notice">
            <Icon name="check" size="sm" />
            <span>Cobro directo en efectivo físico en gaveta de caja (Ventanilla recepción)</span>
          </div>
        )}
      </div>
    </>
  );
};

