import React from 'react';
import { Icon } from '../../../shared/components/Icon';
import { Especialidad, Doctor, Tenant } from '../../../shared/types/dental.types';

interface ModalEspecialistasAsignadosProps {
  especialidad: Especialidad | null;
  onClose: () => void;
  doctors?: Doctor[];
  activeTenant: Tenant;
  onNavigateEquipo?: (docOrEspName: string) => void;
}

export const ModalEspecialistasAsignados: React.FC<ModalEspecialistasAsignadosProps> = ({
  especialidad,
  onClose,
  doctors,
  activeTenant,
  onNavigateEquipo,
}) => {
  if (!especialidad) return null;

  const targetEsp = especialidad.nombre.toLowerCase();
  const espSigla = especialidad.sigla.toLowerCase();

  // Filtrar doctores que corresponden a esta rama
  const assignedDocs = (doctors || []).filter((d) => {
    const dEsp = (d.esp || '').toLowerCase();
    return (
      dEsp.includes(targetEsp) ||
      targetEsp.includes(dEsp) ||
      (espSigla && dEsp.includes(espSigla)) ||
      (d.tenantId === especialidad.tenantId &&
        dEsp.split(' ')[0] === targetEsp.split(' ')[0])
    );
  });

  return (
    <div className="modal-overlay">
      <div className="modal" style={{ maxWidth: '640px' }}>
        <div className="modal-head">
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div
              style={{
                width: '38px',
                height: '38px',
                borderRadius: '10px',
                background: 'var(--primary-soft)',
                color: 'var(--primary)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <Icon name="users" size="md" />
            </div>
            <div>
              <h3 style={{ margin: 0, fontSize: '16px', fontWeight: 700 }}>
                Especialistas en {especialidad.nombre}
              </h3>
              <p style={{ margin: 0, fontSize: '12px', color: 'var(--text-muted)' }}>
                {especialidad.sedeNombre || activeTenant.nombre} · Especialistas Colegiados
              </p>
            </div>
          </div>
          <button
            className="act"
            onClick={onClose}
            aria-label="Cerrar modal"
          >
            <Icon name="x" size="sm" />
          </button>
        </div>

        <div className="modal-body" style={{ maxHeight: '68vh', overflowY: 'auto', padding: '16px' }}>
          {assignedDocs.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '36px 16px' }}>
              <div style={{ color: 'var(--text-muted)', marginBottom: '8px' }}>
                <Icon name="users" size="lg" />
              </div>
              <h4 style={{ margin: '0 0 4px', fontSize: '15px', color: 'var(--text)' }}>
                No hay especialistas registrados en esta especialidad
              </h4>
              <p style={{ margin: '0 0 16px', fontSize: '12.5px', color: 'var(--text-muted)' }}>
                Puedes asignar u homologar odontólogos a esta especialidad desde el módulo de Equipo y Personal.
              </p>
              {onNavigateEquipo && (
                <button
                  type="button"
                  className="btn btn-primary btn-sm"
                  onClick={() => {
                    const name = especialidad.nombre;
                    onClose();
                    onNavigateEquipo(name);
                  }}
                >
                  <Icon name="plus" size="sm" />
                  <span>Ir a Equipo y Personal</span>
                </button>
              )}
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <div
                style={{
                  fontSize: '12px',
                  color: 'var(--text-muted)',
                  marginBottom: '4px',
                  display: 'flex',
                  justifyContent: 'space-between',
                }}
              >
                <span>{assignedDocs.length} especialista(s) activo(s) para citas</span>
                <span>Arancel base: S/ {especialidad.arancelBase.toFixed(2)}</span>
              </div>

              {assignedDocs.map((doc) => (
                <div
                  key={doc.id}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '12px 14px',
                    background: 'var(--surface-2)',
                    borderRadius: '10px',
                    border: '1px solid var(--border)',
                    gap: '12px',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px', minWidth: 0 }}>
                    <div
                      style={{
                        width: '42px',
                        height: '42px',
                        borderRadius: '10px',
                        background: 'linear-gradient(135deg, var(--primary), var(--primary-2))',
                        color: '#ffffff',
                        display: 'grid',
                        placeItems: 'center',
                        fontWeight: 700,
                        fontSize: '13px',
                        flexShrink: 0,
                        boxShadow: '0 2px 6px rgba(0,0,0,0.1)',
                      }}
                    >
                      {doc.nombre
                        .split(' ')
                        .map((n) => n[0])
                        .slice(0, 2)
                        .join('')}
                    </div>
                    <div style={{ minWidth: 0 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '6px', flexWrap: 'wrap' }}>
                        <b style={{ fontSize: '13.5px', color: 'var(--text)' }}>{doc.nombre}</b>
                        <span className="badge" style={{ fontSize: '10.5px', padding: '1px 5px' }}>
                          {doc.cop}
                        </span>
                      </div>
                      <div style={{ fontSize: '12px', color: 'var(--text-muted)', marginTop: '2px' }}>
                        {doc.box?.replace(/box/i, 'Consultorio') || 'Consultorio 01'} · Turno: {doc.turno || '08:00 - 14:00'}
                      </div>
                      <div style={{ fontSize: '11.5px', color: 'var(--text-soft)', marginTop: '2px' }}>
                        Tel: {doc.tel || '987 654 321'} · {doc.mail}
                      </div>
                    </div>
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '6px', flexShrink: 0 }}>
                    <span
                      className={`badge ${
                        doc.estado === 'Disponible' || !doc.estado
                          ? 'ok'
                          : doc.estado === 'En Consulta'
                            ? 'info'
                            : 'warn'
                      }`}
                      style={{ fontSize: '10.5px' }}
                    >
                      {doc.estado || 'Disponible'}
                    </span>
                    {onNavigateEquipo && (
                      <button
                        type="button"
                        className="btn btn-secondary btn-sm"
                        style={{ padding: '3px 8px', fontSize: '11px', display: 'inline-flex', alignItems: 'center', gap: '4px' }}
                        onClick={() => {
                          const docName = doc.nombre;
                          onClose();
                          onNavigateEquipo(docName);
                        }}
                        title="Ver ficha completa en Equipo"
                      >
                        <Icon name="user" size="sm" />
                        <span>Ficha</span>
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="modal-foot" style={{ justifyContent: 'space-between' }}>
          <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>
            Consultorio sugerido: <b>{especialidad.consultorioSugerido ? especialidad.consultorioSugerido.split('(')[0].trim() : 'General'}</b>
          </span>
          <button
            type="button"
            className="btn btn-secondary"
            onClick={onClose}
          >
            Cerrar
          </button>
        </div>
      </div>
    </div>
  );
};

