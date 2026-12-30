import React, { useState } from 'react';
import { Icon } from '../../shared/components/Icon';
import { AlertaTienda, CategoriaAlertaTienda, PrioridadAlerta } from '../../shared/types/dental.types';

interface NewAlertaTiendaModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (alerta: Omit<AlertaTienda, 'id' | 'confirmada' | 'confirmacionesCount'>) => void;
}

const SEDES_OPCIONES = [
  { id: null, nombre: 'Todas las Sedes (Difusión General)' },
  { id: 1, nombre: 'Sede Surco (Matriz)' },
  { id: 2, nombre: 'Sede Miraflores' },
  { id: 3, nombre: 'Sede San Isidro' },
];

export const NewAlertaTiendaModal: React.FC<NewAlertaTiendaModalProps> = ({
  isOpen,
  onClose,
  onSubmit,
}) => {
  const [titulo, setTitulo] = useState('');
  const [mensaje, setMensaje] = useState('');
  const [sucursalIndex, setSucursalIndex] = useState<number>(0);
  const [categoria, setCategoria] = useState<CategoriaAlertaTienda>('operativa');
  const [prioridad, setPrioridad] = useState<PrioridadAlerta>('alta');
  const [requiereConfirmacion, setRequiereConfirmacion] = useState(true);
  const [fechaVencimiento, setFechaVencimiento] = useState('2026-10-31');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!titulo.trim() || !mensaje.trim()) return;

    const selectedSede = SEDES_OPCIONES[sucursalIndex];

    onSubmit({
      sucursalId: selectedSede.id,
      sucursalNombre: selectedSede.nombre,
      titulo: titulo.trim(),
      mensaje: mensaje.trim(),
      categoria,
      prioridad,
      autor: 'Dr. Diego Mendoza (Dir. Médico)',
      fecha: '2026-10-24 11:30',
      fechaVencimiento: fechaVencimiento || undefined,
      requiereConfirmacion,
      estado: 'activa',
      totalSedesDestino: selectedSede.id === null ? 4 : 1,
    });
    onClose();
  };

  return (
    <div className="modal-overlay">
      <div className="modal" style={{ maxWidth: '640px', width: '95%' }}>
        <div className="modal-head">
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div
              style={{
                width: '36px',
                height: '36px',
                borderRadius: '8px',
                background: 'rgba(59, 130, 246, 0.12)',
                color: 'var(--primary)',
                display: 'grid',
                placeItems: 'center',
              }}
            >
              <Icon name="bell" size="md" />
            </div>
            <div>
              <h3 style={{ margin: 0, fontSize: '16px', fontWeight: 700, color: 'var(--text)' }}>
                Emitir Alerta a Tiendas / Sedes
              </h3>
              <p style={{ margin: 0, fontSize: '12px', color: 'var(--text-muted)' }}>
                Buzón 1: Comunicación directiva del Tenant hacia sus sucursales
              </p>
            </div>
          </div>
          <button className="icon-btn" onClick={onClose} aria-label="Cerrar modal">
            <Icon name="x" />
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="modal-body" style={{ maxHeight: '72vh', overflowY: 'auto' }}>
            <div className="form-grid">
              {/* Título de la Alerta */}
              <div className="field full">
                <label>Título / Asunto de la Alerta *</label>
                <input
                  className="input"
                  value={titulo}
                  onChange={(e) => setTitulo(e.target.value)}
                  placeholder="Ej: Conciliación de arqueo de caja obligatorio a las 20:00 hrs"
                  required
                  autoFocus
                />
              </div>

              {/* Sede Destinataria */}
              <div className="field">
                <label>Sedes Destinatarias *</label>
                <select
                  className="select"
                  value={sucursalIndex}
                  onChange={(e) => setSucursalIndex(Number(e.target.value))}
                >
                  {SEDES_OPCIONES.map((sede, idx) => (
                    <option key={idx} value={idx}>
                      {sede.nombre}
                    </option>
                  ))}
                </select>
              </div>

              {/* Categoría */}
              <div className="field">
                <label>Categoría Operativa</label>
                <select
                  className="select"
                  value={categoria}
                  onChange={(e) => setCategoria(e.target.value as CategoriaAlertaTienda)}
                >
                  <option value="operativa">Operativa / Personal</option>
                  <option value="caja">Caja & Tesorería</option>
                  <option value="inventario">Inventario & Farmacia</option>
                  <option value="mantenimiento">Mantenimiento de Consultorios / Equipos</option>
                  <option value="protocolo">Protocolo Clínico / MINSA</option>
                  <option value="urgencia">Urgencia Inmediata</option>
                </select>
              </div>

              {/* Prioridad */}
              <div className="field">
                <label>Nivel de Prioridad *</label>
                <select
                  className="select"
                  value={prioridad}
                  onChange={(e) => setPrioridad(e.target.value as PrioridadAlerta)}
                >
                  <option value="baja">Baja (Informativo)</option>
                  <option value="media">Media (Atención programada)</option>
                  <option value="alta">Alta (Cumplimiento obligatorio)</option>
                  <option value="critica">Crítica (Acción inmediata)</option>
                </select>
              </div>

              {/* Fecha Límite */}
              <div className="field">
                <label>Válida Hasta</label>
                <input
                  type="date"
                  className="input"
                  value={fechaVencimiento}
                  onChange={(e) => setFechaVencimiento(e.target.value)}
                />
              </div>

              {/* Mensaje */}
              <div className="field full">
                <label>Instrucciones y Detalle del Comunicado *</label>
                <textarea
                  className="input"
                  rows={4}
                  value={mensaje}
                  onChange={(e) => setMensaje(e.target.value)}
                  placeholder="Detalla las instrucciones que el administrador o personal de la tienda debe acatar..."
                  required
                />
              </div>

              {/* Checkbox de Confirmación */}
              <div className="field full">
                <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer' }}>
                  <input
                    type="checkbox"
                    checked={requiereConfirmacion}
                    onChange={(e) => setRequiereConfirmacion(e.target.checked)}
                    style={{ width: '16px', height: '16px', cursor: 'pointer' }}
                  />
                  <span style={{ fontSize: '13px', fontWeight: 600, color: 'var(--text)' }}>
                    Exigir que el encargado de sede confirme recepción con botón en su pantalla
                  </span>
                </label>
              </div>
            </div>
          </div>

          <div className="modal-foot">
            <button type="button" className="btn" onClick={onClose}>
              Cancelar
            </button>
            <button type="submit" className="btn btn-primary">
              <Icon name="check" size="sm" />
              <span>Publicar Alerta a Sedes</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

