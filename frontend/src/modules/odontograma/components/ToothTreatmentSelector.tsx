import React, { useState, useRef, useEffect, useMemo } from 'react';
import { Icon } from '../../../shared/components/Icon';
import { CaraDental } from '../../../shared/types/dental.types';
import {
  ClinicalTool,
  CLINICAL_TOOLS,
  TOOL_GROUPS,
} from '../types/odontograma.types';
import { SelectedToothInfo } from './ToothSvgPreview';

interface ToothTreatmentSelectorProps {
  selectedToothInfo: SelectedToothInfo;
  activeTool: ClinicalTool | null;
  setActiveTool: (tool: ClinicalTool | null) => void;
  applyClinicalCondition: (
    toothNum: number,
    faceKey?: CaraDental | 'todas',
    tool?: ClinicalTool | null,
    overrideMode?: 'reemplazar' | 'superponer'
  ) => void;
  paintMode: 'reemplazar' | 'superponer';
  setPaintMode: (mode: 'reemplazar' | 'superponer') => void;
}

export const ToothTreatmentSelector: React.FC<ToothTreatmentSelectorProps> = ({
  selectedToothInfo,
  activeTool,
  setActiveTool,
  applyClinicalCondition,
  paintMode,
  setPaintMode,
}) => {
  const [isSelect2Open, setIsSelect2Open] = useState(false);
  const [select2Search, setSelect2Search] = useState('');
  const select2Ref = useRef<HTMLDivElement>(null);
  const select2InputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setActiveTool(null);
    setIsSelect2Open(false);
  }, [selectedToothInfo.num, setActiveTool]);

  useEffect(() => {
    const handleOutsideClick = (event: MouseEvent) => {
      if (select2Ref.current && !select2Ref.current.contains(event.target as Node)) {
        setIsSelect2Open(false);
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, []);

  useEffect(() => {
    if (isSelect2Open && select2InputRef.current) {
      select2InputRef.current.focus();
    }
  }, [isSelect2Open]);

  const filteredTools = useMemo(() => {
    if (!select2Search.trim()) return CLINICAL_TOOLS;
    const q = select2Search.toLowerCase().trim();
    return CLINICAL_TOOLS.filter(
      (t) =>
        t.label.toLowerCase().includes(q) ||
        t.description.toLowerCase().includes(q) ||
        t.group.toLowerCase().includes(q) ||
        t.id.toLowerCase().includes(q)
    );
  }, [select2Search]);

  const activeToolItem = activeTool ? CLINICAL_TOOLS.find((t) => t.id === activeTool) : null;

  return (
    <div className="odo-painter-card">
      <div className="odo-painter-header">
        <div className="odo-painter-title">
          <Icon name="tag" size="sm" style={{ color: 'var(--primary)' }} />
          <span>Tratamiento en Pieza #{selectedToothInfo.num}:</span>
        </div>
        <span
          className="odo-tool-dot"
          style={{
            backgroundColor: activeToolItem ? activeToolItem.color : '#94a3b8',
          }}
          title={
            activeToolItem
              ? `Color activo: ${activeToolItem.label}`
              : 'Ningún tratamiento seleccionado'
          }
        />
      </div>

      {/* SELECTOR DE MODO DE APLICACIÓN: CAMBIAR ACTUAL O AGREGAR OTRO */}
      <div className="odo-paint-mode-toggle">
        <span className="odo-paint-mode-label">Al pintar cara:</span>
        <div className="odo-paint-mode-buttons">
          <button
            type="button"
            className={`odo-paint-mode-btn ${paintMode === 'reemplazar' ? 'active' : ''}`}
            onClick={() => setPaintMode('reemplazar')}
            title="Al hacer clic en una cara dental, cambia o sustituye el tratamiento actual por el nuevo seleccionado"
          >
            <Icon name="refresh" size="xs" />
            <span>Cambiar actual</span>
          </button>
          <button
            type="button"
            className={`odo-paint-mode-btn ${paintMode === 'superponer' ? 'active' : ''}`}
            onClick={() => setPaintMode('superponer')}
            title="Al hacer clic en una cara dental, agrega un tratamiento adicional a los ya registrados en esa cara"
          >
            <Icon name="plus" size="xs" />
            <span>Agregar otro</span>
          </button>
        </div>
      </div>

      {/* SELECT2 CON BUSCADOR INTEGRADO */}
      <div className="odo-select2-container" ref={select2Ref}>
        <button
          type="button"
          className={`odo-select2-trigger ${isSelect2Open ? 'active' : ''}`}
          style={{
            borderLeftColor: activeToolItem ? activeToolItem.color : 'var(--border-strong)',
          }}
          onClick={() => {
            setIsSelect2Open((prev) => !prev);
            if (!isSelect2Open) {
              setSelect2Search('');
            }
          }}
          aria-haspopup="listbox"
          aria-expanded={isSelect2Open}
        >
          <div className="odo-select2-trigger-left">
            <span
              className="odo-select2-dot"
              style={{ backgroundColor: activeToolItem ? activeToolItem.color : '#cbd5e1' }}
            />
            <div className="odo-select2-selected-text">
              <span className="odo-select2-name">
                {activeToolItem ? activeToolItem.label : 'Seleccionar tratamiento a aplicar...'}
              </span>
              <span className="odo-select2-desc">
                {activeToolItem
                  ? activeToolItem.description
                  : 'Elige un diagnóstico o procedimiento en la lista'}
              </span>
            </div>
          </div>
          <Icon
            name="chevron"
            size="sm"
            className={`odo-select2-chevron ${isSelect2Open ? 'rotated' : ''}`}
          />
        </button>

        {isSelect2Open && (
          <div className="odo-select2-popover" role="listbox">
            <div className="odo-select2-search-box">
              <Icon name="search" size="sm" className="odo-select2-search-icon" />
              <input
                ref={select2InputRef}
                type="text"
                className="odo-select2-search-input"
                placeholder="Buscar tratamiento (ej. caries, resina, endo)..."
                value={select2Search}
                onChange={(e) => setSelect2Search(e.target.value)}
              />
              {select2Search && (
                <button
                  type="button"
                  className="odo-select2-search-clear"
                  onClick={() => setSelect2Search('')}
                  title="Limpiar búsqueda"
                >
                  <Icon name="x" size="sm" />
                </button>
              )}
            </div>

            <div className="odo-select2-list">
              {TOOL_GROUPS.map((groupName) => {
                const items = filteredTools.filter((t) => t.group === groupName);
                if (items.length === 0) return null;

                return (
                  <div key={groupName} className="odo-select2-group">
                    <div className="odo-select2-group-header">
                      <span>{groupName}</span>
                      <span className="odo-select2-group-count">{items.length}</span>
                    </div>
                    {items.map((tool) => {
                      const isSelected = tool.id === activeTool;
                      return (
                        <div
                          key={tool.id}
                          role="option"
                          aria-selected={isSelected}
                          className={`odo-select2-item ${isSelected ? 'selected' : ''}`}
                          onClick={() => {
                            setActiveTool(tool.id);
                            setIsSelect2Open(false);
                            setSelect2Search('');
                          }}
                        >
                          <span
                            className="odo-select2-dot"
                            style={{ backgroundColor: tool.color }}
                          />
                          <div className="odo-select2-item-body">
                            <span className="odo-select2-item-title">{tool.label}</span>
                            <span className="odo-select2-item-sub">{tool.description}</span>
                          </div>
                          {isSelected && (
                            <Icon name="check" size="sm" className="odo-select2-item-check" />
                          )}
                        </div>
                      );
                    })}
                  </div>
                );
              })}

              {filteredTools.length === 0 && (
                <div className="odo-select2-empty">
                  <Icon
                    name="search"
                    size="sm"
                    style={{ opacity: 0.5, marginBottom: '6px' }}
                  />
                  <span>No se encontraron tratamientos con "{select2Search}"</span>
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      {!activeTool || !activeToolItem ? (
        <div className="odo-painter-action-row" style={{ flexDirection: 'column', gap: '6px' }}>
          <span className="odo-painter-hint" style={{ textAlign: 'center' }}>
            Selecciona un tratamiento en el desplegable. Clic izquierdo en una cara para aplicar, clic derecho para limpiarla individualmente.
          </span>
        </div>
      ) : activeTool === 'endo' ||
        activeTool === 'corona' ||
        activeTool === 'implante' ||
        activeTool === 'ausente' ? (
        <button
          type="button"
          className="btn btn-primary btn-sm"
          style={{
            width: '100%',
            justifyContent: 'center',
            backgroundColor: activeToolItem.color,
            borderColor: activeToolItem.color,
          }}
          onClick={() => applyClinicalCondition(selectedToothInfo.num, undefined, activeTool)}
        >
          <Icon name="check" size="sm" />
          <span>
            {selectedToothInfo.whole === activeTool ? 'Quitar ' : 'Aplicar '}
            {activeToolItem.label} a Pieza #{selectedToothInfo.num}
          </span>
        </button>
      ) : (
        <div className="odo-painter-action-row" style={{ width: '100%' }}>
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            style={{ width: '100%', justifyContent: 'center', fontSize: '11.5px', fontWeight: 600 }}
            onClick={() => applyClinicalCondition(selectedToothInfo.num, 'todas', activeTool)}
            title={`Pintar todas las caras con ${activeToolItem.label}`}
          >
            <Icon name="palette" size="xs" />
            <span>Pintar Toda ({activeToolItem.label})</span>
          </button>
        </div>
      )}
    </div>
  );
};

