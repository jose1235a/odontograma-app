import React from 'react';
import { Icon } from '../../../shared/components/Icon';
import { EvolucionClinica } from '../types/fichaPaciente.types';

export interface TabEvolucionesSOAPProps {
  currentEvoluciones: EvolucionClinica[];
  searchEvolucion: string;
  setSearchEvolucion: (val: string) => void;
  onOpenNewEvo: () => void;
}

export const TabEvolucionesSOAP: React.FC<TabEvolucionesSOAPProps> = ({
  currentEvoluciones,
  searchEvolucion,
  setSearchEvolucion,
  onOpenNewEvo,
}) => {
  return (
    <div className="card pf-content-card" style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '14px' }}>
        <div>
          <h3 style={{ margin: 0, fontSize: '16px', color: 'var(--text)', fontWeight: 800 }}>
            Evoluciones Clínicas &amp; Notas SOAP
          </h3>
          <p style={{ margin: '4px 0 0 0', fontSize: '12.5px', color: 'var(--text-muted)' }}>
            Registro correlativo de sesiones clínicas estomatológicas conforme a la norma técnica de salud MINSA.
          </p>
        </div>
        <button
          type="button"
          className="btn btn-primary btn-sm"
          onClick={onOpenNewEvo}
          style={{ display: 'flex', alignItems: 'center', gap: '6px' }}
        >
          <Icon name="plus" size="sm" />
          <span>Registrar Nota SOAP</span>
        </button>
      </div>

      <div style={{ display: 'flex', gap: '12px', alignItems: 'center', flexWrap: 'wrap' }}>
        <div className="search" style={{ flex: 1, minWidth: '260px' }}>
          <Icon name="search" size="sm" />
          <input
            className="input"
            placeholder="Buscar en evoluciones por motivo, doctor, síntoma o plan..."
            value={searchEvolucion}
            onChange={(e) => setSearchEvolucion(e.target.value)}
          />
        </div>
        {searchEvolucion && (
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={() => setSearchEvolucion('')}
          >
            Limpiar filtro
          </button>
        )}
      </div>

      {currentEvoluciones.length > 0 ? (
        <div className="hc-evoluciones-list">
          {currentEvoluciones.map((evo) => (
            <div key={evo.id} className="hc-evo-card">
              <div className="hc-evo-head">
                <div className="hc-evo-head-left">
                  <div className="hc-evo-badge">
                    <Icon name="clock" size="sm" />
                    <span>{evo.fecha} · {evo.hora}</span>
                  </div>
                  <h4 className="hc-evo-title">{evo.motivo}</h4>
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
                    <b>Apreciación / Diagnóstico o Impresión clínica:</b>
                    <p>{evo.apreciacion}</p>
                  </div>
                </div>

                <div className="hc-soap-box p">
                  <div className="hc-soap-letter">P</div>
                  <div className="hc-soap-body">
                    <b>Plan / Tratamiento realizado &amp; Próximo control:</b>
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
            No se encontraron notas de evolución
          </h4>
          <p style={{ margin: 0, fontSize: '12.5px', color: 'var(--text-muted)' }}>
            {searchEvolucion ? 'No hay resultados que coincidan con la búsqueda.' : 'Aún no se han registrado sesiones clínicas para este paciente.'}
          </p>
          <button className="btn btn-primary btn-sm" onClick={onOpenNewEvo}>
            <Icon name="plus" size="sm" />
            <span>Registrar Primera Nota SOAP</span>
          </button>
        </div>
      )}
    </div>
  );
};

