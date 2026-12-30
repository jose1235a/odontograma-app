import React from 'react';
import { Icon } from '../../../shared/components/Icon';
import { SubscriptionPlanDef, NewTenantFormState } from '../types/tenants.types';

interface ModalNewTenantProps {
  isOpen: boolean;
  onClose: () => void;
  activePlansList: SubscriptionPlanDef[];
  newTenantForm: NewTenantFormState;
  setNewTenantForm: React.Dispatch<React.SetStateAction<NewTenantFormState>>;
  onCreateTenant: (e: React.FormEvent) => void;
}

export const ModalNewTenant: React.FC<ModalNewTenantProps> = ({
  isOpen,
  onClose,
  activePlansList,
  newTenantForm,
  setNewTenantForm,
  onCreateTenant,
}) => {
  if (!isOpen) return null;

  const isIndependiente = newTenantForm.modalidad === 'independiente';

  const handleModalidadChange = (modalidad: 'clinica' | 'independiente') => {
    const basicoPlan = activePlansList.find((p) => p.id === 'basico')?.nombre;
    const proPlan = activePlansList.find((p) => p.id === 'pro')?.nombre;

    setNewTenantForm((prev) => ({
      ...prev,
      modalidad,
      tipo: modalidad === 'independiente' ? 'independiente' : 'subordinado',
      documentoTipo: modalidad === 'independiente' ? 'DNI' : 'RUC',
      plan:
        modalidad === 'independiente'
          ? basicoPlan || prev.plan
          : proPlan || prev.plan,
    }));
  };

  return (
    <div className="modal-overlay">
      <div className="modal" style={{ maxWidth: '560px' }} onClick={(e) => e.stopPropagation()}>
        <form onSubmit={onCreateTenant}>
          <div className="modal-head">
            <div className="modal-title-group">
              <div className="modal-icon-badge">
                <Icon name="plus" size="md" />
              </div>
              <div>
                <h3 className="modal-title">Registrar Clínica o Consultorio</h3>
                <span className="modal-sub">
                  Crea un tenant aislado para clínica multisede u odontólogo independiente
                </span>
              </div>
            </div>
            <button type="button" className="icon-btn" onClick={onClose}>
              <Icon name="x" size="sm" />
            </button>
          </div>

          <div className="modal-body" style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            <div>
              <label className="label">Modalidad de Operación *</label>
              <select
                className="select"
                value={newTenantForm.modalidad}
                onChange={(e) =>
                  handleModalidadChange(e.target.value as 'clinica' | 'independiente')
                }
              >
                <option value="clinica">Clínica Dental / Empresa (Multi-Sede)</option>
                <option value="independiente">
                  Odontólogo Independiente (Consultorio Unipersonal)
                </option>
              </select>
            </div>

            <div>
              <label className="label">
                {isIndependiente
                  ? 'Nombre del Consultorio o Marca Personal *'
                  : 'Nombre Comercial de la Clínica / Sede *'}
              </label>
              <input
                type="text"
                className="input"
                placeholder={
                  isIndependiente
                    ? 'Ej. Consultorio Dr. Andrés Salazar'
                    : 'Ej. Dental FC — Sede Magdalena'
                }
                value={newTenantForm.nombre}
                onChange={(e) => setNewTenantForm({ ...newTenantForm, nombre: e.target.value })}
                required
              />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
              <div>
                <label className="label">Documento (DNI / C.E. / RUC) *</label>
                <div style={{ display: 'flex', gap: '8px' }}>
                  <select
                    className="select"
                    style={{ width: '92px', flexShrink: 0 }}
                    value={newTenantForm.documentoTipo}
                    onChange={(e) =>
                      setNewTenantForm({
                        ...newTenantForm,
                        documentoTipo: e.target.value as 'RUC' | 'DNI' | 'CE',
                      })
                    }
                  >
                    <option value="DNI">DNI</option>
                    <option value="CE">C.E.</option>
                    <option value="RUC">RUC</option>
                  </select>
                  <input
                    type="text"
                    className="input"
                    maxLength={
                      newTenantForm.documentoTipo === 'DNI'
                        ? 8
                        : newTenantForm.documentoTipo === 'RUC'
                          ? 11
                          : 15
                    }
                    placeholder={
                      newTenantForm.documentoTipo === 'RUC'
                        ? '2060...'
                        : newTenantForm.documentoTipo === 'DNI'
                          ? '8 dígitos'
                          : 'N° carné'
                    }
                    value={newTenantForm.documentoNumero}
                    onChange={(e) =>
                      setNewTenantForm({ ...newTenantForm, documentoNumero: e.target.value })
                    }
                    required
                  />
                </div>
              </div>

              {isIndependiente ? (
                <div>
                  <label className="label">N° Colegiatura COP (Opcional)</label>
                  <input
                    type="text"
                    className="input"
                    placeholder="Ej. COP 31877"
                    value={newTenantForm.copTitular}
                    onChange={(e) =>
                      setNewTenantForm({ ...newTenantForm, copTitular: e.target.value })
                    }
                  />
                </div>
              ) : (
                <div>
                  <label className="label">Tipo de Sede</label>
                  <select
                    className="select"
                    value={newTenantForm.tipo}
                    onChange={(e) =>
                      setNewTenantForm({
                        ...newTenantForm,
                        tipo: e.target.value as 'subordinado' | 'franquicia' | 'independiente',
                      })
                    }
                  >
                    <option value="subordinado">Sucursal Subordinada</option>
                    <option value="franquicia">Franquicia Externa</option>
                  </select>
                </div>
              )}
            </div>

            <div>
              <label className="label">Plan de Suscripción</label>
              <select
                className="select"
                value={newTenantForm.plan}
                onChange={(e) => setNewTenantForm({ ...newTenantForm, plan: e.target.value })}
              >
                {activePlansList.map((p) => (
                  <option key={p.id} value={p.nombre}>
                    {p.nombre} ({p.almacenamiento}) — S/ {p.precioMensual}/mes
                  </option>
                ))}
              </select>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
              <div>
                <label className="label">
                  {isIndependiente
                    ? 'Odontólogo Titular'
                    : 'Director o Admin Inicial'}
                </label>
                <input
                  type="text"
                  className="input"
                  placeholder="Dr. Nombre Apellido"
                  value={newTenantForm.adminNombre}
                  onChange={(e) =>
                    setNewTenantForm({ ...newTenantForm, adminNombre: e.target.value })
                  }
                />
              </div>
              <div>
                <label className="label">Email de Acceso</label>
                <input
                  type="email"
                  className="input"
                  placeholder={
                    isIndependiente
                      ? 'doctor@consultorio.pe'
                      : 'admin@sede.dentalfc.pe'
                  }
                  value={newTenantForm.adminEmail}
                  onChange={(e) =>
                    setNewTenantForm({ ...newTenantForm, adminEmail: e.target.value })
                  }
                />
              </div>
            </div>
          </div>

          <div className="modal-foot">
            <button type="button" className="btn btn-secondary" onClick={onClose}>
              Cancelar
            </button>
            <button type="submit" className="btn btn-primary">
              <Icon name="check" size="sm" />
              <span>
                {isIndependiente ? 'Crear Consultorio' : 'Aprovisionar Sede'}
              </span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

