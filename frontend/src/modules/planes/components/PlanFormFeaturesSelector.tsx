import React from 'react';
import { Icon } from '../../../shared/components/Icon';
import { DEFAULT_FEATURE_OPTIONS } from '../types/planes.types';

interface PlanFormFeaturesSelectorProps {
  selectedFeatures: string[];
  toggleFeature: (feat: string) => void;
  customFeatureInput: string;
  setCustomFeatureInput: (val: string) => void;
  handleAddCustomFeature: (e: React.FormEvent) => void;
  handleRemoveFeature: (feat: string) => void;
}

export const PlanFormFeaturesSelector: React.FC<PlanFormFeaturesSelectorProps> = ({
  selectedFeatures,
  toggleFeature,
  customFeatureInput,
  setCustomFeatureInput,
  handleAddCustomFeature,
  handleRemoveFeature,
}) => {
  return (
    <>
      {/* Selección de Funcionalidades & Módulos */}
      <div>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: '8px',
          }}
        >
          <label className="label" style={{ margin: 0 }}>
            Módulos y Características Incluidas ({selectedFeatures.length})
          </label>
          <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>
            Haz clic para activar o desactivar
          </span>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(2, 1fr)',
            gap: '8px',
            background: 'var(--surface-2)',
            padding: '12px',
            borderRadius: '10px',
            border: '1px solid var(--border)',
            marginBottom: '16px',
          }}
        >
          {DEFAULT_FEATURE_OPTIONS.map((feat) => {
            const isChecked = selectedFeatures.includes(feat);
            return (
              <button
                type="button"
                key={feat}
                onClick={() => toggleFeature(feat)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px',
                  padding: '8px 12px',
                  borderRadius: '8px',
                  fontSize: '12.5px',
                  textAlign: 'left',
                  cursor: 'pointer',
                  background: isChecked ? 'var(--primary-soft, rgba(37, 99, 235, 0.08))' : 'var(--surface)',
                  border: isChecked ? '1px solid var(--primary)' : '1px solid var(--border)',
                  color: isChecked ? 'var(--primary)' : 'var(--text)',
                  fontWeight: isChecked ? 600 : 500,
                  transition: 'all 0.15s ease',
                }}
              >
                <span
                  style={{
                    width: '14px',
                    height: '14px',
                    borderRadius: '4px',
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    background: isChecked ? 'var(--primary)' : 'transparent',
                    color: '#fff',
                    fontSize: '10px',
                    border: isChecked ? 'none' : '1px solid var(--border-strong)',
                  }}
                >
                  {isChecked && <Icon name="check" size="xs" />}
                </span>
                <span
                  style={{
                    flex: 1,
                    whiteSpace: 'nowrap',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                  }}
                >
                  {feat}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Agregar Característica Personalizada Adicional */}
      <div>
        <label className="label">Agregar Característica Personalizada</label>
        <div style={{ display: 'flex', gap: '8px' }}>
          <input
            type="text"
            className="input"
            placeholder="Ej. Integración con tomógrafo Cone Beam 3D"
            value={customFeatureInput}
            onChange={(e) => setCustomFeatureInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                e.preventDefault();
                handleAddCustomFeature(e);
              }
            }}
          />
          <button
            type="button"
            className="btn btn-secondary"
            onClick={handleAddCustomFeature}
            style={{ whiteSpace: 'nowrap' }}
          >
            <Icon name="plus" size="sm" />
            <span>Agregar</span>
          </button>
        </div>

        {/* Badges de características personalizadas añadidas */}
        {selectedFeatures.filter((f) => !DEFAULT_FEATURE_OPTIONS.includes(f)).length > 0 && (
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginTop: '10px' }}>
            {selectedFeatures
              .filter((f) => !DEFAULT_FEATURE_OPTIONS.includes(f))
              .map((feat) => (
                <span
                  key={feat}
                  className="badge"
                  style={{
                    background: 'var(--surface-3)',
                    color: 'var(--text)',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '6px',
                    padding: '4px 8px',
                  }}
                >
                  <span>{feat}</span>
                  <button
                    type="button"
                    onClick={() => handleRemoveFeature(feat)}
                    style={{
                      background: 'none',
                      border: 'none',
                      cursor: 'pointer',
                      color: 'var(--text-muted)',
                      padding: 0,
                      display: 'flex',
                      alignItems: 'center',
                    }}
                  >
                    <Icon name="x" size="xs" />
                  </button>
                </span>
              ))}
          </div>
        )}
      </div>
    </>
  );
};

