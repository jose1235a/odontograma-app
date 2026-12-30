import React from 'react';
import { Icon } from '../../../shared/components/Icon';

interface PlanesBillingToggleProps {
  billingCycle: 'monthly' | 'annual';
  setBillingCycle: (cycle: 'monthly' | 'annual') => void;
  onOpenCreateModal: () => void;
}

export const PlanesBillingToggle: React.FC<PlanesBillingToggleProps> = ({
  billingCycle,
  setBillingCycle,
  onOpenCreateModal,
}) => {
  return (
    <div className="billing-cycle-section">
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '14px',
          flexWrap: 'wrap',
          justifyContent: 'center',
        }}
      >
        <div className="billing-toggle-pill-luxe">
          <button
            type="button"
            className={`billing-btn ${billingCycle === 'monthly' ? 'active' : ''}`}
            onClick={() => setBillingCycle('monthly')}
          >
            Facturación Mensual
          </button>
          <button
            type="button"
            className={`billing-btn ${billingCycle === 'annual' ? 'active' : ''}`}
            onClick={() => setBillingCycle('annual')}
          >
            <span>Facturación Anual</span>
            <span className="discount-pill">20% desc</span>
          </button>
        </div>

        <button
          type="button"
          className="btn btn-secondary btn-sm"
          onClick={onOpenCreateModal}
          style={{
            borderRadius: '10px',
            height: '36px',
            display: 'inline-flex',
            alignItems: 'center',
            gap: '6px',
          }}
        >
          <Icon name="plus" size="xs" />
          <span>+ Crear Plan Personalizado</span>
        </button>
      </div>

      <p className="billing-helper-text">
        {billingCycle === 'annual'
          ? 'Ahorro institucional de 2 meses completos con el pago anualizado en todos los planes.'
          : 'Cancela o cambia de plan en cualquier momento sin penalizaciones.'}
      </p>
    </div>
  );
};

