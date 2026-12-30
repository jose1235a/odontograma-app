import React from 'react';
import { Icon } from '../../../shared/components/Icon';

export const PlanesComparativaTable: React.FC = () => {
  return (
    <div className="card matrix-card mt">
      <div className="card-head matrix-head">
        <div className="matrix-head-title">
          <Icon name="search" size="sm" style={{ color: 'var(--primary-2)' }} />
          <h3>Comparativa Detallada de Características</h3>
        </div>
        <span className="sub">
          Todos los planes incluyen cifrado médico SSL 256-bit para clínicas y consultorios independientes
        </span>
      </div>

      <div className="table-wrap">
        <table className="data matrix-table">
          <thead>
            <tr>
              <th style={{ width: '38%' }}>Funcionalidad / Módulo</th>
              <th style={{ width: '20%', textAlign: 'center' }}>Básico Monosede</th>
              <th style={{ width: '22%', textAlign: 'center' }} className="highlight-col">
                Clínico Profesional
              </th>
              <th style={{ width: '20%', textAlign: 'center' }}>Enterprise Titanium</th>
            </tr>
          </thead>
          <tbody>
            {/* Sección Clínica */}
            <tr className="matrix-cat-row">
              <td colSpan={4}>MÓDULOS CLÍNICOS & PACIENTES</td>
            </tr>
            <tr>
              <td>Límite de Pacientes registrados</td>
              <td style={{ textAlign: 'center' }}>Hasta 200</td>
              <td style={{ textAlign: 'center' }} className="highlight-col font-bold">
                Ilimitados
              </td>
              <td style={{ textAlign: 'center' }} className="font-bold">
                Ilimitados
              </td>
            </tr>
            <tr>
              <td>Agenda de Citas y Calendario Semanal</td>
              <td style={{ textAlign: 'center' }}>
                <span className="matrix-check"><Icon name="check" size="xs" /></span>
              </td>
              <td style={{ textAlign: 'center' }} className="highlight-col">
                <span className="matrix-check"><Icon name="check" size="xs" /></span>
              </td>
              <td style={{ textAlign: 'center' }}>
                <span className="matrix-check"><Icon name="check" size="xs" /></span>
              </td>
            </tr>
            <tr>
              <td>Odontograma Digital Interactivo FDI</td>
              <td style={{ textAlign: 'center' }}>
                <span className="matrix-dash">—</span>
              </td>
              <td style={{ textAlign: 'center' }} className="highlight-col">
                <span className="matrix-check"><Icon name="check" size="xs" /></span>
              </td>
              <td style={{ textAlign: 'center' }}>
                <span className="matrix-check"><Icon name="check" size="xs" /></span>
              </td>
            </tr>
            <tr>
              <td>Historia Clínica y Anamnesis completa</td>
              <td style={{ textAlign: 'center' }}>Básica</td>
              <td style={{ textAlign: 'center' }} className="highlight-col">
                Completa + Firma
              </td>
              <td style={{ textAlign: 'center' }}>Completa + Firma</td>
            </tr>

            {/* Sección Gestión y Finanzas */}
            <tr className="matrix-cat-row">
              <td colSpan={4}>ADMINISTRACIÓN & FINANZAS</td>
            </tr>
            <tr>
              <td>Caja Diaria y Arqueo de Turno</td>
              <td style={{ textAlign: 'center' }}>
                <span className="matrix-check"><Icon name="check" size="xs" /></span>
              </td>
              <td style={{ textAlign: 'center' }} className="highlight-col">
                <span className="matrix-check"><Icon name="check" size="xs" /></span>
              </td>
              <td style={{ textAlign: 'center' }}>
                <span className="matrix-check"><Icon name="check" size="xs" /></span>
              </td>
            </tr>
            {/* Fila SUNAT oculta por directiva temporal */}
            <tr>
              <td>Liquidación de Comisiones Médicas</td>
              <td style={{ textAlign: 'center' }}>
                <span className="matrix-dash">—</span>
              </td>
              <td style={{ textAlign: 'center' }} className="highlight-col">
                <span className="matrix-dash">—</span>
              </td>
              <td style={{ textAlign: 'center' }}>
                <span className="matrix-check"><Icon name="check" size="xs" /></span>
              </td>
            </tr>
            <tr>
              <td>Gestión Multi-Inquilino / Multi-Sedes</td>
              <td style={{ textAlign: 'center' }}>1 Sede</td>
              <td style={{ textAlign: 'center' }} className="highlight-col">
                Hasta 5 Sedes
              </td>
              <td style={{ textAlign: 'center' }}>Sedes Ilimitadas</td>
            </tr>

            {/* Sección Almacenamiento & Soporte */}
            <tr className="matrix-cat-row">
              <td colSpan={4}>INFRAESTRUCTURA, NUBE & SOPORTE</td>
            </tr>
            <tr>
              <td>Espacio en la Nube para Radiografías HD</td>
              <td style={{ textAlign: 'center' }}>10 GB</td>
              <td style={{ textAlign: 'center' }} className="highlight-col font-bold">
                25 GB
              </td>
              <td style={{ textAlign: 'center' }} className="font-bold">
                Ilimitado
              </td>
            </tr>
            <tr>
              <td>Usuarios Concurrentes Activos</td>
              <td style={{ textAlign: 'center' }}>1 Usuario</td>
              <td style={{ textAlign: 'center' }} className="highlight-col">
                Hasta 5 Usuarios
              </td>
              <td style={{ textAlign: 'center' }}>Ilimitados</td>
            </tr>
            <tr>
              <td>Copias de Seguridad Diarias Automáticas</td>
              <td style={{ textAlign: 'center' }}>
                <span className="matrix-dash">—</span>
              </td>
              <td style={{ textAlign: 'center' }} className="highlight-col">
                <span className="matrix-check"><Icon name="check" size="xs" /></span>
              </td>
              <td style={{ textAlign: 'center' }}>
                <span className="matrix-check"><Icon name="check" size="xs" /></span>
              </td>
            </tr>
            <tr>
              <td>Canal de Soporte Técnico</td>
              <td style={{ textAlign: 'center' }}>Email 24h</td>
              <td style={{ textAlign: 'center' }} className="highlight-col font-bold">
                Soporte Prioritario
              </td>
              <td style={{ textAlign: 'center' }} className="font-bold">
                Gerente Dedicado
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
};

