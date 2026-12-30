import React, { useState, useMemo } from 'react';
import { Icon } from '../../../shared/components/Icon';
import { CaraDental } from '../../../shared/types/dental.types';
import {
  CLINICAL_TOOLS,
  FACE_FULL_NAMES,
  OdontoAuditItem,
  TOOTH_NAMES,
} from '../types/odontograma.types';
import { AppliedTreatmentItem } from '../components/ToothAppliedConditionsList';
import { SelectedToothInfo } from '../components/ToothSvgPreview';
import { getFaceConditions } from '../helpers/odontogramaSvgHelpers';

interface ModalToothHistoryProps {
  isOpen: boolean;
  onClose: () => void;
  selectedTooth: number;
  appliedTreatmentsList?: AppliedTreatmentItem[];
  toothLogs?: OdontoAuditItem[];
  selectedToothInfo?: SelectedToothInfo;
}

export const ModalToothHistory: React.FC<ModalToothHistoryProps> = ({
  isOpen,
  onClose,
  selectedTooth,
  appliedTreatmentsList = [],
  toothLogs = [],
  selectedToothInfo,
}) => {
  const [activeFilter, setActiveFilter] = useState<'todos' | 'tratamientos' | 'limpiezas'>('todos');

  if (!isOpen) return null;

  const treatments = Array.isArray(appliedTreatmentsList) ? appliedTreatmentsList : [];
  const logs = Array.isArray(toothLogs) ? toothLogs : [];
  const toothName = TOOTH_NAMES[selectedTooth] || `Pieza Dental #${selectedTooth}`;

  // Helper para extraer color y badge oficial del procedimiento
  const getToolMetadata = (tipo: string, accion?: string) => {
    const isClean =
      tipo === 'borrar' ||
      tipo === 'sano' ||
      accion === 'Eliminación' ||
      accion === 'Cara Limpiada' ||
      (accion && accion.toLowerCase().includes('limpi'));

    if (isClean) {
      return {
        label: tipo === 'sano' ? 'Restablecido a Sano' : 'Cara Limpiada / Sano',
        color: '#10b981',
        isClean: true,
        actionLabel: 'Cara Limpiada',
        badgeBg: 'rgba(16, 185, 129, 0.12)',
        badgeBorder: 'rgba(16, 185, 129, 0.35)',
        badgeColor: '#10b981',
      };
    }

    const tool = CLINICAL_TOOLS.find((t) => t.id === tipo);
    if (tool) {
      return {
        label: tool.label,
        color: tool.color,
        isClean: false,
        actionLabel: tipo === 'caries' ? 'Diagnóstico Clínico' : 'Tratamiento Realizado',
        badgeBg: `${tool.color}1a`,
        badgeBorder: `${tool.color}55`,
        badgeColor: tool.color,
      };
    }

    return {
      label: tipo,
      color: '#3b82f6',
      isClean: false,
      actionLabel: accion || 'Intervención',
      badgeBg: 'rgba(59, 130, 246, 0.12)',
      badgeBorder: 'rgba(59, 130, 246, 0.35)',
      badgeColor: '#3b82f6',
    };
  };

  // Filtrado de la trazabilidad cronológica
  const filteredLogs = useMemo(() => {
    if (activeFilter === 'tratamientos') {
      return logs.filter((l) => {
        const meta = getToolMetadata(l.tipo, l.accion);
        return !meta.isClean;
      });
    }
    if (activeFilter === 'limpiezas') {
      return logs.filter((l) => {
        const meta = getToolMetadata(l.tipo, l.accion);
        return meta.isClean;
      });
    }
    return logs;
  }, [logs, activeFilter]);

  const cleanLogsCount = useMemo(() => {
    return logs.filter((l) => getToolMetadata(l.tipo, l.accion).isClean).length;
  }, [logs]);

  const treatmentLogsCount = logs.length - cleanLogsCount;

  // Caras anatómicas de esta pieza dental
  const isUpper =
    selectedToothInfo?.isUpper ??
    ((selectedTooth >= 11 && selectedTooth <= 28) || (selectedTooth >= 51 && selectedTooth <= 65));

  const facesConfig: { key: CaraDental; label: string }[] = [
    { key: 'O', label: 'Oclusal / Incisal' },
    { key: isUpper ? 'V' : 'V', label: 'Vestibular' },
    { key: isUpper ? 'P' : 'L', label: isUpper ? 'Palatino' : 'Lingual' },
    { key: 'M', label: 'Mesial' },
    { key: 'D', label: 'Distal' },
  ];

  const currentFaces = selectedToothInfo?.faces || {};

  return (
    <div
      className="modal-overlay odo-modal-overlay-lowered"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      style={{
        alignItems: 'flex-start',
        paddingTop: '80px',
        paddingBottom: '32px',
        overflowY: 'auto',
      }}
    >
      <div
        className="modal odo-tooth-history-modal"
        role="dialog"
        aria-modal="true"
        style={{
          maxWidth: '680px',
          width: '94%',
          maxHeight: 'calc(100vh - 110px)',
          margin: '0 auto',
          boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.65)',
        }}
      >
        {/* Cabecera del Modal */}
        <div className="modal-head" style={{ padding: '14px 20px', borderBottom: '1px solid var(--border)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <span
              className="odo-table-tooth-badge"
              style={{
                fontSize: '15px',
                fontWeight: 800,
                padding: '6px 12px',
                borderRadius: '8px',
                background: 'rgba(59, 130, 246, 0.15)',
                color: 'var(--primary)',
                border: '1px solid rgba(59, 130, 246, 0.3)',
              }}
            >
              #{selectedTooth}
            </span>
            <div>
              <h3 style={{ margin: 0, fontSize: '15px', fontWeight: 800 }}>
                Historial de Diente #{selectedTooth}
              </h3>
              <span style={{ fontSize: '12px', color: 'var(--text-muted)', fontWeight: 500 }}>
                {toothName} {selectedToothInfo ? `• ${selectedToothInfo.archName}` : ''}
              </span>
            </div>
          </div>
          <button
            type="button"
            className="icon-btn"
            onClick={onClose}
            aria-label="Cerrar modal"
            style={{ width: '32px', height: '32px' }}
          >
            <Icon name="x" size="sm" />
          </button>
        </div>

        {/* Cuerpo del Modal */}
        <div
          className="modal-body"
          style={{ maxHeight: '68vh', overflowY: 'auto', padding: '16px 20px', display: 'flex', flexDirection: 'column', gap: '16px' }}
        >
          {/* SECCIÓN 1: ESTADO CLÍNICO CARA POR CARA (¿QUÉ CARAS ESTÁN LIMPIAS Y CUÁLES CON PROCEDIMIENTO?) */}
          <div
            style={{
              padding: '14px 16px',
              background: 'var(--surface-2)',
              borderRadius: '10px',
              border: '1px solid var(--border)',
            }}
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                marginBottom: '10px',
              }}
            >
              <span style={{ fontSize: '11.5px', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.6px', color: 'var(--text-muted)' }}>
                Estado Actual por Caras Dentales
              </span>
              <span
                className="badge"
                style={{
                  fontSize: '11px',
                  fontWeight: 700,
                  background: treatments.length > 0 ? 'rgba(59, 130, 246, 0.15)' : 'rgba(16, 185, 129, 0.15)',
                  color: treatments.length > 0 ? 'var(--primary)' : 'var(--ok)',
                }}
              >
                {treatments.length > 0 ? `${treatments.length} procedimiento(s) activo(s)` : 'Pieza 100% Sana'}
              </span>
            </div>

            {/* Cuadrícula de Caras Dentales con su estado Limpia vs Tratamiento */}
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(115px, 1fr))',
                gap: '8px',
              }}
            >
              {facesConfig.map((face) => {
                const faceCondRaw = currentFaces[face.key];
                const condList = faceCondRaw ? getFaceConditions(faceCondRaw) : [];
                const isClean = condList.length === 0;

                return (
                  <div
                    key={face.key}
                    style={{
                      padding: '8px 10px',
                      borderRadius: '8px',
                      background: 'var(--surface)',
                      border: `1px solid ${isClean ? 'var(--border)' : 'var(--primary)'}`,
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '4px',
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                      <span style={{ fontSize: '12px', fontWeight: 800, color: 'var(--primary)' }}>
                        Cara {face.key}
                      </span>
                      <span style={{ fontSize: '10px', color: 'var(--text-muted)', fontWeight: 600 }}>
                        {face.label}
                      </span>
                    </div>

                    {isClean ? (
                      <span
                        style={{
                          fontSize: '11px',
                          fontWeight: 700,
                          color: 'var(--ok, #10b981)',
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '4px',
                          marginTop: '2px',
                        }}
                      >
                        <span
                          style={{
                            width: '6px',
                            height: '6px',
                            borderRadius: '50%',
                            background: 'var(--ok, #10b981)',
                          }}
                        />
                        Limpia / Sana
                      </span>
                    ) : (
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '3px', marginTop: '2px' }}>
                        {condList.map((cond, i) => {
                          const meta = getToolMetadata(cond);
                          return (
                            <span
                              key={i}
                              style={{
                                fontSize: '10.5px',
                                fontWeight: 700,
                                color: meta.color,
                                display: 'inline-flex',
                                alignItems: 'center',
                                gap: '4px',
                              }}
                            >
                              <span
                                style={{
                                  width: '6px',
                                  height: '6px',
                                  borderRadius: '50%',
                                  background: meta.color,
                                }}
                              />
                              {meta.label}
                            </span>
                          );
                        })}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Condición de pieza completa si existe (Corona, Endodoncia, Implante) */}
            {selectedToothInfo?.whole && (
              <div
                style={{
                  marginTop: '10px',
                  padding: '8px 12px',
                  borderRadius: '6px',
                  background: 'var(--surface)',
                  border: '1px solid var(--border)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  fontSize: '11.5px',
                  fontWeight: 700,
                }}
              >
                <Icon name="layers" size="xs" style={{ color: 'var(--primary)' }} />
                <span>Afección de Pieza Completa:</span>
                <span
                  className="badge"
                  style={{
                    backgroundColor: getToolMetadata(selectedToothInfo.whole).color,
                    color: '#ffffff',
                    fontSize: '11px',
                    fontWeight: 700,
                  }}
                >
                  {getToolMetadata(selectedToothInfo.whole).label}
                </span>
              </div>
            )}
          </div>

          {/* SECCIÓN 2: TRAZABILIDAD DE PROCEDIMIENTOS E INTERVENCIONES */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                flexWrap: 'wrap',
                gap: '8px',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '12.5px', fontWeight: 800, color: 'var(--text)' }}>
                <Icon name="clock" size="xs" style={{ color: 'var(--primary)' }} />
                <span>Trazabilidad de Tratamientos e Intervenciones</span>
              </div>

              {/* Filtros rápidos: Todos, Tratamientos, Caras Limpiadas */}
              <div
                style={{
                  display: 'flex',
                  gap: '4px',
                  background: 'var(--surface-2)',
                  padding: '3px',
                  borderRadius: '6px',
                  border: '1px solid var(--border)',
                }}
              >
                <button
                  type="button"
                  onClick={() => setActiveFilter('todos')}
                  style={{
                    background: activeFilter === 'todos' ? 'var(--surface)' : 'transparent',
                    border: 'none',
                    borderRadius: '4px',
                    padding: '3px 8px',
                    fontSize: '11px',
                    fontWeight: 700,
                    color: activeFilter === 'todos' ? 'var(--primary)' : 'var(--text-muted)',
                    cursor: 'pointer',
                    boxShadow: activeFilter === 'todos' ? '0 1px 3px rgba(0,0,0,0.1)' : 'none',
                  }}
                >
                  Todos ({logs.length})
                </button>
                <button
                  type="button"
                  onClick={() => setActiveFilter('tratamientos')}
                  style={{
                    background: activeFilter === 'tratamientos' ? 'var(--surface)' : 'transparent',
                    border: 'none',
                    borderRadius: '4px',
                    padding: '3px 8px',
                    fontSize: '11px',
                    fontWeight: 700,
                    color: activeFilter === 'tratamientos' ? 'var(--primary)' : 'var(--text-muted)',
                    cursor: 'pointer',
                    boxShadow: activeFilter === 'tratamientos' ? '0 1px 3px rgba(0,0,0,0.1)' : 'none',
                  }}
                >
                  Tratamientos ({treatmentLogsCount})
                </button>
                <button
                  type="button"
                  onClick={() => setActiveFilter('limpiezas')}
                  style={{
                    background: activeFilter === 'limpiezas' ? 'var(--surface)' : 'transparent',
                    border: 'none',
                    borderRadius: '4px',
                    padding: '3px 8px',
                    fontSize: '11px',
                    fontWeight: 700,
                    color: activeFilter === 'limpiezas' ? 'var(--ok)' : 'var(--text-muted)',
                    cursor: 'pointer',
                    boxShadow: activeFilter === 'limpiezas' ? '0 1px 3px rgba(0,0,0,0.1)' : 'none',
                  }}
                >
                  Limpiezas ({cleanLogsCount})
                </button>
              </div>
            </div>

            {/* Listado de tarjetas de trazabilidad */}
            {filteredLogs.length > 0 ? (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {filteredLogs.map((log) => {
                  const meta = getToolMetadata(log.tipo, log.accion);
                  const isCleanEvent = meta.isClean;

                  return (
                    <div
                      key={log.id}
                      style={{
                        padding: '12px 14px',
                        borderRadius: '8px',
                        border: '1px solid var(--border)',
                        borderLeft: `4px solid ${meta.color}`,
                        background: 'var(--surface)',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '6px',
                        transition: 'transform 0.15s ease',
                      }}
                    >
                      <div
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          flexWrap: 'wrap',
                          gap: '6px',
                        }}
                      >
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                          {/* Badge de Acción */}
                          <span
                            style={{
                              fontSize: '10.5px',
                              fontWeight: 800,
                              padding: '2px 7px',
                              borderRadius: '4px',
                              background: isCleanEvent ? 'rgba(16, 185, 129, 0.15)' : 'var(--surface-2)',
                              color: isCleanEvent ? 'var(--ok, #10b981)' : 'var(--text)',
                              border: `1px solid ${isCleanEvent ? 'rgba(16, 185, 129, 0.35)' : 'var(--border)'}`,
                              display: 'inline-flex',
                              alignItems: 'center',
                              gap: '4px',
                            }}
                          >
                            <Icon name={isCleanEvent ? 'check' : 'layers'} size="xs" />
                            <span>{meta.actionLabel}</span>
                          </span>

                          {/* Procedimiento Clínico con su Color Oficial */}
                          <span
                            style={{
                              fontSize: '11px',
                              fontWeight: 800,
                              padding: '2px 8px',
                              borderRadius: '4px',
                              background: meta.badgeBg,
                              color: meta.badgeColor,
                              border: `1px solid ${meta.badgeBorder}`,
                              display: 'inline-flex',
                              alignItems: 'center',
                              gap: '5px',
                            }}
                          >
                            <span
                              style={{
                                width: '8px',
                                height: '8px',
                                borderRadius: '50%',
                                backgroundColor: meta.color,
                                display: 'inline-block',
                              }}
                            />
                            <span>{meta.label}</span>
                          </span>
                        </div>

                        {/* Fecha y Hora */}
                        <span style={{ fontSize: '11px', color: 'var(--text-muted)', fontWeight: 600 }}>
                          {log.fecha} • {log.hora}
                        </span>
                      </div>

                      {/* Detalle descriptivo */}
                      <p
                        style={{
                          margin: 0,
                          fontSize: '12.5px',
                          lineHeight: 1.45,
                          color: 'var(--text)',
                          fontWeight: 500,
                        }}
                      >
                        {log.detalle}
                      </p>

                      {/* Odontólogo Responsable */}
                      <div
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          paddingTop: '6px',
                          marginTop: '2px',
                          borderTop: '1px dashed var(--border)',
                        }}
                      >
                        <span style={{ fontSize: '11px', color: 'var(--text-muted)' }}>
                          Odontólogo Responsable:
                        </span>
                        <span style={{ fontSize: '11.5px', fontWeight: 700, color: 'var(--text)' }}>
                          {log.doctor} ({log.cop})
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div
                style={{
                  padding: '24px 16px',
                  textAlign: 'center',
                  background: 'var(--surface-2)',
                  borderRadius: '8px',
                  border: '1px solid var(--border)',
                  color: 'var(--text-muted)',
                }}
              >
                <Icon name="check" size="md" style={{ color: 'var(--ok)', marginBottom: '6px' }} />
                <h4 style={{ margin: '0 0 4px 0', fontSize: '13px', color: 'var(--text)' }}>
                  Sin registros para este filtro
                </h4>
                <span style={{ fontSize: '11.5px' }}>
                  No se encontraron eventos coincidentes con la selección actual.
                </span>
              </div>
            )}
          </div>
        </div>

        {/* Pie del Modal */}
        <div
          className="modal-foot"
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            padding: '12px 20px',
            borderTop: '1px solid var(--border)',
            background: 'var(--surface-2)',
          }}
        >
          <span style={{ fontSize: '11.5px', color: 'var(--text-muted)', fontWeight: 600 }}>
            {logs.length} registro(s) en la historia clínica del diente #{selectedTooth}
          </span>
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={onClose}
            style={{ fontWeight: 600 }}
          >
            Cerrar
          </button>
        </div>
      </div>
    </div>
  );
};
