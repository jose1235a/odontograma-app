import React from 'react';
import { Icon } from '../../../shared/components/Icon';
import { SubscriptionPlanDef } from '../types/planes.types';

interface PlanesCardsGridProps {
  activePlans: SubscriptionPlanDef[];
  billingCycle: 'monthly' | 'annual';
  selectedPlanId: string;
  onSelectPlan: (tier: SubscriptionPlanDef) => void;
  onDeletePlan?: (id: string) => void;
  onShowToast?: (msg: string, type?: 'ok' | 'warn' | 'err') => void;
}

export const PlanesCardsGrid: React.FC<PlanesCardsGridProps> = ({
  activePlans,
  billingCycle,
  selectedPlanId,
  onSelectPlan,
  onDeletePlan,
  onShowToast,
}) => {
  return (
    <div className="plan-grid-luxe">
      {activePlans.map((tier) => {
        const price = billingCycle === 'annual' ? tier.precioAnual : tier.precioMensual;
        const isCurrent = tier.isCurrent || (selectedPlanId ? tier.id === selectedPlanId : false);

        return (
          <div
            key={tier.id}
            className={`plan-card-luxe ${isCurrent ? 'active-featured' : ''} ${
              tier.id === 'enterprise' ? 'integral-tier' : ''
            }`}
          >
            {/* Badge superior flotante */}
            {(tier.badge || tier.isCustom) && (
              <div
                className="floating-tier-badge"
                style={tier.isCustom ? { background: 'var(--primary-2)' } : undefined}
              >
                <span className="badge-pulse-glow" />
                <span>{tier.badge || 'PERSONALIZADO'}</span>
              </div>
            )}

            {/* Cabecera del plan */}
            <div className="tier-header">
              <div
                style={{
                  display: 'flex',
                  alignItems: 'flex-start',
                  justifyContent: 'space-between',
                  gap: '8px',
                }}
              >
                <h3 className="tier-title">{tier.nombre}</h3>
                {tier.isCustom && onDeletePlan && (
                  <button
                    type="button"
                    className="icon-btn"
                    style={{
                      color: 'var(--err)',
                      padding: '2px 4px',
                      width: '24px',
                      height: '24px',
                    }}
                    title="Eliminar este plan personalizado"
                    onClick={() => {
                      if (confirm(`¿Eliminar el plan personalizado "${tier.nombre}"?`)) {
                        onDeletePlan(tier.id);
                        onShowToast?.(`Plan "${tier.nombre}" eliminado`, 'warn');
                      }
                    }}
                  >
                    <Icon name="trash" size="xs" />
                  </button>
                )}
              </div>
              <p className="tier-tagline">{tier.descripcion}</p>
            </div>

            {/* Bloque de Precio */}
            <div className="tier-price-block">
              <div className="price-display">
                <span className="price-currency">S/.</span>
                <span className="price-number">{price}</span>
                <span className="price-interval">/ mes</span>
              </div>
              {billingCycle === 'annual' && (
                <span className="price-annual-note">Facturado S/ {price * 12} anual</span>
              )}
            </div>

            {/* Especificaciones de Recursos */}
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: '8px',
                marginBottom: '16px',
                padding: '8px 10px',
                background: 'var(--surface-2)',
                borderRadius: '8px',
                fontSize: '12px',
                color: 'var(--text-soft)',
              }}
            >
              <span title="Almacenamiento en nube">
                <Icon
                  name="layers"
                  size="xs"
                  style={{ marginRight: '4px', verticalAlign: 'middle' }}
                />
                <b>{tier.almacenamiento}</b>
              </span>
              <span style={{ color: 'var(--border-strong)' }}>•</span>
              <span title="Límite de Sedes">
                <Icon
                  name="building"
                  size="xs"
                  style={{ marginRight: '4px', verticalAlign: 'middle' }}
                />
                {tier.limiteSedes}
              </span>
              <span style={{ color: 'var(--border-strong)' }}>•</span>
              <span title="Usuarios concurrentes">
                <Icon
                  name="users"
                  size="xs"
                  style={{ marginRight: '4px', verticalAlign: 'middle' }}
                />
                {tier.limiteUsuarios}
              </span>
            </div>

            {/* Lista de Características con Checkmarks */}
            <ul className="tier-features-list">
              {tier.features.map((feat, idx) => (
                <li key={idx} className="tier-feature-item">
                  <span className="check-icon-circle">
                    <Icon name="check" size="sm" />
                  </span>
                  <span className="feature-text">{feat}</span>
                </li>
              ))}
            </ul>

            {/* Botón CTA con distintas variantes */}
            <div className="tier-cta-wrap">
              {isCurrent ? (
                <button
                  type="button"
                  className="btn-tier btn-tier-current"
                  onClick={() => onSelectPlan(tier)}
                >
                  <span>Plan Actual</span>
                </button>
              ) : tier.ctaVariant === 'emerald' ? (
                <button
                  type="button"
                  className="btn-tier btn-tier-emerald"
                  onClick={() => onSelectPlan(tier)}
                >
                  <span>{tier.ctaText || 'Elegir Plan'}</span>
                </button>
              ) : (
                <button
                  type="button"
                  className="btn-tier btn-tier-secondary"
                  onClick={() => onSelectPlan(tier)}
                >
                  <span>{tier.ctaText || 'Elegir Plan'}</span>
                </button>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
};

