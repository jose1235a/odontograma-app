import React from 'react';
import { Icon } from '../../../shared/components/Icon';
import { TenantUserBranch } from '../types/tenants.types';

export interface FederatedUser extends TenantUserBranch {
  tenantId: string;
  tenantNombre: string;
  tenantTipo: string;
}

interface TenantsUsuariosViewProps {
  users: FederatedUser[];
  onInspectUser?: (userName: string) => void;
}

export const TenantsUsuariosView: React.FC<TenantsUsuariosViewProps> = ({
  users,
  onInspectUser,
}) => {
  return (
    <div className="card tenants-users-card">
      <div className="users-card-header">
        <div>
          <h2 className="matrix-title">Directorio de Usuarios Federados de la Red</h2>
          <p className="matrix-subtitle">
            Lista centralizada de médicos y personal administrativo en todas las sedes conectadas.
          </p>
        </div>
        <span className="badge badge-info">{users.length} usuarios listados</span>
      </div>

      <div className="users-table-wrapper">
        <table className="table">
          <thead>
            <tr>
              <th>Usuario & Contacto</th>
              <th>Sede Adscrita</th>
              <th>Rol en Sede</th>
              <th>Estado</th>
              <th style={{ textAlign: 'right' }}>Acción</th>
            </tr>
          </thead>
          <tbody>
            {users.length === 0 ? (
              <tr>
                <td colSpan={5} style={{ textAlign: 'center', padding: '30px' }}>
                  <Icon name="users" size="lg" />
                  <p style={{ margin: '8px 0 0 0', color: 'var(--text-muted)' }}>
                    No se encontraron usuarios con los criterios de búsqueda.
                  </p>
                </td>
              </tr>
            ) : (
              users.map((u) => (
                <tr key={`${u.tenantId}-${u.id}`}>
                  <td>
                    <div className="user-table-cell">
                      <div className="user-avatar-circle">{u.avatarInitials}</div>
                      <div>
                        <b className="user-cell-name">{u.nombre}</b>
                        <span className="user-cell-email">{u.email}</span>
                      </div>
                    </div>
                  </td>
                  <td>
                    <div className="user-tenant-cell">
                      <span className="tenant-cell-name">{u.tenantNombre}</span>
                      <span className="mono-sub">{u.tenantId}</span>
                    </div>
                  </td>
                  <td>
                    <span className="user-cell-role">{u.rol}</span>
                  </td>
                  <td>
                    <span className={`badge ${u.estado === 'Activo' ? 'ok' : 'err'}`}>
                      {u.estado}
                    </span>
                  </td>
                  <td style={{ textAlign: 'right' }}>
                    <button
                      type="button"
                      className="btn btn-secondary btn-sm"
                      onClick={() => onInspectUser?.(u.nombre)}
                      title="Ver permisos del usuario"
                    >
                      <Icon name="eye" size="sm" />
                      <span>Ver</span>
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

