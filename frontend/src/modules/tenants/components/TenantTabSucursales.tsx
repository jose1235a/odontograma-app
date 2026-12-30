import React from 'react';
import { Icon } from '../../../shared/components/Icon';
import { TenantData } from '../types/tenants.types';

interface TenantTabSucursalesProps {
  selectedTenant: TenantData;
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
}

export const TenantTabSucursales: React.FC<TenantTabSucursalesProps> = ({
  selectedTenant,
  showNewSucursalForm,
  setShowNewSucursalForm,
  newSucursalForm,
  setNewSucursalForm,
  onAddSucursal,
  onToggleSucursalStatus,
}) => {
  return (
    <div className="modal-tab-content">
      <div className="sucursales-header-row">
        <div>
          <h4 className="sucursales-title">Sedes y Sucursales de {selectedTenant.nombre}</h4>
          <p className="tab-instructions" style={{ margin: 0 }}>
            Gestiona las sedes físicas, consultorios y sillones dentales vinculados a esta organización.
          </p>
        </div>
        {!showNewSucursalForm && (
          <button
            type="button"
            className="btn btn-primary btn-sm"
            onClick={() => setShowNewSucursalForm(true)}
          >
            <Icon name="plus" size="sm" />
            <span>+ Nueva Sucursal</span>
          </button>
        )}
      </div>

      {/* FORMULARIO CREAR SUCURSAL */}
      {showNewSucursalForm && (
        <form className="sucursal-form-card" onSubmit={onAddSucursal}>
          <div className="sucursal-form-header">
            <h5>Añadir Nueva Sucursal o Sede Física</h5>
            <button
              type="button"
              className="icon-btn-compact"
              onClick={() => setShowNewSucursalForm(false)}
            >
              <Icon name="x" size="sm" />
            </button>
          </div>

          <div className="sucursal-form-grid">
            <div>
              <label className="label">Nombre de la Sucursal *</label>
              <input
                type="text"
                className="input"
                placeholder="Ej. Sede San Borja / Sede Chacarilla"
                value={newSucursalForm.nombre}
                onChange={(e) =>
                  setNewSucursalForm({ ...newSucursalForm, nombre: e.target.value })
                }
                required
              />
            </div>
            <div>
              <label className="label">Dirección Física</label>
              <input
                type="text"
                className="input"
                placeholder="Ej. Av. Javier Prado Este 2450"
                value={newSucursalForm.direccion}
                onChange={(e) =>
                  setNewSucursalForm({ ...newSucursalForm, direccion: e.target.value })
                }
              />
            </div>
            <div>
              <label className="label">Teléfono de la Sede</label>
              <input
                type="text"
                className="input"
                placeholder="Ej. 01 372 4567"
                value={newSucursalForm.telefono}
                onChange={(e) =>
                  setNewSucursalForm({ ...newSucursalForm, telefono: e.target.value })
                }
              />
            </div>
            <div>
              <label className="label">Consultorios / Sillones Disponibles</label>
              <input
                type="number"
                className="input"
                min="1"
                max="30"
                value={newSucursalForm.consultoriosCount}
                onChange={(e) =>
                  setNewSucursalForm({
                    ...newSucursalForm,
                    consultoriosCount: parseInt(e.target.value) || 1,
                  })
                }
              />
            </div>
          </div>

          <div className="sucursal-form-actions">
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={() => setShowNewSucursalForm(false)}
            >
              Cancelar
            </button>
            <button type="submit" className="btn btn-primary btn-sm">
              <Icon name="check" size="sm" />
              <span>Guardar y Habilitar Sucursal</span>
            </button>
          </div>
        </form>
      )}

      {/* LISTADO DE SUCURSALES */}
      <div className="modal-sucursal-list">
        {selectedTenant.sucursales?.length === 0 ? (
          <div className="tenants-empty-state" style={{ padding: '24px' }}>
            <Icon name="building" size="md" />
            <p>No hay sucursales registradas para esta clínica.</p>
          </div>
        ) : (
          selectedTenant.sucursales.map((suc) => (
            <div
              key={suc.id}
              className={`modal-sucursal-item ${suc.estado === 'Inactiva' ? 'is-inactive' : ''}`}
            >
              <div className="sucursal-item-main">
                <div className="sucursal-item-head">
                  <span className="sucursal-id-badge">{suc.id}</span>
                  <b className="sucursal-item-title">{suc.nombre}</b>
                  {suc.esMatriz && <span className="sucursal-matriz-pill">Sede Principal</span>}
                </div>
                <div className="sucursal-item-meta">
                  <span>
                    <Icon name="pin" size="sm" />
                    {suc.direccion}
                  </span>
                  <span>
                    <Icon name="phone" size="sm" />
                    {suc.telefono}
                  </span>
                  <span className="sucursal-consultorios-pill">
                    <Icon name="activity" size="sm" />
                    {suc.consultoriosCount} Consultorio{suc.consultoriosCount > 1 ? 's' : ''}
                  </span>
                </div>
              </div>

              <div className="sucursal-item-actions">
                <span className={`badge ${suc.estado === 'Activa' ? 'ok' : 'err'}`}>
                  {suc.estado}
                </span>
                {!suc.esMatriz && (
                  <button
                    type="button"
                    className="btn btn-secondary btn-sm"
                    onClick={() => onToggleSucursalStatus(suc.id)}
                  >
                    {suc.estado === 'Activa' ? 'Desactivar' : 'Activar'}
                  </button>
                )}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

