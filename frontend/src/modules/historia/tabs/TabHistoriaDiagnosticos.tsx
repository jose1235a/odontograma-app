import React from 'react';
import { DiagnosticoDental } from '../types/historia.types';

export interface TabHistoriaDiagnosticosProps {
  diagnosticos: DiagnosticoDental[];
}

export const TabHistoriaDiagnosticos: React.FC<TabHistoriaDiagnosticosProps> = ({ diagnosticos }) => {
  return (
    <div className="hc-tab-content">
      <div className="table-wrap">
        <table className="data">
          <thead>
            <tr>
              <th>Código CIE-10</th>
              <th>Descripción Diagnóstica</th>
              <th>Pieza Dental / Arcada</th>
              <th>Fecha de Detección</th>
              <th>Estado Clínico</th>
            </tr>
          </thead>
          <tbody>
            {diagnosticos.length > 0 ? (
              diagnosticos.map((dx) => (
                <tr key={dx.id}>
                  <td>
                    <span className="badge info" style={{ fontFamily: 'var(--font-mono)', fontWeight: 700 }}>
                      {dx.codigoCie}
                    </span>
                  </td>
                  <td><b>{dx.descripcion}</b></td>
                  <td>{dx.pieza}</td>
                  <td>{dx.fecha}</td>
                  <td>
                    <span className={`badge ${dx.estado === 'Resuelto' ? 'ok' : dx.estado === 'En Tratamiento' ? 'warn' : 'info'}`}>
                      {dx.estado}
                    </span>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={5} style={{ textAlign: 'center', padding: '24px', color: 'var(--text-muted)' }}>
                  Sin diagnósticos registrados para este paciente.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

