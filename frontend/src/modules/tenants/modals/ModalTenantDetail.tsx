import React from 'react';
import { Icon } from '../../../shared/components/Icon';
import {
  TenantData,
  ModalTab,
  SubscriptionPlanDef,
  TenantFeature,
} from '../types/tenants.types';
import { TenantTabGeneral } from '../components/TenantTabGeneral';
import { TenantTabSucursales } from '../components/TenantTabSucursales';
import { TenantTabModulos } from '../components/TenantTabModulos';
import { TenantTabEquipo } from '../components/TenantTabEquipo';

interface ModalTenantDetailProps {
  selectedTenant: TenantData;
  onClose: () => void;
  modalTab: ModalTab;
  setModalTab: (tab: ModalTab) => void;
  activePlansList: SubscriptionPlanDef[];
  onChangeTenantPlan: (tenantId: string, plan: SubscriptionPlanDef) => void;
  onToggleTenantStatus: (tenantId: string) => void;
  // Sucursales
  showNewSucursalForm: boolean;
  setShowNewSucursalForm: (show: boolean) => void;
  newSucursalForm: {
    nombre: string;
    direccion: string;
    telefono: string;
    consultoriosCount: number;
  };
  setNewSucursalForm: React.Dispatch<
    React.SetStateAction<{
      nombre: string;
      direccion: string;
      telefono: string;
      consultoriosCount: number;
    }>
  >;
  onAddSucursal: (e: React.FormEvent) => void;
  onToggleSucursalStatus: (sucursalId: string) => void;
  // Módulos
  currentFeatures: TenantFeature[];
  displayedFeatures: TenantFeature[];
  activeFeaturesCount: number;
  blockedFeaturesCount: number;
  moduleCategoryFilter: string;
  setModuleCategoryFilter: (cat: string) => void;
  moduleSearchQuery: string;
  setModuleSearchQuery: (q: string) => void;
  onToggleFeatureLock: (tenantId: string, featureId: string) => void;
  onToggleAllFeatures: (tenantId: string, enableAll: boolean) => void;
  onSaveTenantChanges: () => void;
}

export const ModalTenantDetail: React.FC<ModalTenantDetailProps> = ({
  selectedTenant,
  onClose,
  modalTab,
  setModalTab,
  activePlansList,
  onChangeTenantPlan,
  onToggleTenantStatus,
  showNewSucursalForm,
  setShowNewSucursalForm,
  newSucursalForm,
  setNewSucursalForm,
  onAddSucursal,
  onToggleSucursalStatus,
  currentFeatures,
  displayedFeatures,
  activeFeaturesCount,
  blockedFeaturesCount,
  moduleCategoryFilter,
  setModuleCategoryFilter,
  moduleSearchQuery,
  setModuleSearchQuery,
  onToggleFeatureLock,
  onToggleAllFeatures,
  onSaveTenantChanges,
}) => {
  return (
    <div className="modal-overlay">
      <div className="modal tenant-detail-modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-head">
          <div className="modal-title-group">
            <div className="modal-icon-badge">
              <Icon name="building" size="md" />
            </div>
            <div>
              <h3 className="modal-title">{selectedTenant.nombre}</h3>
              <span className="modal-sub">
                Código: <b>{selectedTenant.id}</b> •{' '}
                {selectedTenant.documentoTipo || (selectedTenant.ruc ? 'RUC' : 'DNI')}:{' '}
                <b>{selectedTenant.documentoNumero || selectedTenant.ruc || 'Sin registrar'}</b>
                {selectedTenant.copTitular ? ` • ${selectedTenant.copTitular}` : ''}
              </span>
            </div>
          </div>
          <button className="icon-btn" onClick={onClose}>
            <Icon name="x" size="sm" />
          </button>
        </div>

        {/* Pestañas del Modal */}
        <div className="modal-subtabs">
          <button
            type="button"
            className={`modal-subtab ${modalTab === 'general' ? 'active' : ''}`}
            onClick={() => setModalTab('general')}
          >
            <Icon name="layers" size="sm" />
            <span>General & Plan</span>
          </button>
          <button
            type="button"
            className={`modal-subtab ${modalTab === 'sucursales' ? 'active' : ''}`}
            onClick={() => setModalTab('sucursales')}
          >
            <Icon name="building" size="sm" />
            <span>Sucursales & Sedes ({selectedTenant.sucursales?.length || 0})</span>
          </button>
          <button
            type="button"
            className={`modal-subtab ${modalTab === 'modulos' ? 'active' : ''}`}
            onClick={() => setModalTab('modulos')}
          >
            <Icon name="lock" size="sm" />
            <span>Control de Módulos ({activeFeaturesCount}/{currentFeatures.length})</span>
          </button>
          <button
            type="button"
            className={`modal-subtab ${modalTab === 'equipo' ? 'active' : ''}`}
            onClick={() => setModalTab('equipo')}
          >
            <Icon name="users" size="sm" />
            <span>Equipo Médico ({selectedTenant.usuarios.length})</span>
          </button>
        </div>

        <div className="modal-body">
          {modalTab === 'general' && (
            <TenantTabGeneral
              selectedTenant={selectedTenant}
              activePlansList={activePlansList}
              onChangeTenantPlan={onChangeTenantPlan}
              onToggleTenantStatus={onToggleTenantStatus}
            />
          )}

          {modalTab === 'sucursales' && (
            <TenantTabSucursales
              selectedTenant={selectedTenant}
              showNewSucursalForm={showNewSucursalForm}
              setShowNewSucursalForm={setShowNewSucursalForm}
              newSucursalForm={newSucursalForm}
              setNewSucursalForm={setNewSucursalForm}
              onAddSucursal={onAddSucursal}
              onToggleSucursalStatus={onToggleSucursalStatus}
            />
          )}

          {modalTab === 'modulos' && (
            <TenantTabModulos
              selectedTenant={selectedTenant}
              displayedFeatures={displayedFeatures}
              activeFeaturesCount={activeFeaturesCount}
              blockedFeaturesCount={blockedFeaturesCount}
              moduleCategoryFilter={moduleCategoryFilter}
              setModuleCategoryFilter={setModuleCategoryFilter}
              moduleSearchQuery={moduleSearchQuery}
              setModuleSearchQuery={setModuleSearchQuery}
              onToggleFeatureLock={onToggleFeatureLock}
              onToggleAllFeatures={onToggleAllFeatures}
            />
          )}

          {modalTab === 'equipo' && <TenantTabEquipo selectedTenant={selectedTenant} />}
        </div>

        <div className="modal-foot">
          <button type="button" className="btn btn-secondary" onClick={onClose}>
            Cerrar
          </button>
          <button type="button" className="btn btn-primary" onClick={onSaveTenantChanges}>
            <Icon name="check" size="sm" />
            <span>Guardar Cambios</span>
          </button>
        </div>
      </div>
    </div>
  );
};
