import React from 'react';
import { Icon } from '../../../shared/components/Icon';
import { ColumnMapping } from '../types/excel.types';

interface ExcelMappingPreviewProps {
  mappings: ColumnMapping[];
}

export const ExcelMappingPreview: React.FC<ExcelMappingPreviewProps> = ({ mappings }) => {
  return (
    <div className="card">
      <div className="card-head">
        <h3>
          <Icon name="list" size="sm" />
          <span>Mapeo de Columnas: Hoja Excel → Campos Relacionales en Base de Datos</span>
        </h3>
        <span className="sub">{mappings.length} columnas mapeadas</span>
      </div>

      <div className="table-wrap">
        <table className="data">
          <thead>
            <tr>
              <th>Columna en Archivo Excel</th>
              <th>Dato de Muestra</th>
              <th>Tipo SQL Detectado</th>
              <th>Campo Destino en BD</th>
              <th>Estado de Validación</th>
            </tr>
          </thead>
          <tbody>
            {mappings.map((m, idx) => (
              <tr key={idx}>
                <td>
                  <span className="col-excel-badge">{m.excelCol}</span>
                </td>
                <td>
                  <span className="col-sample-val">{m.sampleVal}</span>
                </td>
                <td>
                  <span className="col-sql-badge">{m.detectedType}</span>
                </td>
                <td>
                  <code className="col-db-field">{m.dbField}</code>
                </td>
                <td>
                  {m.status === 'mapped' ? (
                    <span className="badge ok">
                      <Icon name="check" size="sm" />
                      <span>Mapeado Requerido</span>
                    </span>
                  ) : (
                    <span className="badge">
                      <span>Opcional</span>
                    </span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

