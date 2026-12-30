import React from 'react';
import { Icon } from '../../../shared/components/Icon';
import { Paciente } from '../../../shared/types/dental.types';

interface FichaPacienteModalTabDatosProps {
  paciente: Paciente;
  isMoroso: boolean;
  waUrl: string;
}

export const FichaPacienteModalTabDatos: React.FC<FichaPacienteModalTabDatosProps> = ({
  paciente,
  isMoroso,
  waUrl,
}) => {
  return (
    <div className="tabpane on">
      <div className="pf-section-intro">
        <div>
          <h4 style={{ margin: 0, fontSize: '14px', color: 'var(--text)' }}>
            Ficha de Filiación, Contacto y Datos Fiscales
          </h4>
          <p style={{ margin: 0, fontSize: '12px', color: 'var(--text-muted)' }}>
            Información personal de contacto para notificaciones de citas y emisión de comprobantes
            electrónicos.
          </p>
        </div>
      </div>

      <div className="grid g2" style={{ marginTop: '14px' }}>
        <div
          className="card"
          style={{ padding: '16px', display: 'flex', flexDirection: 'column', gap: '10px' }}
        >
          <h4
            style={{
              margin: 0,
              fontSize: '13px',
              color: 'var(--text)',
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
            }}
          >
            <Icon name="user" size="sm" style={{ color: 'var(--primary)' }} />
            <span>Datos Personales de Filiación</span>
          </h4>
          <div className="pf-meta-item">
            <span style={{ width: '130px', color: 'var(--text-muted)', fontSize: '12px' }}>
              Nombre completo:
            </span>
            <b style={{ color: 'var(--text)' }}>{paciente.nom}</b>
          </div>
          <div className="pf-meta-item">
            <span style={{ width: '130px', color: 'var(--text-muted)', fontSize: '12px' }}>
              Documento ({paciente.tipo}):
            </span>
            <b>{paciente.doc}</b>
          </div>
          <div className="pf-meta-item">
            <span style={{ width: '130px', color: 'var(--text-muted)', fontSize: '12px' }}>
              Edad / Sexo:
            </span>
            <span>
              {paciente.edad} años ({paciente.sex === 'F' ? 'Mujer' : 'Varón'})
            </span>
          </div>
          <div className="pf-meta-item">
            <span style={{ width: '130px', color: 'var(--text-muted)', fontSize: '12px' }}>
              Estado en el sistema:
            </span>
            <span className={`badge ${paciente.est === 'Activo' ? 'ok' : isMoroso ? 'warn' : ''}`}>
              {paciente.est}
            </span>
          </div>
        </div>

        <div
          className="card"
          style={{ padding: '16px', display: 'flex', flexDirection: 'column', gap: '10px' }}
        >
          <h4
            style={{
              margin: 0,
              fontSize: '13px',
              color: 'var(--text)',
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
            }}
          >
            <Icon name="phone" size="sm" style={{ color: 'var(--ok)' }} />
            <span>Canales de Comunicación & Envío</span>
          </h4>
          <div className="pf-meta-item">
            <span style={{ width: '130px', color: 'var(--text-muted)', fontSize: '12px' }}>
              WhatsApp / Móvil:
            </span>
            <a
              href={waUrl}
              target="_blank"
              rel="noreferrer"
              style={{ color: 'var(--ok)', fontWeight: 700 }}
            >
              {paciente.tel} (Directo)
            </a>
          </div>
          <div className="pf-meta-item">
            <span style={{ width: '130px', color: 'var(--text-muted)', fontSize: '12px' }}>
              Correo Electrónico:
            </span>
            <a
              href={`mailto:${paciente.mail}`}
              style={{ color: 'var(--primary)', fontWeight: 600 }}
            >
              {paciente.mail}
            </a>
          </div>
          <div className="pf-meta-item">
            <span style={{ width: '130px', color: 'var(--text-muted)', fontSize: '12px' }}>
              Dirección fiscal:
            </span>
            <span style={{ color: 'var(--text)' }}>{paciente.dir}</span>
          </div>
          <div className="pf-meta-item">
            <span style={{ width: '130px', color: 'var(--text-muted)', fontSize: '12px' }}>
              Etiquetas / Tags:
            </span>
            <div style={{ display: 'flex', gap: '4px', flexWrap: 'wrap' }}>
              {paciente.tags.map((t, i) => (
                <span key={i} className="paciente-tag-pill">
                  #{t}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Tarjetas adicionales de Alertas Médicas y Cobertura */}
        <div
          className="card"
          style={{ padding: '16px', display: 'flex', flexDirection: 'column', gap: '10px' }}
        >
          <h4
            style={{
              margin: 0,
              fontSize: '13px',
              color: 'var(--danger)',
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
            }}
          >
            <Icon name="alert" size="sm" />
            <span>Alertas Clínicas y Antecedentes</span>
          </h4>
          <div className="pf-meta-item">
            <span style={{ width: '130px', color: 'var(--text-muted)', fontSize: '12px' }}>
              Alergias:
            </span>
            <b style={{ color: paciente.alergias ? 'var(--danger)' : 'var(--text)' }}>
              {paciente.alergias || 'Ninguna registrada'}
            </b>
          </div>
          <div className="pf-meta-item">
            <span style={{ width: '130px', color: 'var(--text-muted)', fontSize: '12px' }}>
              Enfermedades:
            </span>
            <span>{paciente.enfermedades || 'Sin comorbilidades'}</span>
          </div>
          <div className="pf-meta-item">
            <span style={{ width: '130px', color: 'var(--text-muted)', fontSize: '12px' }}>
              Medicación:
            </span>
            <span>{paciente.medicamentos || 'Ninguna habitual'}</span>
          </div>
          <div className="pf-meta-item">
            <span style={{ width: '130px', color: 'var(--text-muted)', fontSize: '12px' }}>
              Motivo consulta:
            </span>
            <span>{paciente.motivo_consulta || 'Evaluación general'}</span>
          </div>
        </div>

        <div
          className="card"
          style={{ padding: '16px', display: 'flex', flexDirection: 'column', gap: '10px' }}
        >
          <h4
            style={{
              margin: 0,
              fontSize: '13px',
              color: 'var(--primary)',
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
            }}
          >
            <Icon name="shield" size="sm" />
            <span>Seguro y Contacto de Emergencia</span>
          </h4>
          <div className="pf-meta-item">
            <span style={{ width: '130px', color: 'var(--text-muted)', fontSize: '12px' }}>
              Aseguradora:
            </span>
            <b>{paciente.aseguradora || 'Particular'}</b>
          </div>
          {paciente.poliza_seguro && (
            <div className="pf-meta-item">
              <span style={{ width: '130px', color: 'var(--text-muted)', fontSize: '12px' }}>
                Póliza:
              </span>
              <span>{paciente.poliza_seguro}</span>
            </div>
          )}
          <div className="pf-meta-item">
            <span style={{ width: '130px', color: 'var(--text-muted)', fontSize: '12px' }}>
              Emergencia:
            </span>
            <span>
              {paciente.contacto_emergencia_nombre
                ? `${paciente.contacto_emergencia_nombre} (${
                    paciente.contacto_emergencia_telefono || 'S/N'
                  })`
                : 'No registrado'}
            </span>
          </div>
          {paciente.apoderado_nombre && (
            <div className="pf-meta-item">
              <span style={{ width: '130px', color: 'var(--text-muted)', fontSize: '12px' }}>
                Apoderado:
              </span>
              <span>
                {paciente.apoderado_nombre} (Doc: {paciente.apoderado_documento || 'S/N'})
              </span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

