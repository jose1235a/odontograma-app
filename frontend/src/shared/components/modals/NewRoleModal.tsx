import React, { useState } from 'react';
import { Icon, IconName } from '../Icon';
import './Modals.css';

interface NewRoleModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (role: {
    id: string;
    name: string;
    title: string;
    desc: string;
    level: string;
    levelBadge: 'danger' | 'purple' | 'info' | 'warn';
    icon: IconName;
    grantedCategories: string[];
  }) => void;
}

const NIVELES = [
  { level: 'Nivel 1 · Básico', badge: 'info' as const },
  { level: 'Nivel 2 · Asistencia', badge: 'info' as const },
  { level: 'Nivel 3 · Operativo / Frontdesk', badge: 'warn' as const },
  { level: 'Nivel 3 · Financiero / Caja', badge: 'warn' as const },
  { level: 'Nivel 4 · Clínico Avanzado', badge: 'info' as const },
  { level: 'Nivel 4 · Auditoría / TI', badge: 'purple' as const },
  { level: 'Nivel 5 · Crítico Total / Dirección', badge: 'purple' as const },
];

const ICONS: { name: IconName; label: string }[] = [
  { name: 'shield', label: 'Escudo / Seguridad' },
  { name: 'tooth', label: 'Diente / Odontología' },
  { name: 'calendar', label: 'Agenda / Citas' },
  { name: 'list', label: 'Lista / Operaciones' },
  { name: 'card', label: 'Finanzas / Caja' },
  { name: 'layers', label: 'Inventario / Almacén' },
  { name: 'users', label: 'Pacientes / Comunidad' },
  { name: 'user', label: 'Equipo / Personal' },
  { name: 'activity', label: 'Reportes / Analítica' },
  { name: 'grid', label: 'Dashboard / Boxes' },
];

const MODULOS_PERMISOS: { id: string; label: string; icon: IconName }[] = [
  { id: 'dashboard', label: 'Dashboard & Analítica de Boxes', icon: 'grid' },
  { id: 'agenda', label: 'Agenda & Turnos Médicos', icon: 'calendar' },
  { id: 'citas', label: 'Gestión Operativa de Citas', icon: 'list' },
  { id: 'pacientes', label: 'Pacientes, Ficha & Validación DNI', icon: 'users' },
  { id: 'clinico', label: 'Odontograma FDI, Periodonto & Recetas', icon: 'tooth' },
  { id: 'tratamientos', label: 'Tratamientos & Presupuestos por Fases', icon: 'card' },
  { id: 'caja', label: 'Caja, Cobranzas & Facturación SUNAT', icon: 'card' },
  { id: 'inventario', label: 'Inventario de Insumos, Kárdex & Lotes', icon: 'layers' },
  { id: 'reportes', label: 'Reportes & Comisiones de Odontólogos', icon: 'activity' },
  { id: 'equipo', label: 'Equipo Médico, Personal & Horarios', icon: 'user' },
  { id: 'tenants', label: 'Multi-Sede & Gestión de Tenants SaaS', icon: 'layers' },
  { id: 'seguridad', label: 'Auditoría Forense, Roles & Sistema', icon: 'shield' },
];

export const NewRoleModal: React.FC<NewRoleModalProps> = ({
  isOpen,
  onClose,
  onSubmit,
}) => {
  const [name, setName] = useState('');
  const [title, setTitle] = useState('');
  const [desc, setDesc] = useState('');
  const [selectedLevelIdx, setSelectedLevelIdx] = useState(2); // Nivel 3 por defecto
  const [selectedIcon, setSelectedIcon] = useState<IconName>('shield');
  const [grantedCats, setGrantedCats] = useState<string[]>(['clinica', 'agenda', 'citas', 'pacientes']);

  if (!isOpen) return null;

  const toggleCategory = (catId: string) => {
    setGrantedCats((prev) =>
      prev.includes(catId) ? prev.filter((c) => c !== catId) : [...prev, catId]
    );
  };

  const handleSelectAll = (select: boolean) => {
    if (select) {
      setGrantedCats(MODULOS_PERMISOS.map((m) => m.id));
    } else {
      setGrantedCats([]);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    const id = name
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9]/g, '_')
      .slice(0, 25);

    const levelObj = NIVELES[selectedLevelIdx] || NIVELES[2];

    onSubmit({
      id: id || `rol_${Date.now()}`,
      name: name.trim(),
      title: title.trim() || 'Área Operativa Institucional',
      desc: desc.trim() || 'Perfil de usuario con permisos personalizados en el ERP dental.',
      level: levelObj.level,
      levelBadge: levelObj.badge,
      icon: selectedIcon,
      grantedCategories: grantedCats,
    });

    onClose();
  };

  return (
    <div className="modal-overlay">
      <div className="modal" style={{ maxWidth: '680px' }}>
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
              <Icon name="lock" size="md" />
            </div>
            <div>
              <h3 style={{ margin: 0, fontSize: '16px', fontWeight: 700 }}>
                Crear Nuevo Rol y Perfil de Acceso RBAC
              </h3>
              <p style={{ margin: 0, fontSize: '12px', color: 'var(--text-muted)' }}>
                Sincronizado con matriz granular para los 12 módulos del sistema
              </p>
            </div>
          </div>
          <button className="act" onClick={onClose} aria-label="Cerrar modal">
            <Icon name="x" size="sm" />
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="modal-body" style={{ maxHeight: '74vh', overflowY: 'auto' }}>
            <div className="form-grid">
              <div className="field full">
                <label>Nombre del Rol / Perfil *</label>
                <input
                  className="input"
                  placeholder="Ej. Coordinador de Sede, Auditor Clínico, Jefe de Esterilización"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </div>

              <div className="field full">
                <label>Título Institucional / Área de Desempeño</label>
                <input
                  className="input"
                  placeholder="Ej. Supervisión de Operaciones Clínicas y Calidad"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                />
              </div>

              <div className="field full">
                <label>Descripción de Responsabilidades y Alcance</label>
                <textarea
                  className="input"
                  rows={2}
                  style={{ resize: 'vertical' }}
                  placeholder="Describe las funciones principales que ejercerá este rol en la clínica dental..."
                  value={desc}
                  onChange={(e) => setDesc(e.target.value)}
                />
              </div>

              <div className="field">
                <label>Nivel de Jerarquía y Criticidad</label>
                <select
                  className="select"
                  value={selectedLevelIdx}
                  onChange={(e) => setSelectedLevelIdx(Number(e.target.value))}
                >
                  {NIVELES.map((n, idx) => (
                    <option key={n.level} value={idx}>
                      {n.level}
                    </option>
                  ))}
                </select>
              </div>

              <div className="field">
                <label>Ícono Representativo</label>
                <select
                  className="select"
                  value={selectedIcon}
                  onChange={(e) => setSelectedIcon(e.target.value as IconName)}
                >
                  {ICONS.map((i) => (
                    <option key={i.name} value={i.name}>
                      {i.label}
                    </option>
                  ))}
                </select>
              </div>

              {/* Módulos de Acceso Inicial */}
              <div className="field full" style={{ marginTop: '8px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px', flexWrap: 'wrap', gap: '8px' }}>
                  <label style={{ margin: 0, fontWeight: 600 }}>
                    Módulos y Áreas Funcionales con Acceso Inicial ({grantedCats.length} de {MODULOS_PERMISOS.length}):
                  </label>
                  <div style={{ display: 'flex', gap: '8px' }}>
                    <button
                      type="button"
                      className="btn btn-sm"
                      style={{ fontSize: '11px', padding: '2px 8px' }}
                      onClick={() => handleSelectAll(true)}
                    >
                      Marcar Todos
                    </button>
                    <button
                      type="button"
                      className="btn btn-sm"
                      style={{ fontSize: '11px', padding: '2px 8px' }}
                      onClick={() => handleSelectAll(false)}
                    >
                      Desmarcar Todos
                    </button>
                  </div>
                </div>

                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
                    gap: '8px',
                    marginTop: '6px',
                  }}
                >
                  {MODULOS_PERMISOS.map((mod) => {
                    const isChecked = grantedCats.includes(mod.id);
                    return (
                      <label
                        key={mod.id}
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: '10px',
                          padding: '8px 12px',
                          borderRadius: '8px',
                          background: isChecked ? 'var(--primary-soft)' : 'var(--surface-2)',
                          border: `1px solid ${isChecked ? 'var(--primary)' : 'var(--border)'}`,
                          cursor: 'pointer',
                          transition: 'all 0.15s ease',
                        }}
                      >
                        <input
                          type="checkbox"
                          checked={isChecked}
                          onChange={() => toggleCategory(mod.id)}
                          style={{ cursor: 'pointer' }}
                        />
                        <Icon name={mod.icon} size="sm" style={{ color: isChecked ? 'var(--primary)' : 'var(--text-muted)' }} />
                        <span style={{ fontSize: '12.5px', fontWeight: isChecked ? 600 : 400, color: 'var(--text)' }}>
                          {mod.label}
                        </span>
                      </label>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          <div className="modal-foot">
            <button type="button" className="btn btn-secondary" onClick={onClose}>
              Cancelar
            </button>
            <button type="submit" className="btn btn-primary">
              <Icon name="save" size="sm" />
              <span>Registrar Perfil en Matriz RBAC</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
