import React, { useState } from 'react';
import { Icon } from '../Icon';
import { Insumo } from '../../types/dental.types';
import { useTenant } from '../../context/TenantContext';

interface NewInsumoModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (insumo: Insumo) => void;
}

const CATEGORIAS_INSUMO = [
  'Restauración',
  'Anestésicos',
  'Bioseguridad',
  'Endodoncia',
  'Ortodoncia',
  'Cirugía & Periodoncia',
  'Inyectables',
  'Prótesis & Laboratorio',
  'Profilaxis & Prevención',
];

const UBICACIONES_ALMACEN = [
  'Almacén Central (Estante A)',
  'Almacén Central (Estante B)',
  'Refrigerador Clínico (Temperatura controlada)',
  'Consultorio 01 (Principal)',
  'Consultorio 02 (Cirugía)',
  'Consultorio 03 (Estética)',
  'Consultorio 04 (Ortodoncia)',
  'Central de Esterilización',
];

const UNIDADES_MEDIDA = [
  'unidades',
  'cajas',
  'jeringas',
  'tubos carpule',
  'frascos',
  'paquetes',
  'rollos',
  'kits',
];

export const NewInsumoModal: React.FC<NewInsumoModalProps> = ({ isOpen, onClose, onSubmit }) => {
  const { tenants, activeTenant } = useTenant();
  const [codigoInsumo, setCodigoInsumo] = useState(`INS-${Math.floor(10 + Math.random() * 90)}`);
  const [nombre, setNombre] = useState('');
  const [categoria, setCategoria] = useState('Restauración');
  const [unidad, setUnidad] = useState('unidades');
  const [sedeId, setSedeId] = useState(activeTenant.id);
  const [ubicacion, setUbicacion] = useState('Almacén Central (Estante A)');
  const [stockActual, setStockActual] = useState<number>(20);
  const [stockMinimo, setStockMinimo] = useState<number>(5);
  const [precioVenta, setPrecioVenta] = useState<number>(0);
  const [descripcion, setDescripcion] = useState('');
  const [lote, setLote] = useState(`LT-${new Date().getFullYear()}-${Math.floor(100 + Math.random() * 900)}`);
  const [fechaVencimiento, setFechaVencimiento] = useState(
    new Date(Date.now() + 365 * 24 * 60 * 60 * 1000).toISOString().split('T')[0]
  );
  const [registroSanitario, setRegistroSanitario] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const act = Number(stockActual);
    const min = Number(stockMinimo);
    const pct = min > 0 ? Math.round((act / min) * 100) : 100;
    const estado = pct <= 20 ? 'Crítico' : pct <= 50 ? 'Bajo' : 'Normal';

    onSubmit({
      id: codigoInsumo,
      codigo_insumo: codigoInsumo,
      nombre: nombre.trim(),
      categoria,
      stockActual: act,
      stockMinimo: min,
      unidad,
      ubicacion,
      precioVenta: precioVenta > 0 ? Number(precioVenta) : undefined,
      descripcion: descripcion.trim() || undefined,
      estado,
      porcentaje: Math.min(pct, 100),
      lote: lote.trim() || undefined,
      fechaVencimiento: fechaVencimiento || undefined,
      registroSanitario: registroSanitario.trim() || undefined,
      stockPorSede: {
        [sedeId]: act,
      },
    });
    // Reset form
    setCodigoInsumo(`INS-${Math.floor(10 + Math.random() * 90)}`);
    setNombre('');
    setDescripcion('');
    setPrecioVenta(0);
    setRegistroSanitario('');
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
                background: 'rgba(99, 102, 241, 0.12)',
                color: 'var(--primary)',
                display: 'grid',
                placeItems: 'center',
              }}
            >
              <Icon name="layers" size="md" />
            </div>
            <div>
              <h3 style={{ margin: 0, fontSize: '16px', fontWeight: 700, color: 'var(--text)' }}>
                Crear Insumo
              </h3>
              <p style={{ margin: 0, fontSize: '12px', color: 'var(--text-muted)' }}>
                Registro en catálogo de Productos y apertura de kardex en Inventario
              </p>
            </div>
          </div>
          <button className="icon-btn" onClick={onClose} aria-label="Cerrar modal">
            <Icon name="x" />
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="modal-body" style={{ maxHeight: '72vh', overflowY: 'auto' }}>
            {/* Sección 1: Datos del Producto */}
            <div style={{ marginBottom: '14px', borderBottom: '1px solid var(--border)', paddingBottom: '6px' }}>
              <span style={{ fontSize: '12px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.5px', color: 'var(--primary)' }}>
                1. Información del Material / Insumo (Tabla Productos)
              </span>
            </div>

            <div className="form-grid">
              {/* Código de Insumo */}
              <div className="field">
                <label>Código Interno (SKU / Insumo) *</label>
                <input
                  className="input"
                  value={codigoInsumo}
                  onChange={(e) => setCodigoInsumo(e.target.value)}
                  placeholder="Ej: INS-07"
                  required
                />
              </div>

              {/* Categoría */}
              <div className="field">
                <label>Categoría Dental *</label>
                <select
                  className="select"
                  value={categoria}
                  onChange={(e) => setCategoria(e.target.value)}
                  required
                >
                  {CATEGORIAS_INSUMO.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>

              {/* Nombre del Insumo */}
              <div className="field full">
                <label>Descripción / Nombre del Material *</label>
                <input
                  className="input"
                  value={nombre}
                  onChange={(e) => setNombre(e.target.value)}
                  placeholder="Ej: Cartuchos de Lidocaína 2% con Epinefrina 1:100,000 (Caja x 50)"
                  required
                />
              </div>

              {/* Unidad de Medida */}
              <div className="field">
                <label>Unidad de Medida / Presentación *</label>
                <select
                  className="select"
                  value={unidad}
                  onChange={(e) => setUnidad(e.target.value)}
                  required
                >
                  {UNIDADES_MEDIDA.map((u) => (
                    <option key={u} value={u}>
                      {u}
                    </option>
                  ))}
                </select>
              </div>

              {/* Precio de Venta al Paciente si aplica */}
              <div className="field">
                <label>
                  Precio Venta Paciente (S/){' '}
                  <span style={{ fontSize: '11px', color: 'var(--text-muted)' }}>
                    (Opcional)
                  </span>
                </label>
                <input
                  type="number"
                  step="0.01"
                  min="0"
                  className="input"
                  value={precioVenta}
                  onChange={(e) => setPrecioVenta(Number(e.target.value))}
                  placeholder="0.00"
                />
              </div>

              {/* Descripción / Especificaciones Técnicas */}
              <div className="field full">
                <label>
                  Descripción / Observaciones Técnicas{' '}
                  <span style={{ fontSize: '11px', color: 'var(--text-muted)' }}>
                    (Marca, fabricante o indicaciones de uso clínico)
                  </span>
                </label>
                <input
                  className="input"
                  value={descripcion}
                  onChange={(e) => setDescripcion(e.target.value)}
                  placeholder="Ej: Marca 3M ESPE, caducidad controlada, para restauraciones de resina clase I a V"
                />
              </div>
            </div>

            {/* Sección 2: Existencias e Inventario */}
            <div style={{ marginTop: '18px', marginBottom: '14px', borderBottom: '1px solid var(--border)', paddingBottom: '6px' }}>
              <span style={{ fontSize: '12px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.5px', color: 'var(--primary)' }}>
                2. Control de Almacén &amp; Stock Físico (Tabla Inventario)
              </span>
            </div>

            <div className="form-grid">
              {/* Sede / Clínica Destino */}
              <div className="field">
                <label>Sede / Clínica de Ingreso *</label>
                <select
                  className="select"
                  value={sedeId}
                  onChange={(e) => setSedeId(e.target.value)}
                  required
                >
                  {tenants.map((t) => (
                    <option key={t.id} value={t.id}>
                      {t.nombre}
                    </option>
                  ))}
                </select>
              </div>

              {/* Ubicación en Clínica */}
              <div className="field">
                <label>Ubicación Física Asignada *</label>
                <select
                  className="select"
                  value={ubicacion}
                  onChange={(e) => setUbicacion(e.target.value)}
                  required
                >
                  {UBICACIONES_ALMACEN.map((ub) => (
                    <option key={ub} value={ub}>
                      {ub}
                    </option>
                  ))}
                </select>
              </div>

              {/* Stock Actual */}
              <div className="field">
                <label>Stock Físico Inicial *</label>
                <input
                  type="number"
                  min="0"
                  className="input"
                  value={stockActual}
                  onChange={(e) => setStockActual(Number(e.target.value))}
                  required
                />
              </div>

              {/* Stock Mínimo */}
              <div className="field">
                <label>Punto de Reorden (Stock Mínimo) *</label>
                <input
                  type="number"
                  min="1"
                  className="input"
                  value={stockMinimo}
                  onChange={(e) => setStockMinimo(Number(e.target.value))}
                  required
                />
              </div>
            </div>

            {/* Sección 3: Trazabilidad Sanitaria DIGEMID */}
            <div style={{ marginTop: '18px', marginBottom: '14px', borderBottom: '1px solid var(--border)', paddingBottom: '6px' }}>
              <span style={{ fontSize: '12px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.5px', color: 'var(--primary)' }}>
                3. Trazabilidad Sanitaria &amp; Caducidad (DIGEMID D.S. N° 016-2011-SA)
              </span>
            </div>

            <div className="form-grid">
              {/* Lote */}
              <div className="field">
                <label>N° de Lote de Fabricación *</label>
                <input
                  className="input"
                  value={lote}
                  onChange={(e) => setLote(e.target.value)}
                  placeholder="Ej: LT-2026-884"
                  required
                />
              </div>

              {/* Fecha de Vencimiento */}
              <div className="field">
                <label>Fecha de Vencimiento / Caducidad *</label>
                <input
                  type="date"
                  className="input"
                  value={fechaVencimiento}
                  onChange={(e) => setFechaVencimiento(e.target.value)}
                  required
                />
              </div>

              {/* Registro Sanitario */}
              <div className="field full">
                <label>
                  Registro Sanitario DIGEMID{' '}
                  <span style={{ fontSize: '11px', color: 'var(--text-muted)' }}>(Opcional)</span>
                </label>
                <input
                  className="input"
                  value={registroSanitario}
                  onChange={(e) => setRegistroSanitario(e.target.value)}
                  placeholder="Ej: DM-14280-E / PNA-0912"
                />
              </div>
            </div>
          </div>

          <div className="modal-foot">
            <button type="button" className="btn" onClick={onClose}>
              Cancelar
            </button>
            <button type="submit" className="btn btn-primary">
              <Icon name="check" size="sm" />
              <span>Crear Insumo</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
