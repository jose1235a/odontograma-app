import React, { useState } from 'react';
import { Icon } from '../../shared/components/Icon';
import { SubscriptionPlanDef } from '../../shared/data/plansData';
import {
  STORAGE_OPTIONS,
  SEDES_OPTIONS,
  USERS_OPTIONS,
} from './types/planes.types';
import { PlanFormFeaturesSelector } from './components/PlanFormFeaturesSelector';

interface CrearPlanModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (plan: SubscriptionPlanDef) => void;
  onShowToast?: (msg: string, type?: 'ok' | 'warn' | 'err') => void;
}

export const CrearPlanModal: React.FC<CrearPlanModalProps> = ({
  isOpen,
  onClose,
  onSave,
  onShowToast,
}) => {
  const [nombre, setNombre] = useState('');
  const [badge, setBadge] = useState('PERSONALIZADO');
  const [descripcion, setDescripcion] = useState('');
  const [precioMensual, setPrecioMensual] = useState<number>(169);
  const [precioAnual, setPrecioAnual] = useState<number>(135);
  const [almacenamiento, setAlmacenamiento] = useState('20 GB');
  const [limiteSedes, setLimiteSedes] = useState('Hasta 3 Sedes');
  const [limiteUsuarios, setLimiteUsuarios] = useState('Hasta 5 Usuarios activos');
  const [selectedFeatures, setSelectedFeatures] = useState<string[]>([
    'Agenda & Citas Clínicas',
    'Pacientes & Historias Clínicas',
    'Odontograma 3D Avanzado FDI',
    'Caja Diaria & Pagos',
    'Facturación Electrónica SUNAT',
  ]);
  const [customFeatureInput, setCustomFeatureInput] = useState('');

  if (!isOpen) return null;

  const handlePriceChange = (val: number) => {
    setPrecioMensual(val);
    setPrecioAnual(Math.round(val * 0.8));
  };

  const toggleFeature = (feat: string) => {
    setSelectedFeatures((prev) =>
      prev.includes(feat) ? prev.filter((f) => f !== feat) : [...prev, feat]
    );
  };

  const handleAddCustomFeature = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = customFeatureInput.trim();
    if (!trimmed) return;
    if (selectedFeatures.includes(trimmed)) {
      onShowToast?.('Esta característica ya está agregada', 'warn');
      return;
    }
    setSelectedFeatures((prev) => [...prev, trimmed]);
    setCustomFeatureInput('');
  };

  const handleRemoveFeature = (feat: string) => {
    setSelectedFeatures((prev) => prev.filter((f) => f !== feat));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!nombre.trim()) {
      onShowToast?.('Por favor ingresa el nombre del nuevo plan.', 'warn');
      return;
    }
    if (!precioMensual || precioMensual <= 0) {
      onShowToast?.('El precio mensual debe ser mayor a 0.', 'warn');
      return;
    }
    if (selectedFeatures.length === 0) {
      onShowToast?.('Selecciona al menos una funcionalidad o módulo.', 'warn');
      return;
    }

    const newPlan: SubscriptionPlanDef = {
      id: `plan_${Date.now()}`,
      nombre: nombre.trim(),
      badge: badge.trim() || undefined,
      descripcion:
        descripcion.trim() ||
        `Plan personalizado con ${almacenamiento} de almacenamiento y soporte institucional.`,
      precioMensual: Number(precioMensual),
      precioAnual: Number(precioAnual) || Math.round(Number(precioMensual) * 0.8),
      almacenamiento,
      limiteSedes,
      limiteUsuarios,
      features: selectedFeatures,
      isCustom: true,
      ctaText: 'Elegir Plan',
      ctaVariant: 'emerald',
    };

    onSave(newPlan);
    onShowToast?.(`¡Plan "${newPlan.nombre}" creado exitosamente!`, 'ok');
    onClose();
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div
        className="modal"
        style={{ maxWidth: '700px', maxHeight: '90vh', display: 'flex', flexDirection: 'column' }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="modal-head">
          <div className="modal-title-group">
            <div
              className="modal-icon-badge"
              style={{ background: 'var(--primary-soft)', color: 'var(--primary)' }}
            >
              <Icon name="plus" size="md" />
            </div>
            <div>
              <h3 className="modal-title">Crear Nuevo Plan de Suscripción</h3>
              <span className="modal-sub">
                Configura un plan a medida que estará disponible para todas las sedes y clínicas
              </span>
            </div>
          </div>
          <button type="button" className="icon-btn" onClick={onClose} title="Cerrar">
            <Icon name="x" size="sm" />
          </button>
        </div>

        <form
          onSubmit={handleSubmit}
          style={{ display: 'flex', flexDirection: 'column', flex: 1, overflow: 'hidden' }}
        >
          <div
            className="modal-body"
            style={{
              overflowY: 'auto',
              display: 'flex',
              flexDirection: 'column',
              gap: '16px',
              padding: '20px 24px',
            }}
          >
            {/* Nombre y Badge */}
            <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '12px' }}>
              <div>
                <label className="label">
                  Nombre del Plan <span style={{ color: 'var(--err)' }}>*</span>
                </label>
                <input
                  type="text"
                  className="input"
                  placeholder="Ej. Plan Quirúrgico & Estética"
                  value={nombre}
                  onChange={(e) => setNombre(e.target.value)}
                  required
                />
              </div>
              <div>
                <label className="label">Insignia / Badge</label>
                <input
                  type="text"
                  className="input"
                  placeholder="Ej. PERSONALIZADO"
                  value={badge}
                  onChange={(e) => setBadge(e.target.value.toUpperCase())}
                />
              </div>
            </div>

            {/* Descripción Breve */}
            <div>
              <label className="label">Descripción o Enfoque Clínico</label>
              <input
                type="text"
                className="input"
                placeholder="Ej. Diseñado para centros odontológicos con múltiples sillones quirúrgicos"
                value={descripcion}
                onChange={(e) => setDescripcion(e.target.value)}
              />
            </div>

            {/* Precios Mensual y Anual */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
              <div>
                <label className="label">
                  Precio Mensual (S/) <span style={{ color: 'var(--err)' }}>*</span>
                </label>
                <div style={{ position: 'relative' }}>
                  <span
                    style={{
                      position: 'absolute',
                      left: '12px',
                      top: '50%',
                      transform: 'translateY(-50%)',
                      color: 'var(--text-muted)',
                      fontWeight: 600,
                    }}
                  >
                    S/
                  </span>
                  <input
                    type="number"
                    min="1"
                    step="1"
                    className="input"
                    style={{ paddingLeft: '36px' }}
                    value={precioMensual}
                    onChange={(e) => handlePriceChange(Number(e.target.value))}
                    required
                  />
                </div>
              </div>
              <div>
                <label className="label">
                  Precio Anual (S/ mes){' '}
                  <span style={{ fontSize: '11px', color: 'var(--ok)' }}>(20% desc. sugerido)</span>
                </label>
                <div style={{ position: 'relative' }}>
                  <span
                    style={{
                      position: 'absolute',
                      left: '12px',
                      top: '50%',
                      transform: 'translateY(-50%)',
                      color: 'var(--text-muted)',
                      fontWeight: 600,
                    }}
                  >
                    S/
                  </span>
                  <input
                    type="number"
                    min="1"
                    step="1"
                    className="input"
                    style={{ paddingLeft: '36px' }}
                    value={precioAnual}
                    onChange={(e) => setPrecioAnual(Number(e.target.value))}
                    required
                  />
                </div>
              </div>
            </div>

            {/* Capacidad y Límites */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '12px' }}>
              <div>
                <label className="label">Almacenamiento</label>
                <select
                  className="select"
                  value={almacenamiento}
                  onChange={(e) => setAlmacenamiento(e.target.value)}
                >
                  {STORAGE_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="label">Límite de Sedes</label>
                <select
                  className="select"
                  value={limiteSedes}
                  onChange={(e) => setLimiteSedes(e.target.value)}
                >
                  {SEDES_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="label">Límite de Usuarios</label>
                <select
                  className="select"
                  value={limiteUsuarios}
                  onChange={(e) => setLimiteUsuarios(e.target.value)}
                >
                  {USERS_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Módulos y Características */}
            <PlanFormFeaturesSelector
              selectedFeatures={selectedFeatures}
              toggleFeature={toggleFeature}
              customFeatureInput={customFeatureInput}
              setCustomFeatureInput={setCustomFeatureInput}
              handleAddCustomFeature={handleAddCustomFeature}
              handleRemoveFeature={handleRemoveFeature}
            />
          </div>

          <div
            className="modal-foot"
            style={{
              borderTop: '1px solid var(--border)',
              padding: '16px 24px',
              display: 'flex',
              justifyContent: 'flex-end',
              gap: '10px',
            }}
          >
            <button type="button" className="btn btn-secondary" onClick={onClose}>
              Cancelar
            </button>
            <button type="submit" className="btn btn-primary">
              <Icon name="check" size="sm" />
              <span>Guardar y Activar Plan</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
