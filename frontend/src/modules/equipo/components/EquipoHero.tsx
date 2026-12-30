import React from 'react';
import { Icon } from '../../../shared/components/Icon';
import { Doctor } from '../../../shared/types/dental.types';
import { useTenant } from '../../../shared/context/TenantContext';

interface EquipoHeroProps {
  doctors: Doctor[];
  onOpenNewDoctor?: () => void;
  onShowToast?: (msg: string) => void;
}

export const EquipoHero: React.FC<EquipoHeroProps> = ({
  doctors,
  onOpenNewDoctor,
  onShowToast,
}) => {
  const { activeTenant } = useTenant();
  const _totalCitasHoy = doctors.reduce((acc, d) => acc + d.citas, 0);

  return (
    <div className="corp-hero">
      <div className="corp-hero-main">
        <div className="corp-hero-tag">
          <span className="dot-ok" />
          <span>{activeTenant.nombre}</span>
        </div>
        <h1 className="corp-hero-title">
          Cuerpo Médico y Especialistas — <span>Dental FJL</span>
        </h1>
        <p className="corp-hero-desc">
          Directorio de odontólogos especialistas, acreditación de colegiatura (COP/RNE), programación de consultorios y monitoreo de jornada clínica en tiempo real.
        </p>
      </div>

      <div className="corp-hero-actions">
        {onOpenNewDoctor ? (
          <button className="btn btn-primary" onClick={onOpenNewDoctor} title="Registrar un nuevo odontólogo especialista">
            <Icon name="plus" size="sm" />
            <span>Agregar Profesional</span>
          </button>
        ) : (
          <button
            className="btn btn-primary"
            onClick={() => onShowToast?.('Formulario de registro de especialista habilitado')}
            title="Registrar un nuevo odontólogo especialista"
          >
            <Icon name="plus" size="sm" />
            <span>Agregar Profesional</span>
          </button>
        )}
      </div>
    </div>
  );
};

