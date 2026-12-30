import React from 'react';
import { Icon } from '../../../shared/components/Icon';
import { ClinicalTool, CLINICAL_TOOLS } from '../types/odontograma.types';

interface ModalOdontogramaLegendProps {
  isOpen: boolean;
  onClose: () => void;
  activeTool: ClinicalTool | null;
  onSelectTool: (tool: ClinicalTool) => void;
}

export const ModalOdontogramaLegend: React.FC<ModalOdontogramaLegendProps> = ({
  isOpen,
  onClose,
  activeTool,
  onSelectTool,
}) => {
  if (!isOpen) return null;

  return (
    <div
      className="modal-overlay"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="modal odo-legend-modal wide" role="dialog" aria-modal="true">
        <div className="modal-head">
          <h3>
            <Icon name="tag" size="md" style={{ color: 'var(--primary)' }} />
            <span>Leyenda de Tratamientos &amp; Códigos de Color</span>
          </h3>
          <button
            type="button"
            className="icon-btn"
            onClick={onClose}
            aria-label="Cerrar modal"
          >
            <Icon name="x" size="sm" />
          </button>
        </div>

        <div className="modal-body odo-legend-modal-body">
          <div className="odo-legend-modal-intro">
            <p>
              Convención cromática oficial y simbología clínica conforme al estándar de la Federación Dental Internacional (FDI).
              Haz clic en cualquier tratamiento para activarlo directamente en la paleta de trabajo.
            </p>
          </div>

          {[
            'Patologías & Diagnóstico',
            'Restauraciones & Prevención',
            'Procedimientos de Pieza Completa',
            'Acciones Clínicas',
          ].map((groupName) => {
            const toolsInGroup = CLINICAL_TOOLS.filter((t) => t.group === groupName);
            if (toolsInGroup.length === 0) return null;
            return (
              <div key={groupName} className="odo-legend-group-section">
                <h4 className="odo-legend-group-title">{groupName}</h4>
                <div className="odo-legend-grid-modal">
                  {toolsInGroup.map((tool) => {
                    const isSelected = activeTool === tool.id;
                    return (
                      <div
                        key={tool.id}
                        className={`odo-legend-card-item ${isSelected ? 'active' : ''}`}
                        style={{ borderLeftColor: tool.color }}
                        onClick={() => {
                          onSelectTool(tool.id);
                          onClose();
                        }}
                        title="Clic para seleccionar y comenzar a pintar"
                      >
                        <div className="odo-legend-card-header">
                          <span
                            className="odo-legend-color-dot"
                            style={{
                              backgroundColor: tool.color,
                              boxShadow: `0 0 8px ${tool.color}55`,
                            }}
                          />
                          <span className="odo-legend-card-name">{tool.label}</span>
                          {isSelected && (
                            <span className="badge info odo-legend-active-badge">Activo</span>
                          )}
                        </div>
                        <p className="odo-legend-card-desc">{tool.description}</p>
                        <div className="odo-legend-card-footer">
                          <span className="odo-legend-scope-tag">
                            {tool.category === 'cara'
                              ? 'Aplica en Caras Dentales'
                              : tool.category === 'pieza'
                              ? 'Aplica en Pieza Completa'
                              : 'Acción de Limpieza'}
                          </span>
                          <span className="odo-legend-select-action">
                            {isSelected ? 'Seleccionado' : 'Seleccionar →'}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>

        <div className="modal-foot">
          <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>
            {CLINICAL_TOOLS.filter((t) => t.id !== 'borrar').length} Tratamientos Registrados • Norma FDI
          </span>
          <button
            type="button"
            className="btn btn-primary"
            onClick={onClose}
          >
            Entendido / Cerrar
          </button>
        </div>
      </div>
    </div>
  );
};

