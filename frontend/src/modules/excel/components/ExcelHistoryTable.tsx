import React from 'react';
import { Icon } from '../../../shared/components/Icon';
import { HistorialImportacionItem } from '../types/excel.types';

interface ExcelHistoryTableProps {
  historial: HistorialImportacionItem[];
}

export const ExcelHistoryTable: React.FC<ExcelHistoryTableProps> = ({ historial }) => {
  return (
    <div className="card">
      <div className="card-head">
        <h3>
          <Icon name="clock" size="sm" />
          <span>Historial de Archivos Porteados a Base de Datos</span>
        </h3>
        <span className="sub">{historial.length} operaciones registradas</span>
      </div>

      <div className="table-wrap">
        <table className="data">
          <thead>
            <tr>
              <th>ID Operación</th>
              <th>Fecha y Hora</th>
              <th>Nombre del Archivo</th>
              <th>Entidad Afectada</th>
              <th>Filas Procesadas</th>
              <th>Operador Responsable</th>
              <th>Resultado</th>
            </tr>
          </thead>
          <tbody>
            {historial.map((imp) => (
              <tr key={imp.id}>
                <td>
                  <b className="font-mono">{imp.id}</b>
                </td>
                <td>{imp.fecha}</td>
                <td>
                  <span style={{ fontWeight: 600 }}>{imp.archivo}</span>
                </td>
                <td>
                  <span className="badge">{imp.entidad}</span>
                </td>
                <td>
                  <b>{imp.filas} filas</b>
                </td>
                <td>{imp.usuario}</td>
                <td>
                  <span className="badge ok">{imp.estado}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

