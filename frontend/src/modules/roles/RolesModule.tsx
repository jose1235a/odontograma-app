import React, { useState } from 'react';
import { Icon, IconName } from '../../shared/components/Icon';
import { NewRoleModal } from '../../shared/components/modals/NewRoleModal';
import {
  RolesModuleProps,
  RoleDefinition,
  INITIAL_ROLES,
  CATEGORIES,
  PERMISSION_LIST,
  INITIAL_PERMISSIONS,
} from './types/roles.types';
import { RolesBanner } from './components/RolesBanner';
import { RolesCardsGrid } from './components/RolesCardsGrid';
import { RolesGranularView } from './views/RolesGranularView';
import { RolesMatrixView } from './views/RolesMatrixView';
import './RolesModule.css';

export * from './types/roles.types';

export const RolesModule: React.FC<RolesModuleProps> = ({ onShowToast }) => {
  const [roles, setRoles] = useState<RoleDefinition[]>(INITIAL_ROLES);
  const [selectedRoleId, setSelectedRoleId] = useState<string>('doctor');
  const [viewMode, setViewMode] = useState<'granular' | 'matrix'>('granular');
  const [isNewRoleOpen, setIsNewRoleOpen] = useState(false);
  const [permissions, setPermissions] = useState<Record<string, Record<string, boolean>>>(INITIAL_PERMISSIONS);

  const activeRole = roles.find((r) => r.id === selectedRoleId) || roles[0];

  const togglePermission = (roleId: string, permId: string) => {
    setPermissions((prev) => ({
      ...prev,
      [roleId]: {
        ...prev[roleId],
        [permId]: !prev[roleId]?.[permId],
      },
    }));
  };

  const handleToggleCategory = (catId: string, grantAll: boolean) => {
    const permsInCat = PERMISSION_LIST.filter((p) => p.category === catId);
    setPermissions((prev) => {
      const updatedRole = { ...prev[selectedRoleId] };
      permsInCat.forEach((p) => {
        updatedRole[p.id] = grantAll;
      });
      return {
        ...prev,
        [selectedRoleId]: updatedRole,
      };
    });
    onShowToast?.(
      grantAll
        ? `Todos los permisos de la categoría activados para ${activeRole.name}`
        : `Permisos de la categoría revocados para ${activeRole.name}`
    );
  };

  const handleSave = () => {
    onShowToast?.(`Matriz RBAC guardada con éxito para el perfil ${activeRole.name}`);
  };

  const handleExportJSON = () => {
    onShowToast?.('Política de seguridad RBAC exportada en formato JSON seguro');
  };

  const handleCreateRole = (roleData: {
    id: string;
    name: string;
    title: string;
    desc: string;
    level: string;
    levelBadge: 'danger' | 'purple' | 'info' | 'warn';
    icon: IconName;
    grantedCategories: string[];
  }) => {
    const newRole: RoleDefinition = {
      id: roleData.id,
      name: roleData.name,
      title: roleData.title,
      desc: roleData.desc,
      level: roleData.level,
      levelBadge: roleData.levelBadge,
      icon: roleData.icon,
      usersCount: 0,
      assignedUsers: [],
    };

    const rolePerms: Record<string, boolean> = {};
    PERMISSION_LIST.forEach((p) => {
      rolePerms[p.id] = roleData.grantedCategories.includes(p.category);
    });

    setRoles((prev) => [...prev, newRole]);
    setPermissions((prev) => ({
      ...prev,
      [roleData.id]: rolePerms,
    }));
    setSelectedRoleId(roleData.id);
    onShowToast?.(`Perfil "${roleData.name}" registrado en la matriz RBAC`);
  };

  // Contador de permisos activos
  const countActivePerms = (roleId: string) => {
    const rolePerms = permissions[roleId] || {};
    return Object.values(rolePerms).filter(Boolean).length;
  };

  return (
    <section className="roles-module">
      {/* 1. Banner Corporativo */}
      <RolesBanner
        rolesCount={roles.length}
        onOpenNewRole={() => setIsNewRoleOpen(true)}
        onExportJSON={handleExportJSON}
        onSave={handleSave}
      />

      {/* 2. Selector de Modo de Vista (Granular vs Matriz) */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '20px',
          flexWrap: 'wrap',
          gap: '12px',
        }}
      >
        <div className="seg">
          <button
            type="button"
            className={viewMode === 'granular' ? 'active' : ''}
            onClick={() => setViewMode('granular')}
          >
            <Icon name="grid" size="sm" />
            <span>Configuración Granular por Rol</span>
          </button>
          <button
            type="button"
            className={viewMode === 'matrix' ? 'active' : ''}
            onClick={() => setViewMode('matrix')}
          >
            <Icon name="layers" size="sm" />
            <span>Matriz Comparativa Global</span>
          </button>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '12.5px', color: 'var(--text-muted)' }}>
          <span className="live-dot" />
          <span>Aislamiento de permisos activo por tenant institucional</span>
        </div>
      </div>

      {/* 3. Tarjetas Interactivas de Selección de Roles */}
      <RolesCardsGrid
        roles={roles}
        selectedRoleId={selectedRoleId}
        onSelectRole={setSelectedRoleId}
        countActivePerms={countActivePerms}
        totalPerms={PERMISSION_LIST.length}
      />

      {/* 4. Vista Seleccionada: Granular o Matriz */}
      {viewMode === 'granular' ? (
        <RolesGranularView
          activeRole={activeRole}
          categories={CATEGORIES}
          permissionList={PERMISSION_LIST}
          permissions={permissions}
          countActivePerms={countActivePerms}
          onToggleCategory={handleToggleCategory}
          onTogglePermission={togglePermission}
          onShowToast={onShowToast}
        />
      ) : (
        <RolesMatrixView
          roles={roles}
          categories={CATEGORIES}
          permissionList={PERMISSION_LIST}
          permissions={permissions}
          countActivePerms={countActivePerms}
          onTogglePermission={togglePermission}
        />
      )}

      {/* Modal para Crear Nuevo Rol RBAC */}
      <NewRoleModal
        isOpen={isNewRoleOpen}
        onClose={() => setIsNewRoleOpen(false)}
        onSubmit={handleCreateRole}
      />
    </section>
  );
};
export default RolesModule;
