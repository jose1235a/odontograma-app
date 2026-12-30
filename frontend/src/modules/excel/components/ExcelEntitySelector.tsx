import React from 'react';
import { Icon } from '../../../shared/components/Icon';
import { EntityType } from '../types/excel.types';

interface ExcelEntitySelectorProps {
  selectedEntity: EntityType;
  onSelectEntity: (entity: EntityType) => void;
}

export const ExcelEntitySelector: React.FC<ExcelEntitySelectorProps> = ({
  selectedEntity,
  onSelectEntity,
}) => {
  return (
    <div className="card card-pad">
      <div className="entity-selector-head">
        <span className="entity-selector-label">Seleccionar Tabla o Entidad de Destino en BD:</span>
        <span className="entity-selector-sub">
          La estructura y el mapeo de columnas se adaptan automáticamente a la entidad escogida
        </span>
      </div>
      <div className="entity-pills-grid">
        <button
          type="button"
          className={`entity-pill ${selectedEntity === 'pacientes' ? 'active' : ''}`}
          onClick={() => onSelectEntity('pacientes')}
        >
          <Icon name="users" size="sm" />
          <span>Pacientes &amp; Historias Clínicas</span>
        </button>
        <button
          type="button"
          className={`entity-pill ${selectedEntity === 'tratamientos' ? 'active' : ''}`}
          onClick={() => onSelectEntity('tratamientos')}
        >
          <Icon name="tooth" size="sm" />
          <span>Tarifario &amp; Procedimientos</span>
        </button>
        <button
          type="button"
          className={`entity-pill ${selectedEntity === 'insumos' ? 'active' : ''}`}
          onClick={() => onSelectEntity('insumos')}
        >
          <Icon name="layers" size="sm" />
          <span>Inventario &amp; Insumos Dentales</span>
        </button>
        <button
          type="button"
          className={`entity-pill ${selectedEntity === 'pagos' ? 'active' : ''}`}
          onClick={() => onSelectEntity('pagos')}
        >
          <Icon name="card" size="sm" />
          <span>Cuentas &amp; Saldos Iniciales</span>
        </button>
      </div>
    </div>
  );
};

