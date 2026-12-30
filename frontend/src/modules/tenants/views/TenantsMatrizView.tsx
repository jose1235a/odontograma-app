import React from 'react';
import { Icon } from '../../../shared/components/Icon';
import { TenantData, TenantFeature } from '../types/tenants.types';

interface TenantsMatrizViewProps {
  tenants: TenantData[];
  allFeaturesList: TenantFeature[];
  onToggleFeatureLock: (tenantId: string, featureId: string) => void;
}

export const TenantsMatrizView: React.FC<TenantsMatrizViewProps> = ({
  tenants,
  allFeaturesList,
  onToggleFeatureLock,
}) => {
  return (
    <div className="card tenants-matrix-card">
      <div className="matrix-header">
        <div>
          <h2 className="matrix-title">Matriz Comparativa de Capacidades por Sede</h2>
          <p className="matrix-subtitle">
            Haz clic en cualquier interruptor para habilitar o restringir módulos de inmediato en cada sede clínica.
          </p>
        </div>
        <div className="matrix-legend">
          <span className="legend-tag active">
            <Icon name="check" size="sm" /> Habilitado
          </span>
          <span className="legend-tag locked">
            <Icon name="lock" size="sm" /> Bloqueado
          </span>
        </div>
      </div>

      <div className="matrix-table-wrapper">
        <table className="matrix-table">
          <thead>
            <tr>
              <th style={{ minWidth: '220px' }}>Módulo del Sistema</th>
              {tenants.map((t) => (
                <th key={t.id} className="text-center" style={{ minWidth: '150px' }}>
                  <div className="th-sede-box">
                    <span className="th-sede-name">{t.nombre.replace('Dental FC — ', '')}</span>
                    <span className={`sede-badge ${t.tipo}`}>{t.id}</span>
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {allFeaturesList.map((feature) => (
              <tr key={feature.id}>
                <td className="feature-name-cell">
                  <div className="feature-cell-content">
                    <span className="feature-icon-circle">
                      <Icon name={feature.iconName || 'layers'} size="sm" />
                    </span>
                    <div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                        <b className="feature-label">{feature.nombre}</b>
                        {feature.categoria && (
                          <span className="module-category-pill">{feature.categoria}</span>
                        )}
                      </div>
                      <span className="feature-code">Código: {feature.id}</span>
                    </div>
                  </div>
                </td>

                {tenants.map((t) => {
                  const f = t.funciones.find((fn) => fn.id === feature.id);
                  const isLocked = f ? f.bloqueado : false;
                  const isMaster = t.tipo === 'master';

                  return (
                    <td key={t.id} className="text-center">
                      {isMaster ? (
                        <span className="matrix-badge master" title="El Tenant Maestro siempre tiene este módulo activo">
                          <Icon name="check" size="sm" />
                          <span>Permanente</span>
                        </span>
                      ) : (
                        <button
                          type="button"
                          className={`matrix-toggle-btn ${isLocked ? 'locked' : 'unlocked'}`}
                          onClick={() => onToggleFeatureLock(t.id, feature.id)}
                          title={
                            isLocked
                              ? `${f?.motivoBloqueo || 'Bloqueado'}. Clic para desbloquear.`
                              : 'Módulo activo. Clic para restringir acceso.'
                          }
                        >
                          <Icon name={isLocked ? 'lock' : 'check'} size="sm" />
                          <span>{isLocked ? 'Bloqueado' : 'Activo'}</span>
                        </button>
                      )}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

