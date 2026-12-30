import React from 'react';
import { Icon } from '../../../shared/components/Icon';
import { RoleDefinition, CategoryDefinition, PermissionItem } from '../types/roles.types';
import { RoleAssignedUsersPanel } from '../components/RoleAssignedUsersPanel';

interface RolesGranularViewProps {
  activeRole: RoleDefinition;
  categories: CategoryDefinition[];
  permissionList: PermissionItem[];
  permissions: Record<string, Record<string, boolean>>;
  countActivePerms: (roleId: string) => number;
  onToggleCategory: (catId: string, grantAll: boolean) => void;
  onTogglePermission: (roleId: string, permId: string) => void;
  onShowToast?: (msg: string) => void;
}

export const RolesGranularView: React.FC<RolesGranularViewProps> = ({
  activeRole,
  categories,
  permissionList,
  permissions,
  countActivePerms,
  onToggleCategory,
  onTogglePermission,
  onShowToast,
}) => {
  return (
    <div className="grid" style={{ gridTemplateColumns: 'minmax(0, 2fr) minmax(0, 1fr)', gap: '20px' }}>
      {/* Columna Izquierda: Permisos Agrupados por Categoría */}
      <div>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '16px 20px',
            borderRadius: '14px',
            background: 'var(--surface-2)',
            border: '1px solid var(--border)',
            marginBottom: '20px',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div
              style={{
                width: '40px',
                height: '40px',
                borderRadius: '10px',
                background: 'var(--primary-grad)',
                color: '#ffffff',
                display: 'grid',
                placeItems: 'center',
              }}
            >
              <Icon name={activeRole.icon} size="md" />
            </div>
            <div>
              <h3 style={{ margin: 0, fontSize: '16px', fontFamily: 'var(--font-heading)' }}>
                Permisos de: {activeRole.name}
              </h3>
              <span className="sub" style={{ fontSize: '12px' }}>
                {activeRole.title} · {countActivePerms(activeRole.id)} permisos concedidos ({Math.round((countActivePerms(activeRole.id) / permissionList.length) * 100)}%)
              </span>
            </div>
          </div>

          <span className={`badge ${activeRole.levelBadge}`}>{activeRole.level}</span>
        </div>

        {/* Listado de Categorías con Acordeón / Cards */}
        {categories.map((cat) => {
          const catPerms = permissionList.filter((p) => p.category === cat.id);
          const grantedCount = catPerms.filter((p) => permissions[activeRole.id]?.[p.id]).length;
          const allGranted = grantedCount === catPerms.length;

          return (
            <div key={cat.id} className="perm-category-card">
              <div className="perm-category-header">
                <div className="perm-category-title">
                  <Icon name={cat.icon} size="sm" style={{ color: 'var(--primary-2)' }} />
                  <span>{cat.name}</span>
                  <span className="cat-badge">{cat.badge}</span>
                  <span style={{ fontSize: '11.5px', color: 'var(--text-muted)', fontWeight: 500 }}>
                    ({grantedCount} de {catPerms.length})
                  </span>
                </div>

                <div className="perm-category-actions">
                  <button
                    type="button"
                    className="btn btn-sm"
                    style={{ fontSize: '11.5px', padding: '4px 10px' }}
                    onClick={() => onToggleCategory(cat.id, !allGranted)}
                  >
                    {allGranted ? 'Revocar Grupo' : 'Conceder Grupo'}
                  </button>
                </div>
              </div>

              <div>
                {catPerms.map((perm) => {
                  const isGranted = !!permissions[activeRole.id]?.[perm.id];

                  return (
                    <div key={perm.id} className="perm-item-row">
                      <div className="perm-info">
                        <div className="perm-name-wrap">
                          <span className="perm-name">{perm.name}</span>
                          <span className="perm-code">{perm.code}</span>
                        </div>
                        <div className="perm-detail">{perm.desc}</div>
                      </div>

                      <label className="switch-pro" title={`${isGranted ? 'Desactivar' : 'Activar'} ${perm.name}`}>
                        <input
                          type="checkbox"
                          checked={isGranted}
                          onChange={() => onTogglePermission(activeRole.id, perm.id)}
                        />
                        <span className="slider" />
                      </label>
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>

      {/* Columna Derecha: Panel de Usuarios Asignados */}
      <div>
        <RoleAssignedUsersPanel activeRole={activeRole} onShowToast={onShowToast} />
      </div>
    </div>
  );
};

