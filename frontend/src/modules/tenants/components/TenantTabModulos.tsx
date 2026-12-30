import React from 'react';
import { Icon } from '../../../shared/components/Icon';
import { TenantData, TenantFeature } from '../types/tenants.types';

interface TenantTabModulosProps {
  selectedTenant: TenantData;
  displayedFeatures: TenantFeature[];
  activeFeaturesCount: number;
  blockedFeaturesCount: number;
  moduleCategoryFilter: string;
  setModuleCategoryFilter: (cat: string) => void;
  moduleSearchQuery: string;
  setModuleSearchQuery: (q: string) => void;
  onToggleFeatureLock: (tenantId: string, featureId: string) => void;
  onToggleAllFeatures: (tenantId: string, enableAll: boolean) => void;
}

export const TenantTabModulos: React.FC<TenantTabModulosProps> = ({
  selectedTenant,
  displayedFeatures,
  activeFeaturesCount,
  blockedFeaturesCount,
  moduleCategoryFilter,
  setModuleCategoryFilter,
  moduleSearchQuery,
  setModuleSearchQuery,
  onToggleFeatureLock,
  onToggleAllFeatures,
}) => {
  return (
    <div className="modal-tab-content">
      <div className="module-control-header">
        <div className="module-control-summary">
          <span className="badge ok">
            <Icon name="check" size="sm" />
            {activeFeaturesCount} Módulos Habilitados
          </span>
          {blockedFeaturesCount > 0 ? (
            <span className="badge err">
              <Icon name="lock" size="sm" />
              {blockedFeaturesCount} Módulos Bloqueados
            </span>
          ) : (
            <span className="badge ok">Acceso Total</span>
          )}
        </div>

        {selectedTenant.tipo !== 'master' && (
          <div className="module-control-actions">
            <button
              type="button"
              className="btn btn-secondary btn-xs"
              onClick={() => onToggleAllFeatures(selectedTenant.id, true)}
            >
              <Icon name="check" size="sm" />
              <span>Habilitar Todos</span>
            </button>
            <button
              type="button"
              className="btn btn-secondary btn-xs"
              onClick={() => onToggleAllFeatures(selectedTenant.id, false)}
            >
              <Icon name="lock" size="sm" />
              <span>Bloquear Todos</span>
            </button>
          </div>
        )}
      </div>

      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: '10px',
          flexWrap: 'wrap',
          marginBottom: '14px',
        }}
      >
        <div className="module-control-filters">
          {(['todos', 'clínico', 'operativo', 'finanzas', 'sistema & ia'] as const).map((cat) => (
            <button
              key={cat}
              type="button"
              className={`module-filter-btn ${moduleCategoryFilter === cat ? 'active' : ''}`}
              onClick={() => setModuleCategoryFilter(cat)}
            >
              {cat.charAt(0).toUpperCase() + cat.slice(1)}
            </button>
          ))}
        </div>

        <div className="module-search-box">
          <Icon name="search" size="sm" />
          <input
            type="text"
            placeholder="Buscar módulo..."
            value={moduleSearchQuery}
            onChange={(e) => setModuleSearchQuery(e.target.value)}
          />
          {moduleSearchQuery && (
            <button
              type="button"
              className="icon-btn-compact"
              onClick={() => setModuleSearchQuery('')}
            >
              <Icon name="x" size="sm" />
            </button>
          )}
        </div>
      </div>

      <div className="modal-modules-list">
        {displayedFeatures.length === 0 ? (
          <div className="tenants-empty-state" style={{ padding: '24px' }}>
            <Icon name="search" size="md" />
            <p>No se encontraron módulos con el filtro aplicado.</p>
          </div>
        ) : (
          displayedFeatures.map((f) => (
            <div key={f.id} className={`modal-module-item ${f.bloqueado ? 'locked' : 'active'}`}>
              <div className="module-item-left">
                <span className={`module-icon-box ${f.bloqueado ? 'err' : 'ok'}`}>
                  <Icon name={f.bloqueado ? 'lock' : f.iconName || 'check'} size="sm" />
                </span>
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <b className="module-item-name">{f.nombre}</b>
                    {f.categoria && (
                      <span className="module-category-pill">{f.categoria}</span>
                    )}
                  </div>
                  <span className="module-item-desc">{f.descripcion}</span>
                  {f.bloqueado && f.motivoBloqueo && (
                    <span
                      style={{
                        display: 'block',
                        fontSize: '10.5px',
                        color: 'var(--danger)',
                        marginTop: '2px',
                      }}
                    >
                      Motivo: {f.motivoBloqueo}
                    </span>
                  )}
                </div>
              </div>

              {selectedTenant.tipo === 'master' ? (
                <span className="badge ok">Siempre Activo (Sede Principal)</span>
              ) : (
                <button
                  type="button"
                  className={`btn btn-sm ${f.bloqueado ? 'btn-primary' : 'btn-secondary'}`}
                  onClick={() => onToggleFeatureLock(selectedTenant.id, f.id)}
                >
                  <Icon name={f.bloqueado ? 'check' : 'lock'} size="sm" />
                  <span>{f.bloqueado ? 'Habilitar Módulo' : 'Bloquear Módulo'}</span>
                </button>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
};

