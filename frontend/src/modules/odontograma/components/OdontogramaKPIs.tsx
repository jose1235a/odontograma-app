import React from 'react';
import { Icon } from '../../../shared/components/Icon';
import { TreatmentItem } from '../types/odontograma.types';

interface OdontogramaKPIsProps {
  countCaries: number;
  teethWithCaries: number;
  countObtur: number;
  countEndo: number;
  countCorona: number;
  countImplante: number;
  countAusente: number;
  totalPresupuesto: number;
  treatmentPlan: TreatmentItem[];
  cpoD: number;
}

export const OdontogramaKPIs: React.FC<OdontogramaKPIsProps> = ({
  countCaries,
  teethWithCaries,
  countObtur,
  countEndo,
  countCorona,
  countImplante,
  countAusente,
  totalPresupuesto,
  treatmentPlan,
  cpoD,
}) => {
  return (
    <div className="odo-kpi-grid">
      <div className="odo-kpi-card danger">
        <div className="odo-kpi-icon">
          <span className="odo-swatch caries" />
        </div>
        <div className="odo-kpi-info">
          <span className="odo-kpi-val">{countCaries}</span>
          <span className="odo-kpi-lbl">Caries Activas ({teethWithCaries} pzs)</span>
        </div>
      </div>

      <div className="odo-kpi-card info">
        <div className="odo-kpi-icon">
          <span className="odo-swatch obtur" />
        </div>
        <div className="odo-kpi-info">
          <span className="odo-kpi-val">{countObtur}</span>
          <span className="odo-kpi-lbl">Obturadas / Curaciones</span>
        </div>
      </div>

      <div className="odo-kpi-card purple">
        <div className="odo-kpi-icon">
          <span className="odo-swatch" style={{ background: 'var(--purple, #a855f7)' }} />
        </div>
        <div className="odo-kpi-info">
          <span className="odo-kpi-val">{countEndo + countCorona}</span>
          <span className="odo-kpi-lbl">
            Endodoncias ({countEndo}) / Coronas ({countCorona})
          </span>
        </div>
      </div>

      <div className="odo-kpi-card teal">
        <div className="odo-kpi-icon">
          <span className="odo-swatch" style={{ background: 'var(--teal, #06b6d4)' }} />
        </div>
        <div className="odo-kpi-info">
          <span className="odo-kpi-val">{countImplante + countAusente}</span>
          <span className="odo-kpi-lbl">
            Implantes ({countImplante}) / Ausentes ({countAusente})
          </span>
        </div>
      </div>

      <div className="odo-kpi-card highlight">
        <div className="odo-kpi-icon">
          <Icon name="dollar" size="sm" />
        </div>
        <div className="odo-kpi-info">
          <span className="odo-kpi-val">S/ {totalPresupuesto.toFixed(2)}</span>
          <span className="odo-kpi-lbl">Plan Estimado ({treatmentPlan.length} proc.)</span>
        </div>
      </div>

      <div className="odo-kpi-card cpod">
        <div className="odo-kpi-icon">
          <Icon name="activity" size="sm" />
        </div>
        <div className="odo-kpi-info">
          <span className="odo-kpi-val">{cpoD}</span>
          <span className="odo-kpi-lbl">
            Índice CPO-D ({cpoD <= 2 ? 'Riesgo Bajo' : cpoD <= 4.5 ? 'Moderado' : 'Alto'})
          </span>
        </div>
      </div>
    </div>
  );
};

