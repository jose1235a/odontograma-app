import React from 'react';
import { Icon } from '../../../shared/components/Icon';
import { RoleDefinition } from '../types/roles.types';

interface RoleAssignedUsersPanelProps {
  activeRole: RoleDefinition;
  onShowToast?: (msg: string) => void;
}

export const RoleAssignedUsersPanel: React.FC<RoleAssignedUsersPanelProps> = ({
  activeRole,
  onShowToast,
}) => {
  return (
    <div className="card" style={{ position: 'sticky', top: '80px' }}>
      <div className="card-head">
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Icon name="users" style={{ color: 'var(--primary-2)' }} />
          <div>
            <h3 style={{ margin: 0, fontSize: '15px' }}>Usuarios con este Perfil</h3>
            <span className="sub" style={{ fontSize: '11.5px' }}>{activeRole.usersCount} miembros asignados</span>
          </div>
        </div>
      </div>

      <div className="card-body" style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        {activeRole.assignedUsers.map((user, idx) => (
          <div
            key={idx}
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '10px 12px',
              borderRadius: '10px',
              background: 'var(--surface-2)',
              border: '1px solid var(--border)',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <div className="avatar alt2" style={{ position: 'relative', width: '34px', height: '34px', fontSize: '12px' }}>
                {user.avatar}
                <span
                  style={{
                    position: 'absolute',
                    bottom: 0,
                    right: 0,
                    width: '8px',
                    height: '8px',
                    borderRadius: '50%',
                    background: user.status === 'online' ? 'var(--ok)' : 'var(--text-muted)',
                    border: '1.5px solid var(--surface-2)',
                  }}
                />
              </div>
              <div>
                <b style={{ fontSize: '13px', display: 'block', color: 'var(--text)' }}>{user.name}</b>
                <span style={{ fontSize: '11px', color: 'var(--text-muted)' }}>{user.email}</span>
              </div>
            </div>

            <button
              className="icon-btn"
              title="Ver ficha del profesional"
              onClick={() => onShowToast?.(`Ficha de ${user.name} abierta`)}
            >
              <Icon name="eye" size="sm" />
            </button>
          </div>
        ))}

        <button
          type="button"
          className="btn"
          style={{ width: '100%', justifyContent: 'center', marginTop: '8px' }}
          onClick={() => onShowToast?.('Abriendo selector de usuarios para vincular al rol')}
        >
          <Icon name="plus" size="sm" />
          <span>Asignar Más Usuarios</span>
        </button>
      </div>

      {/* Caja de Ayuda de Seguridad */}
      <div
        style={{
          padding: '16px',
          background: 'var(--primary-soft)',
          borderTop: '1px solid var(--border)',
          borderRadius: '0 0 16px 16px',
          fontSize: '12px',
          color: 'var(--text-soft)',
          lineHeight: 1.45,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontWeight: 700, color: 'var(--primary-2)', marginBottom: '4px' }}>
          <Icon name="shield" size="sm" />
          <span>Aislamiento Criptográfico</span>
        </div>
        Los cambios en los roles se aplican inmediatamente mediante la revalidación del token JWT del usuario sin requerir reinicio de sesión.
      </div>
    </div>
  );
};

