import React, { useState, useEffect } from 'react';
import { Icon } from '../../../shared/components/Icon';
import { TratamientoCatalogo, InsumoRequerido } from '../../../shared/types/dental.types';

const CATALOGO_INSUMOS_SUGERIDOS = [
  { id: 'INS-01', nombre: 'Anestesia Lidocaína 2% c/ Epinefrina', unidad: 'tubos' },
  { id: 'INS-02', nombre: 'Resina Compuesta Filtek Z250 (A2)', unidad: 'jeringa' },
  { id: 'INS-04', nombre: 'Agujas Desechables 30G Cortas', unidad: 'cajas' },
  { id: 'INS-05', nombre: 'Ácido Grabador Ortofosfórico 37%', unidad: 'jeringas' },
  { id: 'INS-07', nombre: 'Eugenol Puro Dental', unidad: 'frascos' },
  { id: 'INS-08', nombre: 'Cemento de Ionómero de Vidrio Tipo II', unidad: 'frasco' },
  { id: 'INS-09', nombre: 'Alginato para Impresiones Dentales', unidad: 'bolsas' },
  { id: 'INS-10', nombre: 'Conos de Gutapercha #25', unidad: 'cajas' },
];

export interface ModalTratamientoFormProps {
  isOpen: boolean;
  onClose: () => void;
  editingItem: TratamientoCatalogo | null;
  formData: TratamientoCatalogo;
  setFormData: React.Dispatch<React.SetStateAction<TratamientoCatalogo>>;
  onSubmit: (e: React.FormEvent) => void;
}

export const ModalTratamientoForm: React.FC<ModalTratamientoFormProps> = ({
  isOpen,
  onClose,
  editingItem,
  formData,
  setFormData,
  onSubmit,
}) => {
  const insumosActuales: InsumoRequerido[] = formData.insumos_requeridos ?? [];

  const [controlarInsumos, setControlarInsumos] = useState<boolean>(() => {
    return insumosActuales.length > 0;
  });

  const [insumoSeleccionado, setInsumoSeleccionado] = useState('');
  const [nombreCustom, setNombreCustom] = useState('');
  const [cantidadInsumo, setCantidadInsumo] = useState<number>(1);
  const [unidadInsumo, setUnidadInsumo] = useState<string>('unidades');

  useEffect(() => {
    if (isOpen) {
      const list = formData.insumos_requeridos ?? [];
      setControlarInsumos(list.length > 0);
      setInsumoSeleccionado('');
      setNombreCustom('');
      setCantidadInsumo(1);
      setUnidadInsumo('unidades');
    }
  }, [isOpen, formData.id, editingItem]);

  const handleToggleControl = (checked: boolean) => {
    setControlarInsumos(checked);
    if (!checked) {
      setFormData((prev) => ({ ...prev, insumos_requeridos: [] }));
    }
  };

  const handleSelectSugerido = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const val = e.target.value;
    setInsumoSeleccionado(val);
    if (val === 'custom') {
      setNombreCustom('');
      setUnidadInsumo('unidades');
    } else if (val) {
      const match = CATALOGO_INSUMOS_SUGERIDOS.find((item) => item.id === val);
      if (match) {
        setNombreCustom(match.nombre);
        setUnidadInsumo(match.unidad);
      }
    }
  };

  const handleAddInsumo = () => {
    const nombre = nombreCustom.trim();
    if (!nombre) return;

    const matched = CATALOGO_INSUMOS_SUGERIDOS.find(
      (i) => i.id === insumoSeleccionado || i.nombre.toLowerCase() === nombre.toLowerCase()
    );

    const newItem: InsumoRequerido = {
      insumo_id: matched ? matched.id : `INS-MANUAL-${Date.now()}`,
      nombre_insumo: nombre,
      cantidad: Math.max(1, cantidadInsumo || 1),
      unidad: unidadInsumo.trim() || 'unidades',
    };

    setFormData((prev) => ({
      ...prev,
      insumos_requeridos: [...(prev.insumos_requeridos ?? []), newItem],
    }));

    setInsumoSeleccionado('');
    setNombreCustom('');
    setCantidadInsumo(1);
    setUnidadInsumo('unidades');
  };

  const handleRemoveInsumo = (index: number) => {
    setFormData((prev) => ({
      ...prev,
      insumos_requeridos: (prev.insumos_requeridos ?? []).filter((_, idx) => idx !== index),
    }));
  };

  if (!isOpen) return null;

  return (
    <div className="modal-overlay tratamiento-modal-overlay" onClick={onClose}>
      <div
        className="modal"
        style={{
          maxWidth: '720px',
          maxHeight: '90vh',
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="modal-head">
          <h3>
            <Icon name="tag" />
            <span>
              {editingItem
                ? 'Editar Arancel y Protocolo de Tratamiento'
                : 'Nuevo Procedimiento Odontológico'}
            </span>
          </h3>
          <button className="act" onClick={onClose} title="Cerrar modal">
            <Icon name="x" size="sm" />
          </button>
        </div>
        <form
          onSubmit={onSubmit}
          className="tratamiento-modal-form"
          style={{ display: 'flex', flexDirection: 'column', flex: 1, minHeight: 0, overflow: 'hidden' }}
        >
          <div className="modal-body" style={{ overflowY: 'auto', flex: 1, minHeight: 0 }}>
            <div className="form-grid">
              <div className="field">
                <label>Código Identificador:</label>
                <input
                  className="input"
                  value={formData.id}
                  onChange={(e) => setFormData({ ...formData, id: e.target.value })}
                  required
                />
              </div>
              <div className="field">
                <label>Código Arancelario / Nomenclador:</label>
                <input
                  className="input"
                  placeholder="Ej. TAR-REST-001"
                  value={formData.codigo_arancel || ''}
                  onChange={(e) => setFormData({ ...formData, codigo_arancel: e.target.value })}
                />
              </div>
              <div className="field full">
                <label>Nombre del Procedimiento Odontológico:</label>
                <input
                  className="input"
                  placeholder="Ej. Obturación con resina fotocurable compuesta"
                  value={formData.n}
                  onChange={(e) => setFormData({ ...formData, n: e.target.value })}
                  required
                />
              </div>
              <div className="field">
                <label>Especialidad Clínica:</label>
                <select
                  className="select"
                  value={formData.c}
                  onChange={(e) => setFormData({ ...formData, c: e.target.value })}
                >
                  <option value="Preventiva">Preventiva</option>
                  <option value="Restauradora">Restauradora</option>
                  <option value="Endodoncia">Endodoncia</option>
                  <option value="Periodoncia">Periodoncia</option>
                  <option value="Cirugía">Cirugía</option>
                  <option value="Ortodoncia">Ortodoncia</option>
                  <option value="Implantología">Implantología</option>
                  <option value="Rehabilitación">Rehabilitación</option>
                  <option value="Estética">Estética</option>
                  <option value="Odontopediatría">Odontopediatría</option>
                </select>
              </div>
              <div className="field">
                <label>Estado del Arancel:</label>
                <select
                  className="select"
                  value={formData.estado !== false ? 'activo' : 'inactivo'}
                  onChange={(e) => setFormData({ ...formData, estado: e.target.value === 'activo' })}
                >
                  <option value="activo">Activo (Habilitado para citas)</option>
                  <option value="inactivo">Inactivo / Descontinuado</option>
                </select>
              </div>
              <div className="field">
                <label>Arancel Oficial (Soles S/.):</label>
                <input
                  type="number"
                  min="0"
                  step="1"
                  className="input"
                  value={formData.p}
                  onChange={(e) => setFormData({ ...formData, p: parseFloat(e.target.value) || 0 })}
                  required
                />
              </div>
              <div className="field">
                <label>Duración Estimada del Procedimiento (Minutos):</label>
                <input
                  type="number"
                  min="10"
                  step="5"
                  className="input"
                  value={formData.d}
                  onChange={(e) => setFormData({ ...formData, d: parseInt(e.target.value) || 30 })}
                  required
                />
                <div className="duration-quick-chips">
                  {[15, 30, 45, 60, 90, 120].map((mins) => (
                    <button
                      key={mins}
                      type="button"
                      className={`duration-chip-btn ${formData.d === mins ? 'active' : ''}`}
                      onClick={() => setFormData({ ...formData, d: mins })}
                    >
                      {mins}m
                    </button>
                  ))}
                </div>
              </div>
              <div className="field">
                <label>Número de Sesiones Estimadas:</label>
                <input
                  type="number"
                  min="1"
                  max="36"
                  className="input"
                  value={formData.sesiones_sugeridas || 1}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      sesiones_sugeridas: Math.max(1, parseInt(e.target.value) || 1),
                    })
                  }
                  required
                />
                <div className="duration-quick-chips">
                  {[1, 2, 3, 4, 6, 12, 18].map((s) => (
                    <button
                      key={s}
                      type="button"
                      className={`duration-chip-btn ${(formData.sesiones_sugeridas || 1) === s ? 'active' : ''}`}
                      onClick={() => setFormData({ ...formData, sesiones_sugeridas: s })}
                    >
                      {s} {s === 1 ? 'sesión' : 'sesiones'}
                    </button>
                  ))}
                </div>
              </div>
              <div className="field full">
                <label>Descripción Clínica & Protocolo Operatorio:</label>
                <textarea
                  className="input"
                  rows={3}
                  style={{
                    resize: 'vertical',
                    lineHeight: '1.45',
                    fontSize: '13px',
                    minHeight: '72px',
                    padding: '10px 12px',
                    width: '100%',
                  }}
                  placeholder="Indica la técnica clínica, instrumental rotatorio, aislamiento, materiales odontológicos y protocolo de aplicación..."
                  value={formData.desc || ''}
                  onChange={(e) => setFormData({ ...formData, desc: e.target.value })}
                />
              </div>

              {/* Sección Opcional: Control de Insumos Clínicos de Inventario */}
              <div
                className="field full"
                style={{
                  marginTop: '6px',
                  padding: '14px 16px',
                  background: 'var(--surface-2)',
                  borderRadius: '10px',
                  border: '1px solid var(--border)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '12px',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '8px' }}>
                  <label
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '8px',
                      cursor: 'pointer',
                      fontWeight: 700,
                      fontSize: '13px',
                      color: 'var(--text)',
                      margin: 0,
                    }}
                  >
                    <input
                      type="checkbox"
                      checked={controlarInsumos}
                      onChange={(e) => handleToggleControl(e.target.checked)}
                      style={{ width: '16px', height: '16px', cursor: 'pointer', accentColor: 'var(--primary)' }}
                    />
                    <span>¿Vincular y descontar insumos de inventario en este procedimiento? (Opcional)</span>
                  </label>
                  <span
                    className={`badge ${controlarInsumos ? 'ok' : ''}`}
                    style={{ fontSize: '11px' }}
                  >
                    {controlarInsumos ? 'Control Activo' : 'Sin descuento automático'}
                  </span>
                </div>

                <p style={{ margin: 0, fontSize: '12px', color: 'var(--text-muted)', lineHeight: 1.45 }}>
                  {controlarInsumos
                    ? 'Agrega los materiales de clínica que se descontarán del stock cuando el odontólogo complete una sesión de este tratamiento.'
                    : 'No es obligatorio controlar materiales desde el sistema. Si se deja desmarcado, el tratamiento se ejecutará libremente sin alterar el stock.'}
                </p>

                {controlarInsumos && (
                  <div
                    style={{
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '10px',
                      padding: '12px',
                      background: 'var(--surface)',
                      borderRadius: '8px',
                      border: '1px dashed var(--border)',
                    }}
                  >
                    {/* Fila para agregar insumo */}
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', alignItems: 'center' }}>
                      <select
                        className="select"
                        value={insumoSeleccionado}
                        onChange={handleSelectSugerido}
                        style={{ flex: '1 1 200px', fontSize: '12px' }}
                      >
                        <option value="">Seleccionar del catálogo o escribir...</option>
                        {CATALOGO_INSUMOS_SUGERIDOS.map((item) => (
                          <option key={item.id} value={item.id}>
                            {item.nombre} ({item.unidad})
                          </option>
                        ))}
                        <option value="custom">Otro material personalizado...</option>
                      </select>

                      <input
                        className="input"
                        placeholder="Nombre del insumo / material"
                        value={nombreCustom}
                        onChange={(e) => setNombreCustom(e.target.value)}
                        style={{ flex: '1 1 180px', fontSize: '12px' }}
                      />

                      <div style={{ display: 'flex', gap: '6px', alignItems: 'center', flex: '0 0 auto' }}>
                        <input
                          type="number"
                          min="1"
                          className="input"
                          value={cantidadInsumo}
                          onChange={(e) => setCantidadInsumo(Math.max(1, parseInt(e.target.value) || 1))}
                          title="Cantidad a descontar"
                          placeholder="Cant."
                          style={{ width: '65px', fontSize: '12px', textAlign: 'center' }}
                        />

                        <input
                          className="input"
                          placeholder="Unidad"
                          value={unidadInsumo}
                          onChange={(e) => setUnidadInsumo(e.target.value)}
                          style={{ width: '90px', fontSize: '12px' }}
                        />

                        <button
                          type="button"
                          className="btn btn-sm btn-primary"
                          onClick={handleAddInsumo}
                          disabled={!nombreCustom.trim()}
                          style={{ whiteSpace: 'nowrap', fontSize: '12px', padding: '6px 12px' }}
                        >
                          <Icon name="plus" size="xs" />
                          <span>Agregar</span>
                        </button>
                      </div>
                    </div>

                    {/* Lista de insumos vinculados */}
                    <div style={{ marginTop: '4px' }}>
                      <span style={{ fontSize: '11px', fontWeight: 600, color: 'var(--text-muted)', display: 'block', marginBottom: '6px' }}>
                        Materiales vinculados ({insumosActuales.length}):
                      </span>

                      {insumosActuales.length === 0 ? (
                        <div style={{ fontSize: '11.5px', color: 'var(--text-muted)', fontStyle: 'italic', padding: '4px 0' }}>
                          Aún no has agregado insumos a este tratamiento. Escribe el nombre o selecciona uno arriba y haz clic en "Agregar".
                        </div>
                      ) : (
                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                          {insumosActuales.map((req, idx) => (
                            <span
                              key={idx}
                              style={{
                                display: 'inline-flex',
                                alignItems: 'center',
                                gap: '6px',
                                fontSize: '11.5px',
                                fontWeight: 600,
                                background: 'var(--surface-2)',
                                border: '1px solid var(--border)',
                                padding: '4px 8px',
                                borderRadius: '6px',
                                color: 'var(--text)',
                              }}
                            >
                              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                                <Icon name="box" size="xs" />
                                <span><b>{req.cantidad} {req.unidad || 'unidades'}</b> — {req.nombre_insumo}</span>
                              </span>
                              <button
                                type="button"
                                onClick={() => handleRemoveInsumo(idx)}
                                title="Eliminar este insumo"
                                style={{
                                  background: 'transparent',
                                  border: 'none',
                                  cursor: 'pointer',
                                  color: 'var(--err)',
                                  padding: '0 2px',
                                  display: 'flex',
                                  alignItems: 'center',
                                  fontSize: '14px',
                                  lineHeight: 1,
                                }}
                              >
                                &times;
                              </button>
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
          <div className="modal-foot">
            <button
              type="button"
              className="btn btn-secondary"
              onClick={onClose}
            >
              Cancelar
            </button>
            <button type="submit" className="btn btn-primary">
              <Icon name="save" size="sm" />
              <span>{editingItem ? 'Guardar Cambios' : 'Registrar Procedimiento'}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

