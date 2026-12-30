import React from 'react';
import { Icon } from '../../../shared/components/Icon';
import { PatientPaymentProfile } from '../types/caja.types';
import '../CajaCuentaEstado.css';

interface CajaAccountStatusCardProps {
  currentPatient: PatientPaymentProfile;
  presupuestoTotal: number;
  abonoAcumulado: number;
  deudaPendiente: number;
  porcentajeCubierto: number;
}

export const CajaAccountStatusCard: React.FC<CajaAccountStatusCardProps> = ({
  currentPatient,
  presupuestoTotal,
  abonoAcumulado,
  deudaPendiente,
  porcentajeCubierto,
}) => {
  return (
    <div className="card caja-account-card">
      <div className="caja-account-header">
        <div>
          <span className="caja-account-badge">Presupuesto y Finanzas</span>
          <h3 className="caja-account-title">
            Estado de Cuenta — <span>{currentPatient.nom}</span>
          </h3>
        </div>
        <div className="caja-account-doc-chip">
          <Icon name="user" size="sm" />
          <span>DNI {currentPatient.doc}</span>
        </div>
      </div>

      <div className="caja-account-stats-grid">
        <div className="caja-stat-item">
          <span className="caja-stat-label">Presupuesto Total:</span>
          <span className="caja-stat-value">S/. {presupuestoTotal.toFixed(2)}</span>
        </div>

        <div className="caja-stat-item">
          <span className="caja-stat-label">Abono Acumulado:</span>
          <span className="caja-stat-value text-ok">S/. {abonoAcumulado.toFixed(2)}</span>
        </div>

        <div className="caja-stat-item highlight-deuda">
          <span className="caja-stat-label">Deuda Pendiente:</span>
          <span className="caja-stat-value text-warn">S/. {deudaPendiente.toFixed(2)}</span>
        </div>
      </div>

      {/* Barra de Progreso Presupuestal */}
      <div className="caja-progress-container">
        <div className="caja-progress-bar-track">
          <div
            className="caja-progress-bar-fill"
            style={{ width: `${porcentajeCubierto}%` }}
          />
        </div>
        <div className="caja-progress-meta">
          <span className="caja-progress-percentage">{porcentajeCubierto}% cubierto del presupuesto</span>
          <span className="caja-progress-remaining">
            {deudaPendiente === 0
              ? 'Cuenta completamente saldada'
              : `Resta S/. ${deudaPendiente.toFixed(2)} por cancelar`}
          </span>
        </div>
      </div>
    </div>
  );
};

