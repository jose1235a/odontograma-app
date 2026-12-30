import React from 'react';
import { Icon } from '../../../shared/components/Icon';
import { TerminoSeccion } from '../types/terminos.types';

interface TerminosSidebarProps {
  secciones: TerminoSeccion[];
  seccionActiva: number;
  onSelectSeccion: (id: number) => void;
}

export const TerminosSidebar: React.FC<TerminosSidebarProps> = ({
  secciones,
  seccionActiva,
  onSelectSeccion,
}) => {
  return (
    <div className="terminos-sidebar-col">
      {/* Card Información de Versión */}
      <div className="card terminos-info-card">
        <div className="terminos-card-label">INFORMACIÓN DE VERSIÓN</div>
        <div className="terminos-version-val">Versión Legal: 2.4</div>
        <div className="terminos-version-sub">Actualizado: 18 de Julio 2026</div>
        <div className="terminos-version-badge-wrap">
          <span className="badge ok">Estado: Vigente y Vinculante</span>
        </div>
      </div>

      {/* Índice de Secciones Interactivo */}
      <div className="terminos-index-wrap">
        <div className="terminos-card-label" style={{ padding: '0 4px 6px 4px' }}>
          ÍNDICE DE SECCIONES
        </div>
        <div className="terminos-index-list">
          {secciones.map((sec) => (
            <button
              key={sec.id}
              type="button"
              className={`terminos-nav-btn ${seccionActiva === sec.id ? 'active' : ''}`}
              onClick={() => onSelectSeccion(sec.id)}
            >
              <span className="terminos-nav-title">{sec.titulo}</span>
              <Icon name="chevron-r" size="sm" />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

