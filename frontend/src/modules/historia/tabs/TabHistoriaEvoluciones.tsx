import React from 'react';
import { Icon } from '../../../shared/components/Icon';
import { EvolucionClinica } from '../types/historia.types';

export interface TabHistoriaEvolucionesProps {
  evoluciones: EvolucionClinica[];
  searchEvolucion: string;
  onSearchChange: (val: string) => void;
  onOpenNewEvoModal: () => void;
}

export const TabHistoriaEvoluciones: React.FC<TabHistoriaEvolucionesProps> = ({
  evoluciones,
  searchEvolucion,
  onSearchChange,
  onOpenNewEvoModal,
}) => {
  return (
    <div className="hc-tab-content">
      <div className="hc-tab-toolbar">
        <div className="search" style={{ flex: 1, minWidth: '240px' }}>
          <Icon name="search" size="sm" />
          <input
            className="input"
            placeholder="Buscar en evoluciones clínicas por motivo, síntoma o plan..."
            value={searchEvolucion}
            onChange={(e) => onSearchChange(e.target.value)}
          />
        </div>
        <button className="btn btn-primary btn-sm" onClick={onOpenNewEvoModal}>
          <Icon name="plus" size="sm" />
          <span>Registrar Nota SOAP</span>
        </button>
      </div>

      {evoluciones.length > 0 ? (
        <div className="hc-evoluciones-list">
          {evoluciones.map((evo) => (
            <div key={evo.id} className="hc-evo-card">
              <div className="hc-evo-head">
                <div className="hc-evo-head-left">
                  <div className="hc-evo-badge">
                    <Icon name="clock" size="sm" />
                    <span>{evo.fecha} · {evo.hora}</span>
                  </div>
                  <h3 className="hc-evo-title">{evo.motivo}</h3>
                </div>
                <div className="hc-evo-doctor-tag">
                  <Icon name="user" size="sm" />
                  <span>{evo.doctor} ({evo.cop})</span>
                </div>
              </div>

              <div className="hc-soap-grid">
                <div className="hc-soap-box s">
                  <div className="hc-soap-letter">S</div>
                  <div className="hc-soap-body">
                    <b>Subjetivo (Anamnesis / Refiere paciente):</b>
                    <p>{evo.subjetivo}</p>
                  </div>
                </div>

                <div className="hc-soap-box o">
                  <div className="hc-soap-letter">O</div>
                  <div className="hc-soap-body">
                    <b>Objetivo (Examen clínico estomatológico):</b>
                    <p>{evo.objetivo}</p>
                  </div>
                </div>

                <div className="hc-soap-box a">
                  <div className="hc-soap-letter">A</div>
                  <div className="hc-soap-body">
                    <b>Apreciación / Diagnóstico presuntivo o definitivo:</b>
                    <p>{evo.apreciacion}</p>
                  </div>
                </div>

                <div className="hc-soap-box p">
                  <div className="hc-soap-letter">P</div>
                  <div className="hc-soap-body">
                    <b>Plan / Tratamiento realizado & Próxima cita:</b>
                    <p>{evo.plan}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="pacientes-empty-state">
          <div className="pacientes-empty-icon">
            <Icon name="clipboard" size="lg" />
          </div>
          <h4 style={{ margin: 0, fontSize: '15px', color: 'var(--text)' }}>
            No hay notas de evolución registradas
          </h4>
          <p style={{ margin: 0, fontSize: '12.5px', color: 'var(--text-muted)' }}>
            No se han registrado sesiones clínicas SOAP para este paciente aún.
          </p>
          <button className="btn btn-primary btn-sm" onClick={onOpenNewEvoModal}>
            <Icon name="plus" size="sm" />
            <span>Registrar Primera Evolución</span>
          </button>
        </div>
      )}
    </div>
  );
};

