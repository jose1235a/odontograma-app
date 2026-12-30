import React, { useState } from 'react';
import { Icon } from '../../../shared/components/Icon';
import { Paciente } from '../../../shared/types/dental.types';

export type EstadoCitaPaciente = 'Confirmada' | 'Atendida' | 'Programada' | 'En espera' | 'Cancelada';

export interface CitaHistorialItem {
  id: string;
  fecha: string;
  hora: string;
  motivo: string;
  box: string;
  doctor: string;
  costo: number;
  estado: EstadoCitaPaciente;
}

export interface TabCitasPacienteProps {
  paciente: Paciente;
  onScheduleCita?: (pacienteNom: string) => void;
  onShowToast?: (msg: string, type?: 'ok' | 'warn' | 'err' | 'info') => void;
}

export const TabCitasPaciente: React.FC<TabCitasPacienteProps> = ({
  paciente,
  onScheduleCita,
  onShowToast,
}) => {
  const [citasList, setCitasList] = useState<CitaHistorialItem[]>(() => {
    try {
      const saved = localStorage.getItem(`dentalfc_paciente_citas_${paciente.id}`);
      if (saved) return JSON.parse(saved);
    } catch {}
    return [
      {
        id: `c-p1-${paciente.id}`,
        fecha: '24/10/2026',
        hora: '09:00 AM',
        motivo: 'Control mensual de ortodoncia',
        box: 'Box 04 · Sillón Ortodoncia',
        doctor: 'Dra. Valeria Ríos',
        costo: 120,
        estado: 'Confirmada',
      },
      {
        id: `c-p2-${paciente.id}`,
        fecha: '18/09/2026',
        hora: '16:30 PM',
        motivo: 'Ajuste de arco y cambio de elásticos',
        box: 'Box 04 · Sillón Ortodoncia',
        doctor: 'Dra. Valeria Ríos',
        costo: 120,
        estado: 'Atendida',
      },
      {
        id: `c-p3-${paciente.id}`,
        fecha: '15/08/2026',
        hora: '11:00 AM',
        motivo: 'Instalación de brackets metálicos',
        box: 'Box 04 · Sillón Ortodoncia',
        doctor: 'Dra. Valeria Ríos',
        costo: 1800,
        estado: 'Atendida',
      },
    ];
  });

  const getBadgeClass = (estado: EstadoCitaPaciente) => {
    switch (estado) {
      case 'Confirmada':
        return 'ok';
      case 'Atendida':
        return 'info';
      case 'En espera':
        return 'warn';
      case 'Cancelada':
        return 'danger';
      case 'Programada':
      default:
        return 'purple';
    }
  };

  const handleUpdateStatus = (citaId: string, nuevoEstado: EstadoCitaPaciente) => {
    setCitasList((prev) => {
      const updated = prev.map((c) => (c.id === citaId ? { ...c, estado: nuevoEstado } : c));
      try {
        localStorage.setItem(`dentalfc_paciente_citas_${paciente.id}`, JSON.stringify(updated));
      } catch {}
      return updated;
    });
    onShowToast?.(`Estado de la cita actualizado a: ${nuevoEstado}`, 'ok');
  };

  return (
    <div className="card pf-content-card">
      <div className="pf-section-intro">
        <div>
          <h4>Historial de Citas del Paciente</h4>
          <p>Registro cronológico de citas agendadas, box odontológico, profesional y estado de atención.</p>
        </div>
        {onScheduleCita && (
          <button
            type="button"
            className="btn btn-primary btn-sm"
            onClick={() => onScheduleCita(paciente.nom)}
          >
            <Icon name="plus" size="sm" />
            <span>Agendar Nueva Cita</span>
          </button>
        )}
      </div>

      <div className="table-wrap" style={{ marginTop: '14px' }}>
        <table className="data pf-table">
          <thead>
            <tr>
              <th>Fecha / Hora</th>
              <th>Motivo de la Cita</th>
              <th>Profesional Asignado</th>
              <th>Costo</th>
              <th>Estado de la Cita</th>
              <th style={{ textAlign: 'right' }}>Cambio Rápido</th>
            </tr>
          </thead>
          <tbody>
            {citasList.map((cita) => (
              <tr key={cita.id}>
                <td>
                  <b>{cita.fecha}</b>{' '}
                  <span style={{ color: 'var(--text-muted)' }}>{cita.hora}</span>
                </td>
                <td>
                  <b>{cita.motivo}</b>
                  <div style={{ fontSize: '11px', color: 'var(--text-muted)' }}>{cita.box}</div>
                </td>
                <td>{cita.doctor}</td>
                <td style={{ fontWeight: 600 }}>S/ {cita.costo.toFixed(2)}</td>
                <td>
                  {/* Selector interactivo de estado de la cita */}
                  <div style={{ display: 'inline-flex', alignItems: 'center' }}>
                    <select
                      className={`badge ${getBadgeClass(cita.estado)}`}
                      value={cita.estado}
                      onChange={(e) =>
                        handleUpdateStatus(cita.id, e.target.value as EstadoCitaPaciente)
                      }
                      style={{
                        cursor: 'pointer',
                        padding: '4px 8px',
                        borderRadius: '6px',
                        fontWeight: 700,
                        fontSize: '11.5px',
                        background: 'var(--surface-2)',
                        border: '1px solid var(--border)',
                        color: 'inherit',
                      }}
                      title="Selecciona para cambiar el estado de la cita"
                    >
                      <option value="Programada">Programada</option>
                      <option value="Confirmada">Confirmada</option>
                      <option value="En espera">En espera</option>
                      <option value="Atendida">Atendida</option>
                      <option value="Cancelada">Cancelada</option>
                    </select>
                  </div>
                </td>
                <td style={{ textAlign: 'right' }}>
                  {cita.estado !== 'Atendida' ? (
                    <button
                      type="button"
                      className="btn btn-xs btn-secondary"
                      onClick={() => handleUpdateStatus(cita.id, 'Atendida')}
                      title="Marcar cita como atendida directamente"
                      style={{ fontSize: '11px', padding: '3px 8px' }}
                    >
                      <Icon name="check" size="xs" />
                      <span>Marcar Atendida</span>
                    </button>
                  ) : (
                    <span
                      style={{
                        fontSize: '11px',
                        color: 'var(--ok)',
                        fontWeight: 600,
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '4px',
                      }}
                    >
                      <Icon name="check" size="xs" />
                      <span>Completada</span>
                    </span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
