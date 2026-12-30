import React from 'react';
import { TenantData } from '../types/tenants.types';

interface TenantTabEquipoProps {
  selectedTenant: TenantData;
}

export const TenantTabEquipo: React.FC<TenantTabEquipoProps> = ({ selectedTenant }) => {
  return (
    <div className="modal-tab-content">
      <div className="modal-team-list">
        {selectedTenant.usuarios.map((u) => (
          <div key={u.id} className="modal-team-item">
            <div className="user-avatar-circle">{u.avatarInitials}</div>
            <div className="modal-team-info">
              <b className="modal-team-name">{u.nombre}</b>
              <span className="modal-team-meta">
                {u.email} • {u.rol}
              </span>
            </div>
            <span className={`badge ${u.estado === 'Activo' ? 'ok' : 'err'}`}>{u.estado}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

