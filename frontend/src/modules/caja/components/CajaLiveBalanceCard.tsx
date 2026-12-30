import React from 'react';
import { Icon } from '../../../shared/components/Icon';
import { formatMoney } from '../../../shared/types/dental.types';

interface CajaLiveBalanceCardProps {
  totalEfectivo: number;
  totalTarjeta: number;
  totalDigital: number;
  currentSerieCorrelativo: string;
  onOpenCierreModal: () => void;
}

export const CajaLiveBalanceCard: React.FC<CajaLiveBalanceCardProps> = ({
  totalEfectivo,
  totalTarjeta,
  totalDigital,
  currentSerieCorrelativo,
  onOpenCierreModal,
}) => {
  return (
    <div className="card caja-recent-payments-card" style={{ marginTop: '0' }}>
      <div className="caja-recent-head">
        <h3>
          <Icon name="dollar" size="sm" />
          <span>Arqueo en Vivo — Ventanilla de Caja</span>
        </h3>
        <span
          className="badge ok"
          style={{ fontSize: '11px', display: 'inline-flex', alignItems: 'center', gap: '5px' }}
        >
          <span className="sdot-pulse ok" />
          En Línea
        </span>
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(130px, 1fr))',
          gap: '10px',
          padding: '4px 0',
        }}
      >
        <div
          style={{
            background: 'var(--surface-2)',
            padding: '10px 12px',
            borderRadius: '8px',
            border: '1px solid var(--border)',
          }}
        >
          <span
            style={{
              fontSize: '10.5px',
              color: 'var(--text-muted)',
              display: 'block',
              fontWeight: 600,
            }}
          >
            EFECTIVO EN GAVETA
          </span>
          <b style={{ fontSize: '15px', color: 'var(--ok)', fontFamily: 'var(--font-mono)' }}>
            {formatMoney(totalEfectivo)}
          </b>
          <span
            style={{
              fontSize: '10px',
              color: 'var(--text-soft)',
              display: 'block',
              marginTop: '2px',
            }}
          >
            Custodia física
          </span>
        </div>

        <div
          style={{
            background: 'var(--surface-2)',
            padding: '10px 12px',
            borderRadius: '8px',
            border: '1px solid var(--border)',
          }}
        >
          <span
            style={{
              fontSize: '10.5px',
              color: 'var(--text-muted)',
              display: 'block',
              fontWeight: 600,
            }}
          >
            TARJETAS / POS
          </span>
          <b
            style={{
              fontSize: '15px',
              color: 'var(--primary)',
              fontFamily: 'var(--font-mono)',
            }}
          >
            {formatMoney(totalTarjeta)}
          </b>
          <span
            style={{
              fontSize: '10px',
              color: 'var(--text-soft)',
              display: 'block',
              marginTop: '2px',
            }}
          >
            Lote POS activo
          </span>
        </div>

        <div
          style={{
            background: 'var(--surface-2)',
            padding: '10px 12px',
            borderRadius: '8px',
            border: '1px solid var(--border)',
          }}
        >
          <span
            style={{
              fontSize: '10.5px',
              color: 'var(--text-muted)',
              display: 'block',
              fontWeight: 600,
            }}
          >
            YAPE / PLIN / BANCOS
          </span>
          <b
            style={{
              fontSize: '15px',
              color: 'var(--primary-2)',
              fontFamily: 'var(--font-mono)',
            }}
          >
            {formatMoney(totalDigital)}
          </b>
          <span
            style={{
              fontSize: '10px',
              color: 'var(--text-soft)',
              display: 'block',
              marginTop: '2px',
            }}
          >
            Cuentas bancarias
          </span>
        </div>
      </div>

      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          paddingTop: '10px',
          borderTop: '1px solid var(--border)',
          gap: '10px',
          flexWrap: 'wrap',
        }}
      >
        <div style={{ fontSize: '11.5px', color: 'var(--text-muted)' }}>
          Facturación SUNAT: <b>En línea</b> · Serie Activa: <b>{currentSerieCorrelativo}</b>
        </div>
        <button
          type="button"
          className="btn btn-secondary btn-sm"
          style={{
            fontSize: '11.5px',
            padding: '4px 10px',
            display: 'inline-flex',
            alignItems: 'center',
            gap: '4px',
          }}
          onClick={onOpenCierreModal}
        >
          <Icon name="lock" size="sm" />
          <span>Arqueo y Cierre</span>
        </button>
      </div>
    </div>
  );
};

