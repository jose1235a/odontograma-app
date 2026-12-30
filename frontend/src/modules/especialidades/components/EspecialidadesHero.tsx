import React from 'react';
import { Icon } from '../../../shared/components/Icon';
import { Tenant } from '../../../shared/types/dental.types';

interface EspecialidadesHeroProps {
  embedded?: boolean;
  activeTenant: Tenant;
  totalActivas: number;
  totalDoctores: number;
  onOpenCreate: () => void;
}

export const EspecialidadesHero: React.FC<EspecialidadesHeroProps> = ({
  embedded,
  activeTenant,
  totalActivas,
  totalDoctores,
  onOpenCreate,
}) => {
  if (embedded) {
    return (
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '16px',
          flexWrap: 'wrap',
          gap: '12px',
        }}
      >
        <div>
          <h2 style={{ fontSize: '18px', fontWeight: 700, margin: '0 0 4px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Icon name="tag" size="md" style={{ color: 'var(--primary)' }} />
            <span>Catálogo de Especialidades Odontológicas de la Sede</span>
          </h2>
          <p style={{ margin: 0, fontSize: '13px', color: 'var(--text-muted)' }}>
            Portafolio clínico activo para citas, aranceles base y asignación de consultorios en {activeTenant.nombre}.
          </p>
        </div>
        <button
          type="button"
          className="btn btn-primary"
          onClick={onOpenCreate}
        >
          <Icon name="plus" size="sm" />
          <span>+ Aperturar Especialidad</span>
        </button>
      </div>
    );
  }

  return (
    <div className="corp-hero">
      <div className="corp-hero-main">
        <div className="corp-hero-tag">
          <span className="dot-ok" />
          <span>{activeTenant.nombre}</span>
        </div>
        <h1 className="corp-hero-title">
          Especialidades Odontológicas — <span>Dental FJL</span>
        </h1>
        <p className="corp-hero-desc">
          Cada sede clínica ofrece un catálogo propio de especialidades según su infraestructura, especialistas colegiados y consultorios equipados.
        </p>
      </div>

      <div className="corp-hero-actions">
        <button
          type="button"
          className="btn btn-primary"
          onClick={onOpenCreate}
          title="Aperturar nueva especialidad clínica"
        >
          <Icon name="plus" size="sm" />
          <span>Nueva Especialidad</span>
        </button>
      </div>
    </div>
  );
};

