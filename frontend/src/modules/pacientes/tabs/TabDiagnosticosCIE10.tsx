import React from 'react';
import { Icon } from '../../../shared/components/Icon';
import { DiagnosticoCIE10 } from '../../../shared/types/dental.types';

export interface TabDiagnosticosCIE10Props {
  diagnosticos: DiagnosticoCIE10[];
  onShowToast?: (msg: string, type?: 'ok' | 'warn' | 'err' | 'info') => void;
}

export const TabDiagnosticosCIE10: React.FC<TabDiagnosticosCIE10Props> = ({
  diagnosticos,
  onShowToast,
}) => {
  return (
    <div className="card pf-content-card">
      <div className="pf-section-intro">
        <div>
          <h4>Catálogo de Diagnósticos Clínicos (CIE-10 Oficial)</h4>
          <p>Codificación internacional de patologías bucomaxilofaciales vinculadas a consultas odontológicas.</p>
        </div>
        <button
          type="button"
          className="btn btn-secondary btn-sm"
          onClick={() => onShowToast?.('Abriendo selector de patologías CIE-10')}
        >
          <Icon name="plus" size="sm" />
          <span>Añadir Diagnóstico</span>
        </button>
      </div>

      <div className="table-wrap" style={{ marginTop: '14px' }}>
        <table className="data pf-table">
          <thead>
            <tr>
              <th>Código CIE-10</th>
              <th>Patología / Diagnóstico</th>
              <th>Pieza / Localización</th>
              <th>Fecha de Registro</th>
              <th>Evolución</th>
              <th style={{ textAlign: 'right' }}>Tratamiento Sugerido</th>
            </tr>
          </thead>
          <tbody>
            {diagnosticos.map((d) => (
              <tr key={d.id}>
                <td>
                  <span className="badge" style={{ background: 'rgba(239, 68, 68, 0.12)', color: '#dc2626', fontWeight: 800 }}>
                    {d.codigoCie}
                  </span>
                </td>
                <td>
                  <b style={{ color: 'var(--text)', fontSize: '13px' }}>{d.descripcion}</b>
                </td>
                <td>
                  <span className="pf-code-pill">{d.pieza || 'Arcada'}</span>
                </td>
                <td>{d.fecha}</td>
                <td>
                  <span className={`badge ${d.estado === 'Resuelto' ? 'ok' : d.estado === 'En Tratamiento' ? 'info' : 'warn'}`}>
                    {d.estado}
                  </span>
                </td>
                <td style={{ textAlign: 'right' }}>
                  <span style={{ fontSize: '12px', fontWeight: 600, color: 'var(--primary-2)' }}>
                    {d.codigoCie.startsWith('K07') ? 'Ortodoncia Fija' : d.codigoCie.startsWith('K02') ? 'Obturación Resina' : 'Implante Dental'}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

