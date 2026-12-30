import React from 'react';
import { Icon } from '../../../shared/components/Icon';
import { TenantData, ModalTab } from '../types/tenants.types';

interface TenantsSedesViewProps {
  tenants: TenantData[];
  onResetFilters: () => void;
  onToggleStatus: (tenantId: string) => void;
  onImpersonate: (tenant: TenantData) => void;
  onSelectTenant: (tenant: TenantData, tab: ModalTab) => void;
}

export const TenantsSedesView: React.FC<TenantsSedesViewProps> = ({
  tenants,
  onResetFilters,
  onToggleStatus,
  onImpersonate,
  onSelectTenant,
}) => {
  if (tenants.length === 0) {
    return (
      <div className="tenants-empty-state">
        <Icon name="search" size="lg" />
        <h3>No se encontraron sedes con los filtros aplicados</h3>
        <p>Prueba ajustando el texto de búsqueda o el tipo de sede.</p>
        <button
          type="button"
          className="btn btn-secondary btn-sm"
          onClick={onResetFilters}
        >
          Restablecer Filtros
        </button>
      </div>
    );
  }

  return (
    <div className="tenants-cards-grid">
      {tenants.map((t) => {
        const activeFeaturesCount = t.funciones.filter((f) => !f.bloqueado).length;
        const isMaster = t.tipo === 'master';
        const isRestricted = t.estado === 'Restringido';

        return (
          <div
            key={t.id}
            className={`tenant-card-clean ${isMaster ? 'master' : ''} ${isRestricted ? 'restricted' : ''}`}
          >
            {/* Top Bar: ID + Tipo + Switch Estado */}
            <div className="card-clean-top">
              <div className="sede-id-group">
                <span className="sede-id">{t.id}</span>
                <span className={`sede-badge ${t.tipo}`}>
                  {t.tipo === 'master'
                    ? 'SEDE PRINCIPAL'
                    : t.tipo === 'franquicia'
                      ? 'FRANQUICIA'
                      : t.tipo === 'independiente'
                        ? 'ODONTÓLOGO INDEP.'
                        : 'SUCURSAL'}
                </span>
              </div>

              {isMaster ? (
                <span className="status-badge master" title="Sede Principal: Siempre Activa">
                  <span className="dot-ok" /> Sede Principal Activa
                </span>
              ) : (
                <button
                  type="button"
                  className={`status-toggle-btn ${isRestricted ? 'is-restricted' : 'is-active'}`}
                  onClick={() => onToggleStatus(t.id)}
                  title={`Clic para ${isRestricted ? 'activar' : 'restringir'} sede`}
                >
                  <span className={`dot ${isRestricted ? 'err' : 'ok'}`} />
                  <span>{t.estado}</span>
                </button>
              )}
            </div>

            {/* Nombre y Plan */}
            <div className="card-clean-body">
              <h2 className="sede-name">{t.nombre}</h2>
              <div className="sede-plan-tag">
                <Icon name="layers" size="sm" />
                <span>{t.plan}</span>
              </div>

              {/* Fila de Datos Clave en 4 Bloques Limpios */}
              <div className="sede-kpis-mini">
                <div className="mini-kpi">
                  <span className="mini-label">
                    {t.documentoTipo || (t.ruc ? 'RUC' : 'DNI')}
                  </span>
                  <span className="mini-val mono">
                    {t.documentoNumero || t.ruc || 'Sin registrar'}
                  </span>
                </div>
                <div className="mini-kpi">
                  <span className="mini-label">
                    {t.tipo === 'independiente' ? 'Colegiatura' : 'Sucursales'}
                  </span>
                  <span className="mini-val">
                    {t.tipo === 'independiente'
                      ? t.copTitular || '1 consultorio'
                      : `${t.sucursales?.length || 1} sedes`}
                  </span>
                </div>
                <div className="mini-kpi">
                  <span className="mini-label">Usuarios</span>
                  <span className="mini-val">{t.usuariosCount} pers.</span>
                </div>
                <div className="mini-kpi">
                  <span className="mini-label">Módulos</span>
                  <span className="mini-val">
                    {activeFeaturesCount} <span className="sub-dim">/ {t.funciones.length}</span>
                  </span>
                </div>
              </div>

              {/* Barra de Módulos Resumen (Indicador Visual Intuitivo) */}
              <div className="sede-modules-summary">
                <div className="modules-summary-label">
                  <span>Estado de Módulos:</span>
                  <span className="modules-ratio">
                    {activeFeaturesCount === t.funciones.length
                      ? 'Todos Activos'
                      : `${t.funciones.length - activeFeaturesCount} Bloqueado(s)`}
                  </span>
                </div>
                <div className="modules-pill-bar">
                  {t.funciones.map((f) => (
                    <span
                      key={f.id}
                      className={`module-dot-pill ${f.bloqueado ? 'locked' : 'active'}`}
                      title={`${f.nombre}: ${f.bloqueado ? 'Bloqueado' : 'Habilitado'}`}
                    />
                  ))}
                </div>
              </div>
            </div>

            {/* Pie con Acciones Claras */}
            <div className="card-clean-actions">
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={() => onImpersonate(t)}
                title={`Iniciar sesión como ${t.nombre}`}
              >
                <Icon name="user" size="sm" />
                <span>Acceder</span>
              </button>

              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={() => onSelectTenant(t, 'sucursales')}
                title="Administrar sucursales y consultorios"
              >
                <Icon name="building" size="sm" />
                <span>Sedes ({t.sucursales?.length || 1})</span>
              </button>

              <button
                type="button"
                className="btn btn-primary btn-sm"
                onClick={() => onSelectTenant(t, 'general')}
              >
                <Icon name="settings" size="sm" />
                <span>Gestionar</span>
              </button>
            </div>
          </div>
        );
      })}
    </div>
  );
};

