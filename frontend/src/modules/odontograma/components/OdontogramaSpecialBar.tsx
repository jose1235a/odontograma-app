import React from 'react';
import { Icon } from '../../../shared/components/Icon';
import { DentalBridge, OrthoState } from '../types/odontograma.types';

interface OdontogramaSpecialBarProps {
  currentOrthoScope: 'none' | 'both' | 'superior' | 'inferior';
  onOrthoScopeChange: (scope: 'none' | 'both' | 'superior' | 'inferior') => void;
  orthoState: OrthoState;
  setOrthoState: React.Dispatch<React.SetStateAction<OrthoState>>;
  bridges: DentalBridge[];
  showBridgeForm: boolean;
  setShowBridgeForm: (show: boolean) => void;
  newBridgeStart: number;
  setNewBridgeStart: (num: number) => void;
  newBridgeEnd: number;
  setNewBridgeEnd: (num: number) => void;
  newBridgeMaterial: 'Zirconio' | 'Metal-Porcelana' | 'Provisorio';
  setNewBridgeMaterial: (mat: 'Zirconio' | 'Metal-Porcelana' | 'Provisorio') => void;
  onAddBridge: (start: number, end: number, material: 'Zirconio' | 'Metal-Porcelana' | 'Provisorio') => void;
  onRemoveBridge: (bridgeId: string) => void;
  selectedTooth: number;
  allTeethNumbers: number[];
}

export const OdontogramaSpecialBar: React.FC<OdontogramaSpecialBarProps> = ({
  currentOrthoScope,
  onOrthoScopeChange,
  orthoState,
  setOrthoState,
  bridges,
  showBridgeForm,
  setShowBridgeForm,
  newBridgeStart,
  setNewBridgeStart,
  newBridgeEnd,
  setNewBridgeEnd,
  newBridgeMaterial,
  setNewBridgeMaterial,
  onAddBridge,
  onRemoveBridge,
  selectedTooth,
  allTeethNumbers,
}) => {
  return (
    <div className="odo-special-bar">
      <div className="odo-special-group">
        <span className="odo-special-title">
          <Icon name="activity" size="sm" style={{ color: 'var(--primary)' }} />
          <span>Ortodoncia (Brackets):</span>
        </span>

        {/* Única opción: Aplicar en Dentadura con selector de alcance */}
        <select
          className={`select select-sm ortho-scope-select ${currentOrthoScope !== 'none' ? 'active' : ''}`}
          value={currentOrthoScope}
          onChange={(e) => onOrthoScopeChange(e.target.value as 'none' | 'both' | 'superior' | 'inferior')}
          title="Seleccionar en qué dentadura aplicar los brackets"
        >
          <option value="none">-- Sin Ortodoncia --</option>
          <option value="both">Ambas Dentaduras (Superior e Inferior)</option>
          <option value="superior">Solo Dentadura Superior</option>
          <option value="inferior">Solo Dentadura Inferior</option>
        </select>

        {currentOrthoScope !== 'none' && (
          <>
            <select
              className="select select-sm"
              style={{ height: '28px', fontSize: '11px', padding: '0 8px' }}
              value={orthoState.superior.active ? orthoState.superior.bracketType : orthoState.inferior.bracketType}
              onChange={(e) => {
                const val = e.target.value as any;
                setOrthoState((prev) => ({
                  superior: { ...prev.superior, bracketType: val },
                  inferior: { ...prev.inferior, bracketType: val },
                }));
              }}
            >
              <option value="Metálico">Brackets Metálicos</option>
              <option value="Zafiro Estético">Brackets Zafiro Estético</option>
              <option value="Autoligable">Brackets Autoligables</option>
            </select>

            <div className="ligature-color-swatches" title="Color de ligaduras elásticas">
              {[
                { color: '#3b82f6', name: 'Azul' },
                { color: '#94a3b8', name: 'Plata' },
                { color: '#ec4899', name: 'Rosa' },
                { color: '#10b981', name: 'Verde' },
              ].map((c) => (
                <button
                  key={c.color}
                  type="button"
                  className={`ligature-color-btn ${
                    (orthoState.superior.active
                      ? orthoState.superior.ligatureColor
                      : orthoState.inferior.ligatureColor) === c.color
                      ? 'active'
                      : ''
                  }`}
                  style={{ background: c.color }}
                  onClick={() =>
                    setOrthoState((prev) => ({
                      superior: { ...prev.superior, ligatureColor: c.color },
                      inferior: { ...prev.inferior, ligatureColor: c.color },
                    }))
                  }
                  title={`Ligaduras ${c.name}`}
                />
              ))}
            </div>

            <button
              type="button"
              className="ortho-remove-mini-btn"
              onClick={() => onOrthoScopeChange('none')}
              title="Retirar ortodoncia"
            >
              <Icon name="x" size="sm" />
              <span>Quitar</span>
            </button>
          </>
        )}
      </div>

      <div className="odo-special-group">
        <span className="odo-special-title">
          <Icon name="layers" size="sm" style={{ color: 'var(--gold, #eab308)' }} />
          <span>Puentes Fijos:</span>
        </span>

        {bridges.length === 0 && !showBridgeForm && (
          <span style={{ fontSize: '11px', color: 'var(--text-muted)', fontStyle: 'italic' }}>
            Sin puentes aplicados
          </span>
        )}

        {bridges.map((b) => (
          <div key={b.id} className="bridge-chip-item">
            <span>{`Puente #${b.startTooth}—#${b.endTooth} (${b.material})`}</span>
            <button
              type="button"
              className="bridge-chip-delete"
              onClick={() => onRemoveBridge(b.id)}
              title={`Quitar puente dental #${b.startTooth}—#${b.endTooth}`}
              style={{ display: 'inline-flex', alignItems: 'center', gap: '3px' }}
            >
              <Icon name="x" size="xs" />
              <span>Quitar</span>
            </button>
          </div>
        ))}

        {!showBridgeForm ? (
          <button
            type="button"
            className="btn btn-sm btn-secondary"
            style={{ padding: '3px 8px', fontSize: '11px', height: '26px' }}
            onClick={() => {
              setNewBridgeStart(selectedTooth);
              setNewBridgeEnd(
                selectedTooth <= 28
                  ? selectedTooth + 2 > 28
                    ? 28
                    : selectedTooth + 2
                  : selectedTooth + 2 > 48
                  ? 48
                  : selectedTooth + 2
              );
              setShowBridgeForm(true);
            }}
          >
            <Icon name="plus" size="sm" />
            <span>+ Crear Puente</span>
          </button>
        ) : (
          <div className="bridge-inline-form">
            <span style={{ fontSize: '11px', fontWeight: 600 }}>Pilar 1:</span>
            <select
              className="select select-sm"
              style={{ height: '24px', fontSize: '11px', padding: '0 4px' }}
              value={newBridgeStart}
              onChange={(e) => setNewBridgeStart(Number(e.target.value))}
            >
              {allTeethNumbers.map((n) => (
                <option key={n} value={n}>
                  #{n}
                </option>
              ))}
            </select>
            <span style={{ fontSize: '11px', fontWeight: 600 }}>Pilar 2:</span>
            <select
              className="select select-sm"
              style={{ height: '24px', fontSize: '11px', padding: '0 4px' }}
              value={newBridgeEnd}
              onChange={(e) => setNewBridgeEnd(Number(e.target.value))}
            >
              {allTeethNumbers.map((n) => (
                <option key={n} value={n}>
                  #{n}
                </option>
              ))}
            </select>
            <select
              className="select select-sm"
              style={{ height: '24px', fontSize: '11px', padding: '0 4px' }}
              value={newBridgeMaterial}
              onChange={(e) => setNewBridgeMaterial(e.target.value as any)}
            >
              <option value="Zirconio">Zirconio</option>
              <option value="Metal-Porcelana">Metal-Porcelana</option>
              <option value="Provisorio">Provisorio</option>
            </select>
            <button
              type="button"
              className="btn btn-sm btn-primary"
              style={{ height: '24px', padding: '0 8px', fontSize: '11px' }}
              onClick={() => onAddBridge(newBridgeStart, newBridgeEnd, newBridgeMaterial)}
            >
              Aplicar Puente
            </button>
            <button
              type="button"
              className="btn btn-sm btn-ghost"
              style={{ height: '24px', padding: '0 6px', fontSize: '11px', display: 'inline-flex', alignItems: 'center' }}
              onClick={() => setShowBridgeForm(false)}
            >
              <Icon name="x" size="xs" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

