import React from 'react';
import { Icon } from '../../../shared/components/Icon';
import { SubscriptionPlanDef, TenantData } from '../types/tenants.types';

interface TenantTabGeneralProps {
  selectedTenant: TenantData;
  activePlansList: SubscriptionPlanDef[];
  onChangeTenantPlan: (tenantId: string, plan: SubscriptionPlanDef) => void;
  onToggleTenantStatus: (tenantId: string) => void;
}

export const TenantTabGeneral: React.FC<TenantTabGeneralProps> = ({
  selectedTenant,
  activePlansList,
  onChangeTenantPlan,
  onToggleTenantStatus,
}) => {
  return (
    <div className="modal-tab-content">
      <div className="plan-change-section">
        <div className="plan-section-header">
          <div>
            <h4 className="plan-section-title">
              <Icon name="card" size="sm" />
              <span>Plan de Suscripción & Capacidad de Almacenamiento</span>
            </h4>
            <p className="tab-instructions" style={{ margin: 0 }}>
              Cambia el plan de suscripción de la sede para reasignar su cuota de almacenamiento y capacidades multi-sillón.
            </p>
          </div>
          <span className="badge ok">
            Plan Actual: <b>{selectedTenant.plan}</b>
          </span>
        </div>

        <div className="plan-options-grid">
          {activePlansList.map((plan) => {
            const isCurrent = selectedTenant.plan === plan.nombre;
            return (
              <div
                key={plan.id}
                className={`plan-option-card ${isCurrent ? 'is-current-plan' : ''}`}
                onClick={() => onChangeTenantPlan(selectedTenant.id, plan)}
              >
                <div className="plan-option-top">
                  <div className="plan-option-name-row">
                    <b className="plan-option-name">{plan.nombre}</b>
                    {plan.badge && <span className="plan-badge-mini">{plan.badge}</span>}
                  </div>
                  {isCurrent ? (
                    <span className="plan-current-tag">
                      <Icon name="check" size="sm" />
                      <span>Asignado</span>
                    </span>
                  ) : (
                    <button
                      type="button"
                      className="btn btn-secondary btn-xs"
                      onClick={(e) => {
                        e.stopPropagation();
                        onChangeTenantPlan(selectedTenant.id, plan);
                      }}
                    >
                      Asignar
                    </button>
                  )}
                </div>
                <div className="plan-option-specs">
                  <span>
                    <Icon name="layers" size="sm" />
                    Cuota: <b>{plan.almacenamiento}</b>
                  </span>
                  <span>
                    <Icon name="building" size="sm" />
                    {plan.limiteSedes}
                  </span>
                  <span>
                    <Icon name="dollar" size="sm" />
                    S/ {plan.precioMensual}/mes
                  </span>
                </div>
                <p className="plan-option-desc">{plan.descripcion}</p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Ficha técnica de la Sede */}
      <div className="info-grid-2col">
        <div className="info-field">
          <span className="info-label">Plan Activo Asignado</span>
          <div className="info-value-box">
            <Icon name="card" size="sm" />
            <b>{selectedTenant.plan}</b>
          </div>
        </div>

        <div className="info-field">
          <span className="info-label">Estado de Operación</span>
          <div className="info-value-box">
            <span className={`badge ${selectedTenant.estado === 'Activo' ? 'ok' : 'err'}`}>
              {selectedTenant.estado}
            </span>
            {selectedTenant.tipo !== 'master' && (
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                style={{ marginLeft: 'auto' }}
                onClick={() => onToggleTenantStatus(selectedTenant.id)}
              >
                {selectedTenant.estado === 'Activo' ? 'Restringir Acceso' : 'Habilitar Sede'}
              </button>
            )}
          </div>
        </div>

        <div className="info-field">
          <span className="info-label">Base de Datos Dedicada</span>
          <div className="info-value-box mono">
            <Icon name="database" size="sm" />
            <span>{selectedTenant.baseDatos}</span>
          </div>
        </div>

        <div className="info-field">
          <span className="info-label">Cuota de Almacenamiento</span>
          <div className="info-value-box">
            <Icon name="layers" size="sm" />
            <span>{selectedTenant.almacenamiento}</span>
          </div>
        </div>
      </div>

      <div className="notice-banner">
        <Icon name="shield" size="sm" />
        <div>
          <b>Aislamiento Multi-Tenant Garantizado:</b>
          <p>
            Todos los pacientes, citas y transacciones de esta sede están encriptados y separados lógicamente por el atributo <code>tenant_id</code>.
          </p>
        </div>
      </div>
    </div>
  );
};

