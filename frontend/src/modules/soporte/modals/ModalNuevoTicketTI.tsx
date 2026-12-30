import React from 'react';
import { Icon } from '../../../shared/components/Icon';
import { TicketSoporte } from '../types/soporte.types';

interface ModalNuevoTicketTIProps {
  isOpen: boolean;
  onClose: () => void;
  formTiData: {
    asunto: string;
    categoria: TicketSoporte['categoria'];
    prioridad: TicketSoporte['prioridad'];
    detalle: string;
  };
  setFormTiData: React.Dispatch<
    React.SetStateAction<{
      asunto: string;
      categoria: TicketSoporte['categoria'];
      prioridad: TicketSoporte['prioridad'];
      detalle: string;
    }>
  >;
  onSubmitTicketTI: (e: React.FormEvent) => void;
}

export const ModalNuevoTicketTI: React.FC<ModalNuevoTicketTIProps> = ({
  isOpen,
  onClose,
  formTiData,
  setFormTiData,
  onSubmitTicketTI,
}) => {
  if (!isOpen) return null;

  return (
    <div className="modal-overlay">
      <div className="modal" style={{ maxWidth: '600px' }}>
        <div className="modal-head">
          <h3>
            <Icon name="headset" />
            <span>Nuevo Ticket de Soporte TI — Dental FJL</span>
          </h3>
          <button className="act" onClick={onClose} title="Cerrar modal">
            <Icon name="x" size="sm" />
          </button>
        </div>
        <form onSubmit={onSubmitTicketTI}>
          <div className="modal-body">
            <div className="form-grid">
              <div className="field full">
                <label>Asunto del Requerimiento o Incidencia Técnica:</label>
                <input
                  className="input"
                  placeholder="Ej. Error al guardar presupuesto en Box 2 o consulta de respaldo"
                  value={formTiData.asunto}
                  onChange={(e) => setFormTiData({ ...formTiData, asunto: e.target.value })}
                  required
                />
              </div>

              <div className="field">
                <label>Módulo / Área del Sistema:</label>
                <select
                  className="select"
                  value={formTiData.categoria}
                  onChange={(e) =>
                    setFormTiData({
                      ...formTiData,
                      categoria: e.target.value as TicketSoporte['categoria'],
                    })
                  }
                >
                  <option value="Sistema / Software">Sistema / Plataforma Web</option>
                  <option value="Agenda">Agenda y Programación de Citas</option>
                  <option value="Odontograma">Odontograma Digital y Ficha Clínica</option>
                  <option value="Caja y Facturación">Caja y Facturación Interna</option>
                  <option value="Hardware / Impresoras">Hardware / Impresoras Térmicas</option>
                  <option value="Acceso y Cuentas">Usuarios, Roles y Permisos</option>
                  <option value="Base de Datos">Base de Datos y Respaldos Cloud</option>
                </select>
              </div>

              <div className="field">
                <label>Nivel de Severidad / Prioridad:</label>
                <select
                  className="select"
                  value={formTiData.prioridad}
                  onChange={(e) =>
                    setFormTiData({
                      ...formTiData,
                      prioridad: e.target.value as TicketSoporte['prioridad'],
                    })
                  }
                >
                  <option value="Baja">Baja (Consulta general / duda operativa)</option>
                  <option value="Media">Media (Atención estándar)</option>
                  <option value="Alta">Alta (Afecta operaciones de la clínica)</option>
                  <option value="Crítica">Crítica (Bloqueo total o caída de sede)</option>
                </select>
              </div>

              <div className="field full">
                <label>Descripción detallada de la incidencia técnica:</label>
                <textarea
                  className="textarea"
                  rows={4}
                  placeholder="Indica qué ocurrió, qué mensaje o código de error visualizaste, qué usuario lo intentó y los pasos para reproducirlo..."
                  value={formTiData.detalle}
                  onChange={(e) => setFormTiData({ ...formTiData, detalle: e.target.value })}
                  required
                />
              </div>
            </div>
          </div>
          <div className="modal-foot">
            <button type="button" className="btn btn-secondary" onClick={onClose}>
              Cancelar
            </button>
            <button type="submit" className="btn btn-primary">
              <Icon name="check" size="sm" />
              <span>Enviar Ticket a Soporte TI</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
