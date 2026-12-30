import React from 'react';

export const FichaPacienteModalTabTratamientos: React.FC = () => {
  return (
    <div className="tabpane on">
      <div className="pf-section-intro">
        <div>
          <h4 style={{ margin: 0, fontSize: '14px', color: 'var(--text)' }}>
            Plan de Tratamiento y Presupuesto Valorizado
          </h4>
          <p style={{ margin: 0, fontSize: '12px', color: 'var(--text-muted)' }}>
            Detalle de procedimientos estomatológicos realizados y sesiones pendientes.
          </p>
        </div>
      </div>

      <div className="table-wrap" style={{ marginTop: '12px' }}>
        <table className="data pf-table">
          <thead>
            <tr>
              <th>Código</th>
              <th>Tratamiento</th>
              <th>Categoría</th>
              <th>Piezas / Zona</th>
              <th>Precio Plan</th>
              <th>Estado</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>
                <span className="pf-code-pill">T-016</span>
              </td>
              <td>
                <b>Brackets metálicos Roth (Instalación)</b>
                <div style={{ fontSize: '11px', color: 'var(--text-muted)' }}>
                  Arcada superior e inferior
                </div>
              </td>
              <td>Ortodoncia</td>
              <td>18-48</td>
              <td style={{ fontWeight: 700 }}>S/ 1,800.00</td>
              <td>
                <span className="badge ok">Completado</span>
              </td>
            </tr>
            <tr>
              <td>
                <span className="pf-code-pill">T-017</span>
              </td>
              <td>
                <b>Control mensual de ortodoncia</b>
                <div style={{ fontSize: '11px', color: 'var(--text-muted)' }}>Sesión 2/18</div>
              </td>
              <td>Ortodoncia</td>
              <td>General</td>
              <td style={{ fontWeight: 700 }}>S/ 120.00</td>
              <td>
                <span className="badge info">En Curso</span>
              </td>
            </tr>
            <tr>
              <td>
                <span className="pf-code-pill">T-002</span>
              </td>
              <td>
                <b>Profilaxis y destartraje ultrasónico</b>
                <div style={{ fontSize: '11px', color: 'var(--text-muted)' }}>
                  Remoción de cálculo supragingival
                </div>
              </td>
              <td>Preventiva</td>
              <td>Completo</td>
              <td style={{ fontWeight: 700 }}>S/ 120.00</td>
              <td>
                <span className="badge ok">Completado</span>
              </td>
            </tr>
            <tr>
              <td>
                <span className="pf-code-pill">T-005</span>
              </td>
              <td>
                <b>Obturación con resina compuesta (A2)</b>
                <div style={{ fontSize: '11px', color: 'var(--text-muted)' }}>
                  Pieza 26 (Caries oclusomesial)
                </div>
              </td>
              <td>Restauradora</td>
              <td>Pieza 26</td>
              <td style={{ fontWeight: 700 }}>S/ 150.00</td>
              <td>
                <span className="badge">Pendiente</span>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
};

