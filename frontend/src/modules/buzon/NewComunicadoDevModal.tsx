import React, { useState } from 'react';
import { Icon } from '../../shared/components/Icon';
import { ComunicadoPlataforma, TipoComunicadoPlataforma } from '../../shared/types/dental.types';

interface NewComunicadoDevModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (comunicado: Omit<ComunicadoPlataforma, 'id' | 'leido'>) => void;
}

export const NewComunicadoDevModal: React.FC<NewComunicadoDevModalProps> = ({
  isOpen,
  onClose,
  onSubmit,
}) => {
  const [tipo, setTipo] = useState<TipoComunicadoPlataforma>('release');
  const [versionSoftware, setVersionSoftware] = useState('v2.4.2');
  const [titulo, setTitulo] = useState('');
  const [resumen, setResumen] = useState('');
  const [contenidoDetallado, setContenidoDetallado] = useState('');
  const [prioridad, setPrioridad] = useState<'informativa' | 'importante' | 'urgente'>('importante');
  const [enlaceDocumentacion, setEnlaceDocumentacion] = useState('https://docs.dentalfjl.pe');
  const [esGlobal, setEsGlobal] = useState(true);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!titulo.trim() || !resumen.trim()) return;

    onSubmit({
      tipo,
      versionSoftware: versionSoftware.trim() || undefined,
      titulo: titulo.trim(),
      resumen: resumen.trim(),
      contenidoDetallado: contenidoDetallado.trim(),
      prioridad,
      autorDesarrollador: 'Equipo Core Antigravity Dental FJL',
      fechaPublicacion: '2026-10-24 12:00',
      enlaceDocumentacion: enlaceDocumentacion.trim() || undefined,
      esGlobal,
    });
    onClose();
  };

  return (
    <div className="modal-overlay">
      <div className="modal" style={{ maxWidth: '680px', width: '95%' }}>
        <div className="modal-head">
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div
              style={{
                width: '36px',
                height: '36px',
                borderRadius: '8px',
                background: 'rgba(99, 102, 241, 0.12)',
                color: '#6366f1',
                display: 'grid',
                placeItems: 'center',
              }}
            >
              <Icon name="tag" size="md" />
            </div>
            <div>
              <h3 style={{ margin: 0, fontSize: '16px', fontWeight: 700, color: 'var(--text)' }}>
                Consola de Desarrolladores — Despachar Notificación a Clientes
              </h3>
              <p style={{ margin: 0, fontSize: '12px', color: 'var(--text-muted)' }}>
                Buzón 2: Difusión de modificaciones, parches de sistema y avisos a los Tenants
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
              {/* Tipo de Notificación */}
              <div className="field">
                <label>Tipo de Evento SaaS *</label>
                <select
                  className="select"
                  value={tipo}
                  onChange={(e) => setTipo(e.target.value as TipoComunicadoPlataforma)}
                >
                  <option value="release">Actualización de Sistema & Release</option>
                  <option value="mantenimiento">Mantenimiento de Servidores / Base de Datos</option>
                  <option value="sunat">Actualización Tributaria OSE / SUNAT</option>
                  <option value="seguridad">Parche de Seguridad & Certificados</option>
                  <option value="anuncio">Anuncio Institucional General</option>
                </select>
              </div>

              {/* Versión / Tag */}
              <div className="field">
                <label>Versión del Software / Patch</label>
                <input
                  className="input"
                  value={versionSoftware}
                  onChange={(e) => setVersionSoftware(e.target.value)}
                  placeholder="Ej: v2.4.2 o Patch 2.4-A"
                />
              </div>

              {/* Título */}
              <div className="field full">
                <label>Título del Comunicado *</label>
                <input
                  className="input"
                  value={titulo}
                  onChange={(e) => setTitulo(e.target.value)}
                  placeholder="Ej: Despliegue de nuevo motor de validación SUNAT y optimización de base de datos"
                  required
                />
              </div>

              {/* Resumen */}
              <div className="field full">
                <label>Resumen Breve (Visible en la tarjeta del cliente) *</label>
                <input
                  className="input"
                  value={resumen}
                  onChange={(e) => setResumen(e.target.value)}
                  placeholder="Ej: Se ha aplicado un parche preventivo que mejora la velocidad de guardado en el odontograma..."
                  required
                />
              </div>

              {/* Prioridad & Impacto */}
              <div className="field">
                <label>Nivel de Impacto</label>
                <select
                  className="select"
                  value={prioridad}
                  onChange={(e) => setPrioridad(e.target.value as any)}
                >
                  <option value="informativa">Informativa (Sin afectación de servicio)</option>
                  <option value="importante">Importante (Novedad clave para el uso)</option>
                  <option value="urgente">Urgente (Requiere atención inmediata)</option>
                </select>
              </div>

              {/* Enlace de documentación */}
              <div className="field">
                <label>Enlace a Guía / Release Notes (Opcional)</label>
                <input
                  className="input"
                  value={enlaceDocumentacion}
                  onChange={(e) => setEnlaceDocumentacion(e.target.value)}
                  placeholder="https://docs.dentalfjl.pe/..."
                />
              </div>

              {/* Contenido detallado */}
              <div className="field full">
                <label>Changelog / Contenido Detallado *</label>
                <textarea
                  className="input"
                  rows={4}
                  value={contenidoDetallado}
                  onChange={(e) => setContenidoDetallado(e.target.value)}
                  placeholder="Detalla los cambios técnicos realizados, mejoras en base de datos o instrucciones para las clínicas clientes..."
                  required
                />
              </div>

              {/* Checkbox de Alcance Global */}
              <div className="field full">
                <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer' }}>
                  <input
                    type="checkbox"
                    checked={esGlobal}
                    onChange={(e) => setEsGlobal(e.target.checked)}
                    style={{ width: '16px', height: '16px', cursor: 'pointer' }}
                  />
                  <span style={{ fontSize: '13px', fontWeight: 600, color: 'var(--text)' }}>
                    Transmitir notificación a TODOS los Tenants / Clínicas suscritas a la plataforma
                  </span>
                </label>
              </div>
            </div>
          </div>

          <div className="modal-foot">
            <button type="button" className="btn" onClick={onClose}>
              Cancelar
            </button>
            <button type="submit" className="btn btn-primary" style={{ background: '#6366f1', borderColor: '#6366f1' }}>
              <Icon name="check" size="sm" />
              <span>Lanzar Comunicado a Clientes</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

