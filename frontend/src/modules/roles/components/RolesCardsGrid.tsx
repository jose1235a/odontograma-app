import React from 'react';
import { Icon } from '../../../shared/components/Icon';
import { RoleDefinition } from '../types/roles.types';

interface RolesCardsGridProps {
  roles: RoleDefinition[];
  selectedRoleId: string;
  onSelectRole: (roleId: string) => void;
  countActivePerms: (roleId: string) => number;
  totalPerms: number;
}

export const RolesCardsGrid: React.FC<RolesCardsGridProps> = ({
  roles,
  selectedRoleId,
  onSelectRole,
  countActivePerms,
  totalPerms,
}) => {
  return (
    <div className="roles-grid-cards">
      {roles.map((role) => {
        const isSelected = selectedRoleId === role.id;
        const activeCount = countActivePerms(role.id);
        const pct = Math.round((activeCount / totalPerms) * 100);

        return (
          <div
            key={role.id}
            className={`role-card-pro ${isSelected ? 'active' : ''}`}
            onClick={() => onSelectRole(role.id)}
          >
            <div className="role-card-top">
              <div className="role-icon-box">
                <Icon name={role.icon} size="md" />
              </div>
              <span className={`badge ${role.levelBadge}`} style={{ fontSize: '11px' }}>
                {role.level}
              </span>
            </div>

            <div>
              <div className="role-title">{role.name}</div>
              <div className="role-desc">{role.desc}</div>
            </div>

            <div className="role-footer">
              <div>
                <b style={{ color: 'var(--text)', fontFamily: 'var(--font-mono)' }}>{activeCount} / {totalPerms}</b>
                <span style={{ color: 'var(--text-muted)', marginLeft: '4px' }}>permisos ({pct}%)</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <Icon name="users" size="sm" />
                <span style={{ fontWeight: 600 }}>{role.usersCount} usuarios</span>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

