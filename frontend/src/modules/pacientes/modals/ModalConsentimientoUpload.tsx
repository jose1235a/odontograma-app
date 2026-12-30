import React from 'react';
import { Icon } from '../../../shared/components/Icon';
import { Doctor } from '../../../shared/types/dental.types';
import { PlantillaConsentimiento } from '../types/fichaPaciente.types';

export interface ModalConsentimientoUploadProps {
  isOpen: boolean;
  onClose: () => void;
  plantillas: PlantillaConsentimiento[];
  titulo: string;
  setTitulo: (t: string) => void;
  desc: string;
  setDesc: (d: string) => void;
  doctor: string;
  setDoctor: (d: string) => void;
  docList: Doctor[];
  fecha: string;
  setFecha: (f: string) => void;
  file: File | null;
  filePreview: string | null;
  fileName: string;
  tipo: 'pdf' | 'foto';
  huella: boolean;
  setHuella: (h: boolean) => void;
  fileInputRef: React.RefObject<HTMLInputElement | null>;
  onFileUpload: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onSubmit: (e: React.FormEvent) => void;
}

export const ModalConsentimientoUpload: React.FC<ModalConsentimientoUploadProps> = ({
  isOpen,
  onClose,
  plantillas,
  titulo,
  setTitulo,
  desc,
  setDesc,
  doctor,
  setDoctor,
  docList,
  fecha,
  setFecha,
  file,
  filePreview,
  fileName,
  tipo,
  huella,
  setHuella,
  fileInputRef,
  onFileUpload,
  onSubmit,
}) => {
  if (!isOpen) return null;

  return (
    <div className="modal-overlay">
      <div className="modal" style={{ maxWidth: '680px', width: '95%' }}>
        <div className="modal-head">
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div
              style={{
                width: '36px',
                height: '36px',
                borderRadius: '10px',
                background: 'rgba(16, 185, 129, 0.12)',
                color: '#10b981',
                display: 'grid',
                placeItems: 'center',
              }}
            >
              <Icon name="upload" size="md" />
            </div>
            <div>
              <h3 style={{ margin: 0, fontSize: '16px', fontWeight: 700 }}>
                Subir Consentimiento Escaneado o Foto
              </h3>
              <span className="sub" style={{ fontSize: '12px' }}>
                Documento firmado físicamente con rúbrica autógrafa y huella dactilar · Ley N° 26842
              </span>
            </div>
          </div>
          <button
            type="button"
            className="icon-btn"
            onClick={onClose}
            aria-label="Cerrar modal"
          >
            <Icon name="x" size="sm" />
          </button>
        </div>

        <form onSubmit={onSubmit}>
          <div className="modal-body" style={{ maxHeight: '72vh', overflowY: 'auto' }}>
            <div className="form-grid">
              <div className="field full">
                <label style={{ fontSize: '12px', fontWeight: 600 }}>
                  Plantilla / Procedimiento Clínico:
                </label>
                <select
                  className="select"
                  onChange={(e) => {
                    const idx = Number(e.target.value);
                    if (idx >= 0 && plantillas[idx]) {
                      setTitulo(plantillas[idx].titulo);
                      setDesc(plantillas[idx].desc);
                    }
                  }}
                  defaultValue="0"
                >
                  {plantillas.map((p, idx) => (
                    <option key={idx} value={idx}>
                      {p.titulo}
                    </option>
                  ))}
                </select>
              </div>

              <div className="field full">
                <label style={{ fontSize: '12px', fontWeight: 600 }}>
                  Título del Procedimiento Médico-Legal *
                </label>
                <input
                  className="input"
                  value={titulo}
                  onChange={(e) => setTitulo(e.target.value)}
                  placeholder="Ej. Consentimiento para Cirugía y Procedimientos Periodontales"
                  required
                />
              </div>

              <div className="field full">
                <label style={{ fontSize: '12px', fontWeight: 600 }}>
                  Alcance Clínico y Riesgos Informados *
                </label>
                <textarea
                  className="input"
                  rows={2}
                  style={{ resize: 'vertical' }}
                  value={desc}
                  onChange={(e) => setDesc(e.target.value)}
                  placeholder="Describe el procedimiento que se autoriza..."
                  required
                />
              </div>

              <div className="field">
                <label style={{ fontSize: '12px', fontWeight: 600 }}>
                  Odontólogo Responsable
                </label>
                <select
                  className="select"
                  value={doctor}
                  onChange={(e) => setDoctor(e.target.value)}
                >
                  {docList.map((d) => (
                    <option key={d.id} value={`${d.nombre} (${d.cop})`}>
                      {d.nombre} ({d.cop})
                    </option>
                  ))}
                </select>
              </div>

              <div className="field">
                <label style={{ fontSize: '12px', fontWeight: 600 }}>
                  Fecha de Firma Física *
                </label>
                <input
                  type="date"
                  className="input"
                  value={fecha}
                  onChange={(e) => setFecha(e.target.value)}
                  required
                />
              </div>

              {/* ZONA DE CARGA DE ARCHIVO ESCANEADO O FOTOGRAFÍA */}
              <div className="field full" style={{ marginTop: '4px' }}>
                <label style={{ fontSize: '12px', fontWeight: 600, display: 'flex', alignItems: 'space-between', justifyContent: 'space-between' }}>
                  <span>Adjuntar Escaneo Oficial (PDF) o Fotografía del Documento *</span>
                  <span style={{ fontSize: '11px', color: 'var(--text-muted)' }}>Firma manuscrita y huella dactilar requeridas</span>
                </label>

                <input
                  type="file"
                  ref={fileInputRef}
                  accept=".pdf,image/*"
                  style={{ display: 'none' }}
                  onChange={onFileUpload}
                />

                {!file && !fileName ? (
                  <div
                    className="consent-dropzone"
                    onClick={() => fileInputRef.current?.click()}
                    title="Haz clic para seleccionar el archivo escaneado o foto"
                  >
                    <div
                      style={{
                        width: '44px',
                        height: '44px',
                        borderRadius: '50%',
                        background: 'rgba(37, 99, 235, 0.1)',
                        color: 'var(--primary)',
                        display: 'grid',
                        placeItems: 'center',
                      }}
                    >
                      <Icon name="upload" size="md" />
                    </div>
                    <b style={{ fontSize: '13px', color: 'var(--text)' }}>
                      Haz clic aquí para seleccionar el archivo escaneado o foto
                    </b>
                    <span style={{ fontSize: '11.5px', color: 'var(--text-muted)' }}>
                      Soporta documentos PDF escaneados o fotos claras desde tu móvil/cámara (JPG, PNG)
                    </span>
                    <div style={{ display: 'flex', gap: '8px', marginTop: '4px' }}>
                      <span className="badge" style={{ fontSize: '10.5px' }}>PDF Escaneado</span>
                      <span className="badge" style={{ fontSize: '10.5px' }}>Fotografía Documental</span>
                    </div>
                  </div>
                ) : (
                  <div className="consent-file-preview-card">
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                      {filePreview ? (
                        <img
                          src={filePreview}
                          alt="Previsualización"
                          style={{ width: '48px', height: '48px', objectFit: 'cover', borderRadius: '6px', border: '1px solid var(--border)' }}
                        />
                      ) : (
                        <div
                          style={{
                            width: '44px',
                            height: '44px',
                            borderRadius: '8px',
                            background: 'rgba(239, 68, 68, 0.1)',
                            color: '#ef4444',
                            display: 'grid',
                            placeItems: 'center',
                          }}
                        >
                          <Icon name="file" size="md" />
                        </div>
                      )}
                      <div>
                        <b style={{ display: 'block', fontSize: '13px', color: 'var(--text)' }}>
                          {fileName}
                        </b>
                        <span style={{ fontSize: '11.5px', color: 'var(--text-muted)' }}>
                          {file ? `${(file.size / 1024 / 1024).toFixed(2)} MB · ` : ''}
                          {tipo === 'foto' ? 'Fotografía de documento cargada' : 'Documento PDF escaneado'}
                        </span>
                      </div>
                    </div>
                    <button
                      type="button"
                      className="btn btn-secondary btn-sm"
                      onClick={() => fileInputRef.current?.click()}
                      title="Cambiar archivo adjunto"
                    >
                      Cambiar
                    </button>
                  </div>
                )}
              </div>

              {/* Declaración Jurada Médico-Legal */}
              <div className="field full" style={{ marginTop: '6px' }}>
                <label
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '10px',
                    padding: '12px 14px',
                    borderRadius: '10px',
                    background: 'rgba(16, 185, 129, 0.08)',
                    border: '1px solid rgba(16, 185, 129, 0.3)',
                    cursor: 'pointer',
                  }}
                >
                  <input
                    type="checkbox"
                    checked={huella}
                    onChange={(e) => setHuella(e.target.checked)}
                    style={{ cursor: 'pointer', width: '18px', height: '18px' }}
                    required
                  />
                  <div>
                    <b style={{ display: 'block', fontSize: '12.5px', color: 'var(--text)' }}>
                      Certificación de Firma Manuscrita y Huella Dactilar (NTS N° 139-MINSA)
                    </b>
                    <span style={{ fontSize: '11.5px', color: 'var(--text-muted)' }}>
                      Certifico que el documento físico adjunto cuenta con la rúbrica autógrafa y la impresión dactilar del paciente o su apoderado.
                    </span>
                  </div>
                </label>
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
              <Icon name="check" size="sm" />
              <span>Archivar Consentimiento Escaneado</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

