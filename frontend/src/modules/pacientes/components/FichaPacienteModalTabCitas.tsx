import React from 'react';

export const FichaPacienteModalTabCitas: React.FC = () => {
  return (
    <div className="tabpane on">
      <div className="pf-section-intro">
        <div>
          <h4 style={{ margin: 0, fontSize: '14px', color: 'var(--text)' }}>
            Historial de Citas y Sesiones del Paciente
          </h4>
          <p style={{ margin: 0, fontSize: '12px', color: 'var(--text-muted)' }}>
            Registro cronológico de asistencias, box odontológico y profesional asignado.
          </p>
        </div>
      </div>

      <div className="table-wrap" style={{ marginTop: '12px' }}>
        <table className="data pf-table">
          <thead>
            <tr>
              <th>Fecha / Hora</th>
              <th>Motivo de Consulta</th>
              <th>Profesional Asignado</th>
              <th>Costo</th>
              <th>Estado</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>
                <b>24/10/2026</b> <span style={{ color: 'var(--text-muted)' }}>09:00 AM</span>
              </td>
              <td>
                <b>Control mensual de ortodoncia</b>
                <div style={{ fontSize: '11px', color: 'var(--text-muted)' }}>
                  Box 04 · Sillón Ortodoncia
                </div>
              </td>
              <td>Dra. Valeria Ríos</td>
              <td style={{ fontWeight: 600 }}>S/ 120.00</td>
              <td>
                <span className="badge ok">Confirmada</span>
              </td>
            </tr>
            <tr>
              <td>
                <b>18/09/2026</b> <span style={{ color: 'var(--text-muted)' }}>16:30 PM</span>
              </td>
              <td>
                <b>Ajuste de arco y cambio de elásticos</b>
                <div style={{ fontSize: '11px', color: 'var(--text-muted)' }}>
                  Box 04 · Sillón Ortodoncia
                </div>
              </td>
              <td>Dra. Valeria Ríos</td>
              <td style={{ fontWeight: 600 }}>S/ 120.00</td>
              <td>
                <span className="badge info">Atendida</span>
              </td>
            </tr>
            <tr>
              <td>
                <b>15/08/2026</b> <span style={{ color: 'var(--text-muted)' }}>11:00 AM</span>
              </td>
              <td>
                <b>Instalación de brackets metálicos</b>
                <div style={{ fontSize: '11px', color: 'var(--text-muted)' }}>
                  Box 04 · Sillón Ortodoncia
                </div>
              </td>
              <td>Dra. Valeria Ríos</td>
              <td style={{ fontWeight: 600 }}>S/ 1,800.00</td>
              <td>
                <span className="badge info">Atendida</span>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
};

