import React from 'react';
import { Icon } from '../../../shared/components/Icon';
import { ConfigFormData } from '../types/configuracion.types';

interface TabConfigHorariosProps {
  formData: ConfigFormData;
  onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => void;
}

export const TabConfigHorarios: React.FC<TabConfigHorariosProps> = ({
  formData,
  onChange,
}) => {
  return (
    <div className="grid g2">
      <div className="config-section-card">
        <div className="config-section-title">
          <Icon name="clock" style={{ color: 'var(--primary-2)' }} />
          <span>Turnos de Atención de la Sede</span>
        </div>
        <p className="config-section-sub">
          Define los horarios en que los odontólogos podrán recibir reservas en la agenda.
        </p>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '12px 16px',
              borderRadius: '10px',
              background: 'var(--surface-2)',
              border: '1px solid var(--border)',
            }}
          >
            <div>
              <b>Lunes a Viernes</b>
              <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>Jornada continuada</div>
            </div>
            <span className="badge info">08:00 - 20:00</span>
          </div>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '12px 16px',
              borderRadius: '10px',
              background: 'var(--surface-2)',
              border: '1px solid var(--border)',
            }}
          >
            <div>
              <b>Sábados</b>
              <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>Turno matutino especial</div>
            </div>
            <span className="badge info">09:00 - 15:00</span>
          </div>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '12px 16px',
              borderRadius: '10px',
              background: 'var(--surface-2)',
              border: '1px solid var(--border)',
            }}
          >
            <div>
              <b>Domingos y Feriados</b>
              <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>Atención exclusiva de urgencias</div>
            </div>
            <span className="badge muted">Guardia Pasiva</span>
          </div>

          <div className="field full" style={{ marginTop: '10px' }}>
            <label>Duración Estándar de Cita Clínica</label>
            <select
              className="select"
              name="duracionCita"
              value={formData.duracionCita}
              onChange={onChange}
            >
              <option value="30">30 Minutos (Control / Revisión rápida)</option>
              <option value="45">45 Minutos (Tratamiento estándar)</option>
              <option value="60">60 Minutos (Cirugía / Endodoncia)</option>
            </select>
          </div>
        </div>
      </div>

      <div className="config-section-card">
        <div className="config-section-title">
          <Icon name="layers" style={{ color: 'var(--primary-2)' }} />
          <span>Consultorios Clínicos Habilitados (Sillones)</span>
        </div>
        <p className="config-section-sub">
          Sillones dentales asignados a la sede para la asignación de doctores y pacientes simultáneos.
        </p>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '14px',
              borderRadius: '12px',
              background: 'var(--surface-2)',
              border: '1px solid var(--border)',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <div
                style={{
                  width: '36px',
                  height: '36px',
                  borderRadius: '8px',
                  background: 'var(--primary-soft)',
                  color: 'var(--primary-2)',
                  display: 'grid',
                  placeItems: 'center',
                  fontWeight: 700,
                }}
              >
                C1
              </div>
              <div>
                <b style={{ fontSize: '14px' }}>Consultorio 1 · Operatoria & Estética</b>
                <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>Sillón KaVo Primus · Dr. Mendoza</div>
              </div>
            </div>
            <span className="badge ok">Activo</span>
          </div>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '14px',
              borderRadius: '12px',
              background: 'var(--surface-2)',
              border: '1px solid var(--border)',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <div
                style={{
                  width: '36px',
                  height: '36px',
                  borderRadius: '8px',
                  background: 'var(--primary-soft)',
                  color: 'var(--primary-2)',
                  display: 'grid',
                  placeItems: 'center',
                  fontWeight: 700,
                }}
              >
                C2
              </div>
              <div>
                <b style={{ fontSize: '14px' }}>Consultorio 2 · Endodoncia & Microscopía</b>
                <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>Sillón Gnatus S300 · Dra. Castro</div>
              </div>
            </div>
            <span className="badge ok">Activo</span>
          </div>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '14px',
              borderRadius: '12px',
              background: 'var(--surface-2)',
              border: '1px solid var(--border)',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <div
                style={{
                  width: '36px',
                  height: '36px',
                  borderRadius: '8px',
                  background: 'var(--primary-soft)',
                  color: 'var(--primary-2)',
                  display: 'grid',
                  placeItems: 'center',
                  fontWeight: 700,
                }}
              >
                C3
              </div>
              <div>
                <b style={{ fontSize: '14px' }}>Consultorio 3 · Ortodoncia & Diagnóstico</b>
                <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>Sillón A-dec 500 · Dr. Ríos</div>
              </div>
            </div>
            <span className="badge ok">Activo</span>
          </div>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '14px',
              borderRadius: '12px',
              background: 'var(--surface-2)',
              border: '1px solid var(--border)',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <div
                style={{
                  width: '36px',
                  height: '36px',
                  borderRadius: '8px',
                  background: 'var(--primary-soft)',
                  color: 'var(--primary-2)',
                  display: 'grid',
                  placeItems: 'center',
                  fontWeight: 700,
                }}
              >
                C4
              </div>
              <div>
                <b style={{ fontSize: '14px' }}>Consultorio 4 · Cirugía & Rayos X Digital</b>
                <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>Sillón Belmont · Quirófano menor</div>
              </div>
            </div>
            <span className="badge ok">Activo</span>
          </div>
        </div>
      </div>
    </div>
  );
};

