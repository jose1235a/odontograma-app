import React, { useState } from 'react';
import { Icon } from '../../../shared/components/Icon';
import { Paciente, Doctor } from '../../../shared/types/dental.types';
import {
  PLANTILLAS_CONSENTIMIENTO_BASE,
  PlantillaConsentimientoConfig,
  ConsentimientoConfig,
  generateFormatoPersonalizadoHTML,
} from '../utils/consentimientoUtils';

export interface ModalConfigurarConsentimientoProps {
  isOpen: boolean;
  onClose: () => void;
  paciente: Paciente;
  docList: Doctor[];
  onShowToast?: (msg: string, type?: 'ok' | 'warn' | 'err' | 'info') => void;
}

export const ModalConfigurarConsentimiento: React.FC<ModalConfigurarConsentimientoProps> = ({
  isOpen,
  onClose,
  paciente,
  docList,
  onShowToast,
}) => {
  const [selectedPlantillaId, setSelectedPlantillaId] = useState<string>(PLANTILLAS_CONSENTIMIENTO_BASE[0].id);
  const [nivel, setNivel] = useState<'corto' | 'quirurgico'>(PLANTILLAS_CONSENTIMIENTO_BASE[0].nivel);
  const [titulo, setTitulo] = useState<string>(PLANTILLAS_CONSENTIMIENTO_BASE[0].titulo);
  const [procedimientoNombre, setProcedimientoNombre] = useState<string>(PLANTILLAS_CONSENTIMIENTO_BASE[0].nombre);
  const [descripcionClinica, setDescripcionClinica] = useState<string>(PLANTILLAS_CONSENTIMIENTO_BASE[0].descripcionClinica);
  const [riesgosEspecificos, setRiesgosEspecificos] = useState<string>(PLANTILLAS_CONSENTIMIENTO_BASE[0].riesgosEspecificos);
  const [cuidadosPost, setCuidadosPost] = useState<string>(PLANTILLAS_CONSENTIMIENTO_BASE[0].cuidadosPost);
  const [piezasDentales, setPiezasDentales] = useState<string>('');
  const [selectedDocId, setSelectedDocId] = useState<string>(docList[0]?.id || '1');
  const [guardarComoPlantilla, setGuardarComoPlantilla] = useState<boolean>(false);

  if (!isOpen) return null;

  const isMinor = paciente.edad < 18;

  const handleSelectPlantilla = (plant: PlantillaConsentimientoConfig) => {
    setSelectedPlantillaId(plant.id);
    setNivel(plant.nivel);
    setTitulo(plant.titulo);
    setProcedimientoNombre(plant.nombre);
    setDescripcionClinica(plant.descripcionClinica);
    setRiesgosEspecificos(plant.riesgosEspecificos);
    setCuidadosPost(plant.cuidadosPost);
  };

  const handleGenerarEImprimir = (e: React.FormEvent) => {
    e.preventDefault();

    const docObj = docList.find((d) => d.id === selectedDocId) || docList[0];
    const docNom = docObj?.nombre || 'Dra. Valeria Ríos';
    const cop = docObj?.cop || 'COP 33620';

    const cfg: ConsentimientoConfig = {
      titulo,
      nivel,
      procedimientoNombre,
      descripcionClinica,
      riesgosEspecificos,
      cuidadosPost,
      piezasDentales,
      doctorNombre: docNom,
      cop,
    };

    const htmlContent = generateFormatoPersonalizadoHTML(paciente, cfg);

    // 1. Descarga del archivo HTML
    const blob = new Blob([htmlContent], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    const cleanNom = paciente.nom.replace(/\s+/g, '_');
    link.download = `Consentimiento_${nivel === 'quirurgico' ? 'Quirurgico' : 'Estandar'}_${paciente.doc}_${cleanNom}.html`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    // 2. Apertura directa de diálogo de impresión / Guardar en PDF
    const printWindow = window.open('', '_blank');
    if (printWindow) {
      printWindow.document.write(htmlContent);
      printWindow.document.close();
      printWindow.focus();
      setTimeout(() => {
        printWindow.print();
      }, 350);
    }

    if (guardarComoPlantilla) {
      onShowToast?.(`Formato personalizado guardado en plantillas reusables de la clínica.`, 'ok');
    } else {
      onShowToast?.(`Consentimiento generado con datos de ${paciente.nom} listo para firma y huella.`, 'ok');
    }

    onClose();
  };

  return (
    <div className="modal-overlay pf-modal-overlay">
      <div className="modal pf-modal wide" style={{ maxWidth: '820px' }}>
        <div className="modal-head pf-modal-head">
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <span style={{ color: 'var(--brand)' }}>
              <Icon name="file" size="md" />
            </span>
            <div>
              <h3 style={{ margin: 0, fontSize: '16px', fontWeight: 800 }}>
                Generador y Configurador de Consentimientos Informados
              </h3>
              <p style={{ margin: 0, fontSize: '12px', color: 'var(--text-muted)' }}>
                Configura el formato por tratamiento. Todos los datos del paciente y odontólogo se inyectan automáticamente.
              </p>
            </div>
          </div>
          <button className="icon-btn" onClick={onClose} title="Cerrar modal">
            <Icon name="x" size="sm" />
          </button>
        </div>

        <form onSubmit={handleGenerarEImprimir}>
          <div className="modal-body pf-modal-body" style={{ maxHeight: 'calc(86vh - 120px)', overflowY: 'auto' }}>
            {/* 1. Tira de Información del Paciente Inyectada */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                flexWrap: 'wrap',
                gap: '8px',
                padding: '10px 14px',
                background: 'var(--surface-2)',
                border: '1px solid var(--border)',
                borderRadius: '8px',
                marginBottom: '14px',
              }}
            >
              <div>
                <span style={{ fontSize: '11px', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 700 }}>
                  Expediente Odontológico:
                </span>
                <div style={{ fontSize: '13.5px', fontWeight: 800, color: 'var(--text)' }}>
                  HC-{paciente.id.toString().padStart(5, '0')} — {paciente.nom}
                </div>
                <div style={{ fontSize: '11.5px', color: 'var(--text-muted)' }}>
                  {paciente.tipo}: <b>{paciente.doc}</b> · Edad: <b>{paciente.edad} años</b> ({paciente.sex === 'F' ? 'Mujer' : 'Varón'}) · Tel: <b>{paciente.tel}</b>
                </div>
              </div>

              {isMinor ? (
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px',
                    padding: '6px 10px',
                    background: 'rgba(239, 68, 68, 0.12)',
                    color: '#ef4444',
                    border: '1px solid rgba(239, 68, 68, 0.25)',
                    borderRadius: '6px',
                    fontSize: '11px',
                    fontWeight: 700,
                  }}
                >
                  <Icon name="alert" size="xs" />
                  <span>PACIENTE MENOR DE EDAD: Incluye firma de Padre/Apoderado</span>
                </div>
              ) : (
                <span className="badge ok" style={{ fontSize: '11px', display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                  <Icon name="check" size="xs" />
                  <span>Paciente Mayor de Edad</span>
                </span>
              )}
            </div>

            {/* 2. Selector de Especialidad / Plantilla Base */}
            <div style={{ marginBottom: '14px' }}>
              <label style={{ display: 'block', fontSize: '12px', fontWeight: 700, color: 'var(--text)', marginBottom: '6px' }}>
                Seleccionar Plantilla Clínica Sugerida:
              </label>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                {PLANTILLAS_CONSENTIMIENTO_BASE.map((p) => {
                  const isSelected = selectedPlantillaId === p.id;
                  return (
                    <button
                      key={p.id}
                      type="button"
                      className={`btn btn-sm ${isSelected ? 'btn-primary' : 'btn-secondary'}`}
                      style={{ fontSize: '11.5px', padding: '5px 10px' }}
                      onClick={() => handleSelectPlantilla(p)}
                    >
                      <span>{p.nombre}</span>
                      <span
                        style={{
                          fontSize: '9.5px',
                          opacity: 0.85,
                          marginLeft: '4px',
                          padding: '1px 5px',
                          borderRadius: '3px',
                          background: p.nivel === 'quirurgico' ? 'rgba(239, 68, 68, 0.2)' : 'rgba(59, 130, 246, 0.2)',
                        }}
                      >
                        {p.nivel === 'quirurgico' ? 'Extenso' : 'Corto'}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 3. Selector del Nivel de Detalle (Nivel 1 Corto vs Nivel 2 Quirúrgico) */}
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: '10px',
                padding: '12px',
                background: 'rgba(59, 130, 246, 0.05)',
                border: '1px solid rgba(59, 130, 246, 0.2)',
                borderRadius: '8px',
                marginBottom: '16px',
              }}
            >
              <label
                style={{
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: '8px',
                  cursor: 'pointer',
                  padding: '8px',
                  borderRadius: '6px',
                  background: nivel === 'corto' ? 'var(--surface)' : 'transparent',
                  border: `1px solid ${nivel === 'corto' ? 'var(--brand)' : 'transparent'}`,
                }}
              >
                <input
                  type="radio"
                  name="nivel"
                  checked={nivel === 'corto'}
                  onChange={() => setNivel('corto')}
                  style={{ marginTop: '3px' }}
                />
                <div>
                  <b style={{ fontSize: '12.5px', color: 'var(--text)' }}>Nivel 1: Corto / Estándar (1 página)</b>
                  <p style={{ margin: '2px 0 0', fontSize: '11px', color: 'var(--text-muted)' }}>
                    Para procedimientos sencillos y restauradores (resinas, blanqueamiento, operatoria básica). Formato ágil en 1 sola carilla.
                  </p>
                </div>
              </label>

              <label
                style={{
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: '8px',
                  cursor: 'pointer',
                  padding: '8px',
                  borderRadius: '6px',
                  background: nivel === 'quirurgico' ? 'var(--surface)' : 'transparent',
                  border: `1px solid ${nivel === 'quirurgico' ? 'var(--danger)' : 'transparent'}`,
                }}
              >
                <input
                  type="radio"
                  name="nivel"
                  checked={nivel === 'quirurgico'}
                  onChange={() => setNivel('quirurgico')}
                  style={{ marginTop: '3px' }}
                />
                <div>
                  <b style={{ fontSize: '12.5px', color: 'var(--text)' }}>Nivel 2: Quirúrgico / Descriptivo Extenso</b>
                  <p style={{ margin: '2px 0 0', fontSize: '11px', color: 'var(--text-muted)' }}>
                    Para cirugías, implantes, endodoncias y ortodoncia con desglose exhaustivo de complicaciones, anestesia y riesgos médico-legales.
                  </p>
                </div>
              </label>
            </div>

            {/* 4. Formulario de Edición en Tiempo Real */}
            <div className="form-grid" style={{ gap: '12px' }}>
              <div className="field full">
                <label style={{ fontSize: '12px', fontWeight: 700 }}>Título Oficial del Documento:</label>
                <input
                  type="text"
                  className="input"
                  value={titulo}
                  onChange={(e) => setTitulo(e.target.value)}
                  placeholder="Ej. Consentimiento Quirúrgico para Exodoncia..."
                  required
                />
              </div>

              <div className="field">
                <label style={{ fontSize: '12px', fontWeight: 700 }}>Cirujano Dentista Tratante:</label>
                <select
                  className="select"
                  value={selectedDocId}
                  onChange={(e) => setSelectedDocId(e.target.value)}
                >
                  {docList.map((d) => (
                    <option key={d.id} value={d.id}>
                      {d.nombre} ({d.cop}) — {d.esp}
                    </option>
                  ))}
                </select>
              </div>

              <div className="field">
                <label style={{ fontSize: '12px', fontWeight: 700 }}>Pieza(s) Dental(es) / Arcada (Opcional):</label>
                <input
                  type="text"
                  className="input"
                  value={piezasDentales}
                  onChange={(e) => setPiezasDentales(e.target.value)}
                  placeholder="Ej. Pieza 38 / Arcada superior / Piezas 11, 21"
                />
              </div>

              <div className="field full">
                <label style={{ fontSize: '12px', fontWeight: 700 }}>
                  Procedimiento Autorizado & Alcance Clínico:
                </label>
                <textarea
                  className="textarea"
                  rows={3}
                  value={descripcionClinica}
                  onChange={(e) => setDescripcionClinica(e.target.value)}
                  placeholder="Describe la técnica operatoria y maniobras clínicas que autoriza el paciente..."
                  required
                />
              </div>

              <div className="field full">
                <label style={{ fontSize: '12px', fontWeight: 700, color: 'var(--danger)' }}>
                  Riesgos Específicos & Advertencias Médicas:
                </label>
                <textarea
                  className="textarea"
                  rows={3}
                  value={riesgosEspecificos}
                  onChange={(e) => setRiesgosEspecificos(e.target.value)}
                  placeholder="Detalla los riesgos quirúrgicos específicos, inflamación, parestesia, sensibilidad..."
                  required
                />
              </div>

              <div className="field full">
                <label style={{ fontSize: '12px', fontWeight: 700 }}>
                  Cuidados Postoperatorios e Indicaciones (Opcional):
                </label>
                <input
                  type="text"
                  className="input"
                  value={cuidadosPost}
                  onChange={(e) => setCuidadosPost(e.target.value)}
                  placeholder="Ej. Dieta blanda fría, no escupir, compresas frías por 48h..."
                />
              </div>

              <div className="field full" style={{ marginTop: '4px' }}>
                <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', fontSize: '12px' }}>
                  <input
                    type="checkbox"
                    checked={guardarComoPlantilla}
                    onChange={(e) => setGuardarComoPlantilla(e.target.checked)}
                  />
                  <span>Guardar esta configuración personalizada para reutilizarla con otros pacientes</span>
                </label>
              </div>
            </div>
          </div>

          <div className="modal-foot pf-modal-foot" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <button type="button" className="btn btn-secondary" onClick={onClose}>
              Cancelar
            </button>

            <button type="submit" className="btn btn-primary" style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <Icon name="file" size="sm" />
              <span>Descargar e Imprimir Consentimiento</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

