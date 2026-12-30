import React from 'react';
import { Icon } from '../../../shared/components/Icon';
import { RoleDefinition, CategoryDefinition, PermissionItem } from '../types/roles.types';

interface RolesMatrixViewProps {
  roles: RoleDefinition[];
  categories: CategoryDefinition[];
  permissionList: PermissionItem[];
  permissions: Record<string, Record<string, boolean>>;
  countActivePerms: (roleId: string) => number;
  onTogglePermission: (roleId: string, permId: string) => void;
}

export const RolesMatrixView: React.FC<RolesMatrixViewProps> = ({
  roles,
  categories,
  permissionList,
  permissions,
  countActivePerms,
  onTogglePermission,
}) => {
  return (
    <div className="card mt">
      <div className="card-head">
        <h3>
          <Icon name="shield" />
          <span>Matriz Comparativa de Privilegios por Perfil Operativo</span>
        </h3>
        <span className="sub">Alterna permisos directamente en la cuadrícula para auditorías de cumplimiento</span>
      </div>

      <div className="table-wrap">
        <table className="data">
          <thead>
            <tr>
              <th style={{ minWidth: '260px' }}>Privilegio / Módulo</th>
              {roles.map((r) => (
                <th key={r.id} style={{ textAlign: 'center', minWidth: '150px' }}>
                  <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                    <Icon name={r.icon} size="sm" />
                    <span>{r.name.split('/')[0]}</span>
                  </div>
                  <div className="sub" style={{ fontSize: '10px' }}>
                    {countActivePerms(r.id)} permisos
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {categories.map((cat) => {
              const catPerms = permissionList.filter((p) => p.category === cat.id);

              return (
                <React.Fragment key={cat.id}>
                  <tr style={{ background: 'var(--surface-2)' }}>
                    <td colSpan={roles.length + 1} style={{ padding: '10px 16px', fontWeight: 700, color: 'var(--primary-2)' }}>
                      <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
                        <Icon name={cat.icon} size="sm" />
                        <span>{cat.name}</span>
                      </div>
                    </td>
                  </tr>
                  {catPerms.map((perm) => (
                    <tr key={perm.id}>
                      <td>
                        <b style={{ color: 'var(--text)', display: 'block' }}>{perm.name}</b>
                        <span className="perm-code" style={{ fontSize: '10px' }}>{perm.code}</span>
                      </td>
                      {roles.map((r) => {
                        const isGranted = !!permissions[r.id]?.[perm.id];

                        return (
                          <td key={r.id} style={{ textAlign: 'center' }}>
                            <label className="switch-pro" style={{ transform: 'scale(0.85)' }}>
                              <input
                                type="checkbox"
                                checked={isGranted}
                                onChange={() => onTogglePermission(r.id, perm.id)}
                              />
                              <span className="slider" />
                            </label>
                          </td>
                        );
                      })}
                    </tr>
                  ))}
                </React.Fragment>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};

