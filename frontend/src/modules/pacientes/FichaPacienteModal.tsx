import React, { useState } from 'react';
import { Icon } from '../../shared/components/Icon';
import { Paciente } from '../../shared/types/dental.types';
import { FichaPacienteModalHero } from './components/FichaPacienteModalHero';
import { FichaPacienteModalTabCitas } from './components/FichaPacienteModalTabCitas';
import { FichaPacienteModalTabTratamientos } from './components/FichaPacienteModalTabTratamientos';
import { FichaPacienteModalTabPagos } from './components/FichaPacienteModalTabPagos';
import { FichaPacienteModalTabDatos } from './components/FichaPacienteModalTabDatos';
import './PacientesModule.css';

interface FichaPacienteModalProps {
  paciente: Paciente | null;
  isOpen: boolean;
  onClose: () => void;
  onOpenHistoria?: (pacienteId: number) => void;
  onOpenOdontograma?: (pacienteId: number) => void;
  onEditPaciente?: (paciente: Paciente) => void;
  onScheduleCita?: (pacienteNom: string) => void;
}

const AVATAR_COLORS = ['avatar-blue', 'avatar-emerald', 'avatar-purple', 'avatar-teal', 'avatar-amber'];
const getAvatarClass = (id: number) => AVATAR_COLORS[id % AVATAR_COLORS.length];

export const FichaPacienteModal: React.FC<FichaPacienteModalProps> = ({
  paciente,
  isOpen,
  onClose,
  onOpenHistoria,
  onOpenOdontograma,
  onEditPaciente,
  onScheduleCita,
}) => {
  const [activeTab, setActiveTab] = useState<'citas' | 'trat' | 'pagos' | 'datos'>('citas');

  if (!isOpen || !paciente) return null;

  const avatarColorClass = getAvatarClass(paciente.id);
  const initials = paciente.nom
    .split(' ')
    .map((n) => n[0])
    .slice(0, 2)
    .join('');

  const isMoroso = paciente.est === 'Moroso';
  const cleanPhone = paciente.tel.replace(/\D/g, '');
  const waUrl = `https://wa.me/51${cleanPhone}?text=Hola%20${encodeURIComponent(paciente.nom)},%20te%20saludamos%20de%20la%20cl%C3%ADnica%20Dental%20FC.`;

  const handlePrint = () => {
    window.print();
  };

  const handleGoToHistoria = () => {
    onClose();
    if (onOpenHistoria) {
      onOpenHistoria(paciente.id);
    } else if (onOpenOdontograma) {
      onOpenOdontograma(paciente.id);
    }
  };

  return (
    <div className="modal-overlay">
      <div className="modal wide pf-modal-shell" style={{ maxWidth: '980px' }}>
        {/* 1. Cabecera del Modal */}
        <div className="modal-head">
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div className="pf-modal-head-ic">
              <Icon name="user" size="lg" />
            </div>
            <div>
              <h3 style={{ margin: 0, fontSize: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span>Perfil y Cuenta del Paciente</span>
                <span className="pf-hc-badge">HC-{paciente.id.toString().padStart(5, '0')}</span>
              </h3>
              <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>
                Filiación, contactos, historial de citas, presupuestos y cobranzas
              </span>
            </div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <button
              className="btn btn-primary btn-sm"
              onClick={handleGoToHistoria}
              title="Abrir la Historia Clínica oficial (Odontograma 3D, notas SOAP y recetas)"
            >
              <Icon name="file" size="sm" />
              <span>Abrir Historia Clínica</span>
            </button>
            <button
              className="btn btn-secondary btn-sm"
              onClick={handlePrint}
              title="Exportar resumen de cuenta y citas del paciente a PDF"
            >
              <Icon name="download" size="sm" />
              <span>Exportar PDF</span>
            </button>
            <button className="icon-btn" onClick={onClose} aria-label="Cerrar perfil">
              <Icon name="x" />
            </button>
          </div>
        </div>

        <div className="modal-body" style={{ maxHeight: 'calc(90vh - 140px)', overflowY: 'auto', padding: '20px 24px' }}>
          {/* 2. Tarjeta Hero */}
          <FichaPacienteModalHero
            paciente={paciente}
            avatarColorClass={avatarColorClass}
            initials={initials}
            isMoroso={isMoroso}
            waUrl={waUrl}
          />

          {/* 3. Banner Informativo */}
          <div className="pf-clinical-banner">
            <div className="pf-clinical-banner-text">
              <Icon name="tooth" size="sm" style={{ color: 'var(--primary)' }} />
              <span>
                El <b>Odontograma Dental (FDI)</b>, evoluciones <b>SOAP</b>, <b>recetario médico</b> y diagnósticos <b>CIE-10</b> se encuentran en la <b>Historia Clínica Oficial</b>.
              </span>
            </div>
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={handleGoToHistoria}
              title="Abrir historia clínica del paciente"
            >
              <Icon name="file" size="sm" />
              <span>Ir a Historia Clínica</span>
            </button>
          </div>

          {/* Acciones Rápidas */}
          <div className="pf-quick-actions-bar">
            {onEditPaciente && (
              <button
                className="btn btn-secondary btn-sm"
                onClick={() => onEditPaciente(paciente)}
              >
                <Icon name="edit" size="sm" />
                <span>Editar Datos de Contacto</span>
              </button>
            )}
            <button className="btn btn-secondary btn-sm" onClick={handleGoToHistoria}>
              <Icon name="tooth" size="sm" style={{ color: 'var(--primary)' }} />
              <span>Ver Odontograma & Notas SOAP</span>
            </button>
            <button
              className="btn btn-primary btn-sm"
              onClick={() => {
                if (onScheduleCita) {
                  onScheduleCita(paciente.nom);
                } else {
                  setActiveTab('citas');
                }
              }}
            >
              <Icon name="calendar" size="sm" />
              <span>Agendar Nueva Cita</span>
            </button>
          </div>

          {/* 4. Pestañas */}
          <div className="tabs pf-tabs-bar">
            <button
              className={`tab ${activeTab === 'citas' ? 'on' : ''}`}
              onClick={() => setActiveTab('citas')}
            >
              <Icon name="calendar" size="sm" />
              <span>Citas & Controles</span>
              <span className="n">3</span>
            </button>
            <button
              className={`tab ${activeTab === 'trat' ? 'on' : ''}`}
              onClick={() => setActiveTab('trat')}
            >
              <Icon name="clipboard" size="sm" />
              <span>Tratamientos & Presupuesto</span>
              <span className="n">4</span>
            </button>
            <button
              className={`tab ${activeTab === 'pagos' ? 'on' : ''}`}
              onClick={() => setActiveTab('pagos')}
            >
              <Icon name="card" size="sm" />
              <span>Estado de Cuenta & Pagos</span>
              <span className="n">4</span>
            </button>
            <button
              className={`tab ${activeTab === 'datos' ? 'on' : ''}`}
              onClick={() => setActiveTab('datos')}
            >
              <Icon name="user" size="sm" />
              <span>Filiación & Facturación</span>
            </button>
          </div>

          {/* 5. Contenido de Pestañas */}
          {activeTab === 'citas' && <FichaPacienteModalTabCitas />}
          {activeTab === 'trat' && <FichaPacienteModalTabTratamientos />}
          {activeTab === 'pagos' && <FichaPacienteModalTabPagos isMoroso={isMoroso} />}
          {activeTab === 'datos' && (
            <FichaPacienteModalTabDatos paciente={paciente} isMoroso={isMoroso} waUrl={waUrl} />
          )}
        </div>

        {/* Pie del Modal */}
        <div className="modal-foot" style={{ justifyContent: 'space-between' }}>
          <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>
            Registro administrativo conforme a Ley de Protección de Datos Personales N° 29733
          </div>
          <div style={{ display: 'flex', gap: '8px' }}>
            <button className="btn" onClick={onClose}>
              Cerrar
            </button>
            <button className="btn btn-primary" onClick={handleGoToHistoria}>
              <Icon name="file" size="sm" />
              <span>Abrir Historia Clínica Oficial</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
