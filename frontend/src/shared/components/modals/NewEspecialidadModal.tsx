import React, { useState, useEffect } from 'react';
import { Icon } from '../Icon';
import { Especialidad } from '../../types/dental.types';
import { useTenant } from '../../context/TenantContext';
import './Modals.css';

interface NewEspecialidadModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (esp: Especialidad) => void;
  initialData?: Especialidad | null;
}

const CONSULTORIOS_OPCIONES = [
  'Consultorio 01 (Principal - General)',
  'Consultorio 02 (Cirugía & Periodoncia)',
  'Consultorio 03 (Estética & Prótesis)',
  'Consultorio 04 (Ortodoncia)',
  'Consultorio Pediátrico',
  'Consultorio Quirúrgico 1',
  'Consultorio Quirúrgico 2',
];

export const NewEspecialidadModal: React.FC<NewEspecialidadModalProps> = ({
  isOpen,
  onClose,
  onSubmit,
  initialData,
}) => {
  const { tenants, activeTenant } = useTenant();
  const [selectedTenantId, setSelectedTenantId] = useState(activeTenant.id);
  const [nombre, setNombre] = useState('');
  const [sigla, setSigla] = useState('');
  const [descripcion, setDescripcion] = useState('');
  const [arancelBase, setArancelBase] = useState<number>(100);
  const [consultorio, setConsultorio] = useState(CONSULTORIOS_OPCIONES[0]);

  useEffect(() => {
    if (initialData) {
      setSelectedTenantId(initialData.tenantId || activeTenant.id);
      setNombre(initialData.nombre || '');
      setSigla(initialData.sigla || '');
      setDescripcion(initialData.descripcion || '');
      setArancelBase(initialData.arancelBase || 100);
      setConsultorio(initialData.consultorioSugerido || CONSULTORIOS_OPCIONES[0]);
    } else {
      setSelectedTenantId(activeTenant.id);
      setNombre('');
      setSigla('');
      setDescripcion('');
      setArancelBase(100);
      setConsultorio(CONSULTORIOS_OPCIONES[0]);
    }
  }, [initialData, isOpen, activeTenant.id]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!nombre.trim()) return;

    const targetTenant = tenants.find((t) => t.id === selectedTenantId) || activeTenant;
    const cleanSigla = sigla.trim().toUpperCase() || nombre.slice(0, 3).toUpperCase();

    const resultEsp: Especialidad = {
      id: initialData ? initialData.id : `ESP-${Date.now().toString().slice(-4)}`,
      nombre: nombre.trim(),
      sigla: cleanSigla,
      descripcion: descripcion.trim() || 'Servicios odontológicos especializados de la sede.',
      tenantId: selectedTenantId,
      sedeNombre: targetTenant.nombre,
      activa: initialData ? initialData.activa : true,
      doctoresCount: initialData ? initialData.doctoresCount : 0,
      arancelBase: Number(arancelBase) || 80,
      consultorioSugerido: consultorio,
    };

    onSubmit(resultEsp);
    onClose();
  };

  return (
    <div className="modal-overlay">
      <div className="modal" style={{ maxWidth: '600px' }}>
        <div className="modal-head">
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div
              style={{
                width: '36px',
                height: '36px',
                borderRadius: '10px',
                background: 'var(--primary-soft)',
                color: 'var(--primary)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <Icon name="tag" size="md" />
            </div>
            <div>
              <h3 style={{ margin: 0, fontSize: '16px', fontWeight: 700 }}>
                {initialData ? 'Editar Especialidad Odontológica' : 'Aperturar Nueva Especialidad Clínica'}
              </h3>
              <p style={{ margin: 0, fontSize: '12px', color: 'var(--text-muted)' }}>
                {initialData ? 'Actualizar arancel base, consultorio habitual y descripción' : 'Habilitar rama odontológica y tarifario en la sede seleccionada'}
              </p>
            </div>
          </div>
          <button className="act" onClick={onClose} aria-label="Cerrar modal">
            <Icon name="x" size="sm" />
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="modal-body" style={{ maxHeight: '72vh', overflowY: 'auto' }}>
            <div className="form-grid">
              {/* Sede Asignada */}
              <div
                className="field full"
                style={{
                  background: 'var(--surface-2)',
                  padding: '10px 14px',
                  borderRadius: '8px',
                  border: '1px solid var(--border)',
                  marginBottom: '4px',
                }}
              >
                <label
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px',
                    fontWeight: 700,
                    color: 'var(--primary)',
                    marginBottom: '4px',
                  }}
                >
                  <Icon name="building" size="sm" />
                  <span>Sede / Clínica donde se Habilitará la Especialidad *</span>
                </label>
                <select
                  className="select"
                  value={selectedTenantId}
                  onChange={(e) => setSelectedTenantId(e.target.value)}
                  required
                >
                  {tenants.map((t) => (
                    <option key={t.id} value={t.id}>
                      {t.nombre} {t.id === activeTenant.id ? '(Sede Activa)' : ''}
                    </option>
                  ))}
                </select>
                <span style={{ fontSize: '11px', color: 'var(--text-muted)', marginTop: '4px', display: 'block' }}>
                  Cada sede maneja su portafolio de especialidades de forma independiente.
                </span>
              </div>

              <div className="field full">
                <label>Nombre de la Especialidad Odontológica *</label>
                <input
                  className="input"
                  placeholder="Ej: Ortodoncia Invisible & Alineadores 3D"
                  value={nombre}
                  onChange={(e) => setNombre(e.target.value)}
                  required
                  autoFocus
                />
              </div>

              <div className="field">
                <label>Sigla o Código Corto (3 a 4 letras)</label>
                <input
                  className="input"
                  placeholder="Ej: ALI"
                  maxLength={5}
                  value={sigla}
                  onChange={(e) => setSigla(e.target.value.toUpperCase())}
                />
              </div>

              <div className="field">
                <label>Arancel Base de Consulta Inicial (S/)</label>
                <input
                  type="number"
                  min="0"
                  step="5"
                  className="input"
                  value={arancelBase}
                  onChange={(e) => setArancelBase(Number(e.target.value) || 0)}
                  required
                />
              </div>

              <div className="field full">
                <label>Consultorio / Sillón Clínico Habitual</label>
                <select
                  className="select"
                  value={consultorio}
                  onChange={(e) => setConsultorio(e.target.value)}
                >
                  {CONSULTORIOS_OPCIONES.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>

              <div className="field full">
                <label>Descripción Clínica y Campo de Aplicación</label>
                <textarea
                  className="textarea"
                  rows={2}
                  placeholder="Ej: Corrección estética mediante férulas secuenciales de poliuretano de alta tecnología con diagnóstico tomográfico y escaneo intraoral..."
                  value={descripcion}
                  onChange={(e) => setDescripcion(e.target.value)}
                />
              </div>
            </div>
          </div>

          <div className="modal-foot">
            <button type="button" className="btn btn-secondary" onClick={onClose}>
              Cancelar
            </button>
            <button type="submit" className="btn btn-primary">
              <Icon name="save" size="sm" />
              <span>{initialData ? 'Guardar Cambios' : 'Habilitar Especialidad en Sede'}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
