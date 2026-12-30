import React from 'react';
import { Icon } from '../../../shared/components/Icon';
import { Doctor } from '../../../shared/types/dental.types';

interface EquipoKpisProps {
  doctors: Doctor[];
  specialtiesCount: number;
}

export const EquipoKpis: React.FC<EquipoKpisProps> = ({
  doctors,
  specialtiesCount,
}) => {
  const totalCitas = doctors.reduce((acc, d) => acc + d.citas, 0);

  return (
    <div className="corp-kpis-grid">
      <div className="corp-kpi-card">
        <div className="corp-kpi-top">
          <div className="corp-kpi-ic primary">
            <Icon name="user" size="lg" />
          </div>
          <span className="badge ok">100% Habilitados</span>
        </div>
        <div>
          <div className="corp-kpi-lbl">Staff Clínico Activo</div>
          <div className="corp-kpi-val">{doctors.length}</div>
        </div>
        <div className="corp-kpi-footer">
          <span className="corp-kpi-trend up">
            <Icon name="check" size="sm" /> Colegio Odontológico
          </span>
          <span style={{ color: 'var(--text-muted)' }}>Al día en aportes</span>
        </div>
      </div>

      <div className="corp-kpi-card">
        <div className="corp-kpi-top">
          <div className="corp-kpi-ic ok">
            <Icon name="calendar" size="lg" />
          </div>
          <span className="badge ok">Jornada Activa</span>
        </div>
        <div>
          <div className="corp-kpi-lbl">Citas Asignadas Hoy</div>
          <div className="corp-kpi-val">{totalCitas}</div>
        </div>
        <div className="corp-kpi-footer">
          <span className="corp-kpi-trend up">
            <Icon name="activity" size="sm" /> 8 consultorios
          </span>
          <span style={{ color: 'var(--text-muted)' }}>Distribución óptima</span>
        </div>
      </div>

      <div className="corp-kpi-card">
        <div className="corp-kpi-top">
          <div className="corp-kpi-ic purple">
            <Icon name="layers" size="lg" />
          </div>
          <span className="badge info">Multi-Especialidad</span>
        </div>
        <div>
          <div className="corp-kpi-lbl">Especialidades Odontológicas</div>
          <div className="corp-kpi-val">{Math.max(0, specialtiesCount)}</div>
        </div>
        <div className="corp-kpi-footer">
          <span className="corp-kpi-trend up">
            <Icon name="check" size="sm" /> Cobertura Integral
          </span>
          <span style={{ color: 'var(--text-muted)' }}>Staff multidisciplinario</span>
        </div>
      </div>
    </div>
  );
};

