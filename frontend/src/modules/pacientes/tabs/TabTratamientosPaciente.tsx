import React from 'react';
import { Icon } from '../../../shared/components/Icon';
import { SesionEjecucion } from '../types/fichaPaciente.types';

export interface TabTratamientosPacienteProps {
  expandedTratId: string | null;
  setExpandedTratId: React.Dispatch<React.SetStateAction<string | null>>;
  sesionesState: Record<string, SesionEjecucion[]>;
  setSesionesState: React.Dispatch<React.SetStateAction<Record<string, SesionEjecucion[]>>>;
  handleAddExtraSesion: (tratId: string, tratNombre: string) => void;
  handleOpenScheduleSesion: (tratId: string, tratNombre: string, ses: SesionEjecucion) => void;
  onConsumirInsumos?: (tratamientoId: string, tratamientoNombre: string) => void;
  onOpenConfigConsent?: () => void;
  onShowToast?: (msg: string, type?: 'ok' | 'warn' | 'err' | 'info') => void;
}

export const TabTratamientosPaciente: React.FC<TabTratamientosPacienteProps> = ({
  expandedTratId,
  setExpandedTratId,
  sesionesState,
  setSesionesState,
  handleAddExtraSesion,
  handleOpenScheduleSesion,
  onConsumirInsumos,
  onOpenConfigConsent,
  onShowToast,
}) => {
  return (
    <div className="card pf-content-card">
      <div className="pf-section-intro" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px' }}>
        <div>
          <h4>Plan de Tratamiento y Presupuesto Valorizado</h4>
          <p>Detalle de procedimientos estomatológicos con desglose de sesiones y códigos CIE-10 (sincronizado con BD).</p>
        </div>
        {onOpenConfigConsent && (
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={onOpenConfigConsent}
            title="Configurar y descargar formato de consentimiento con datos del paciente"
          >
            <Icon name="file" size="sm" />
            <span>Generar Consentimiento Clínico</span>
          </button>
        )}
      </div>

      <div className="table-wrap" style={{ marginTop: '14px' }}>
        <table className="data pf-table">
          <thead>
            <tr>
              <th>Código</th>
              <th>Tratamiento</th>
              <th>Categoría</th>
              <th>CIE-10 / Diagnóstico</th>
              <th>Piezas / Zona</th>
              <th>Precio Plan</th>
              <th>Estado</th>
              <th style={{ textAlign: 'right' }}>Sesiones</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><span className="pf-code-pill">T-016</span></td>
              <td>
                <b>Brackets metálicos Roth (Instalación)</b>
                <div style={{ fontSize: '11px', color: 'var(--text-muted)' }}>Arcada superior e inferior</div>
              </td>
              <td>Ortodoncia</td>
              <td>
                <span className="badge" style={{ background: 'rgba(139, 92, 246, 0.12)', color: '#8b5cf6', fontSize: '11px' }}>
                  CIE-10: K07.2
                </span>
              </td>
              <td>18-48</td>
              <td style={{ fontWeight: 700 }}>S/ 1,800.00</td>
              <td><span className="badge info">En Curso</span></td>
              <td style={{ textAlign: 'right' }}>
                <button
                  type="button"
                  className="btn btn-secondary btn-sm"
                  onClick={() => setExpandedTratId(expandedTratId === 'T-016' ? null : 'T-016')}
                >
                  <Icon name="layers" size="sm" />
                  <span>{expandedTratId === 'T-016' ? 'Ocultar' : `Ver Sesiones (${sesionesState['T-016']?.length || 3})`}</span>
                </button>
              </td>
            </tr>

            {/* Desglose de Sesiones para T-016 */}
            {expandedTratId === 'T-016' && (
              <tr>
                <td colSpan={8} style={{ background: 'var(--surface-2)', padding: '16px' }}>
                  <div style={{ borderLeft: '3px solid #8b5cf6', paddingLeft: '14px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px', flexWrap: 'wrap', gap: '8px' }}>
                      <div>
                        <b style={{ fontSize: '13px', color: 'var(--text)' }}>
                          Sesiones de Ejecución Clínica
                        </b>
                        <div className="sub" style={{ marginTop: '2px' }}>
                          {sesionesState['T-016']?.filter((s) => s.estado === 'realizada').length || 0} de{' '}
                          {sesionesState['T-016']?.length || 0} sesiones completadas
                        </div>
                      </div>
                      <button
                        type="button"
                        className="btn btn-secondary btn-sm"
                        onClick={() =>
                          handleAddExtraSesion('T-016', 'Brackets metálicos Roth (Ortodoncia)')
                        }
                        title="Añadir una sesión adicional a este tratamiento"
                      >
                        <Icon name="plus" size="sm" />
                        <span>+ Añadir Sesión {(sesionesState['T-016']?.length || 0) + 1}</span>
                      </button>
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                      {sesionesState['T-016']?.map((ses) => (
                        <div
                          key={ses.id}
                          style={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'center',
                            padding: '8px 12px',
                            background: 'var(--surface)',
                            borderRadius: '6px',
                            border: '1px solid var(--border)',
                          }}
                        >
                          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                            <span
                              className={`badge ${ses.estado === 'realizada' ? 'ok' : 'warn'}`}
                              style={{ fontSize: '11px' }}
                            >
                              Sesión {ses.num} · {ses.estado === 'realizada' ? 'Realizada' : 'Pendiente'}
                            </span>
                            <div>
                              <span style={{ fontSize: '12px', fontWeight: 600, color: 'var(--text)' }}>
                                {ses.obs}
                              </span>
                              <div style={{ fontSize: '11.5px', color: 'var(--text-muted)', display: 'flex', gap: '8px', flexWrap: 'wrap', alignItems: 'center', marginTop: '2px' }}>
                                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}><Icon name="calendar" size="xs" /> <strong>{ses.fecha || 'Sin fecha'}</strong></span>
                                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}><Icon name="clock" size="xs" /> <strong>{ses.hora ? `${ses.hora} hrs` : 'Por programar'}</strong> ({ses.duracionMin || 30} min)</span>
                                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}><Icon name="user" size="xs" /> {ses.doctor || 'Dra. Valeria Ríos'}</span>
                                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}><Icon name="pin" size="xs" /> {ses.box || 'Consultorio 04 (Ortodoncia)'}</span>
                              </div>
                              <div style={{ fontSize: '10.5px', color: ses.estado === 'realizada' ? 'var(--text-muted)' : '#10b981', fontWeight: 600, marginTop: '2px' }}>
                                {ses.estado === 'realizada' ? 'Insumos descontados de almacén' : 'Descontará al completar: 1 Babero Desechable, 1 Guantes Nitrilo'}
                              </div>
                            </div>
                          </div>
                          <div style={{ display: 'flex', gap: '6px', alignItems: 'center' }}>
                            {ses.estado === 'pendiente' && (
                              <button
                                type="button"
                                className="btn btn-secondary btn-sm"
                                onClick={() =>
                                  handleOpenScheduleSesion(
                                    'T-016',
                                    'Brackets metálicos Roth (Ortodoncia)',
                                    ses
                                  )
                                }
                                title="Asignar o modificar fecha, horario y sillón de esta sesión"
                              >
                                <Icon name="calendar" size="sm" />
                                <span>Asignar Fecha y Hora</span>
                              </button>
                            )}
                            <button
                              type="button"
                              className={`btn btn-sm ${ses.estado === 'realizada' ? 'btn-secondary' : 'btn-primary'}`}
                              onClick={() => {
                                const isTurningRealizada = ses.estado !== 'realizada';
                                setSesionesState((prev) => ({
                                  ...prev,
                                  'T-016': prev['T-016'].map((s) =>
                                    s.id === ses.id
                                      ? { ...s, estado: isTurningRealizada ? 'realizada' : 'pendiente' }
                                      : s
                                  ),
                                }));
                                if (isTurningRealizada && onConsumirInsumos) {
                                  onConsumirInsumos('T-016', 'Control mensual de ortodoncia');
                                }
                                onShowToast?.(
                                  `Sesión ${ses.num} marcada como ${isTurningRealizada ? 'Completada (Insumos descontados de inventario)' : 'Pendiente'}`
                                );
                              }}
                            >
                              <Icon name={ses.estado === 'realizada' ? 'clock' : 'check'} size="sm" />
                              <span>{ses.estado === 'realizada' ? 'Reabrir' : 'Marcar Asistida'}</span>
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </td>
              </tr>
            )}

            <tr>
              <td><span className="pf-code-pill">T-017</span></td>
              <td>
                <b>Control mensual de ortodoncia</b>
                <div style={{ fontSize: '11px', color: 'var(--text-muted)' }}>Sesión 2/18</div>
                <div style={{ display: 'flex', gap: '4px', marginTop: '3px', flexWrap: 'wrap' }}>
                  <span style={{ fontSize: '10px', background: 'rgba(59, 130, 246, 0.08)', color: 'var(--brand)', padding: '1px 5px', borderRadius: '4px' }}>
                    Descuenta: 1 Babero Desechable, 1 Guantes Nitrilo
                  </span>
                </div>
              </td>
              <td>Ortodoncia</td>
              <td>
                <span className="badge" style={{ background: 'rgba(139, 92, 246, 0.12)', color: '#8b5cf6', fontSize: '11px' }}>
                  CIE-10: K07.2
                </span>
              </td>
              <td>General</td>
              <td style={{ fontWeight: 700 }}>S/ 120.00</td>
              <td><span className="badge ok">Completado</span></td>
              <td style={{ textAlign: 'right' }}>
                <span className="sub" style={{ fontSize: '11.5px' }}>1 sesión</span>
              </td>
            </tr>
            <tr>
              <td><span className="pf-code-pill">T-002</span></td>
              <td>
                <b>Profilaxis y destartraje ultrasónico</b>
                <div style={{ fontSize: '11px', color: 'var(--text-muted)' }}>Remoción de cálculo supragingival</div>
                <div style={{ display: 'flex', gap: '4px', marginTop: '3px', flexWrap: 'wrap' }}>
                  <span style={{ fontSize: '10px', background: 'rgba(59, 130, 246, 0.08)', color: 'var(--brand)', padding: '1px 5px', borderRadius: '4px' }}>
                    Descuenta: 1 Babero Desechable, 1 Guantes Nitrilo
                  </span>
                </div>
              </td>
              <td>Preventiva</td>
              <td>
                <span className="badge" style={{ background: 'rgba(59, 130, 246, 0.12)', color: '#2563eb', fontSize: '11px' }}>
                  CIE-10: K03.6
                </span>
              </td>
              <td>Completo</td>
              <td style={{ fontWeight: 700 }}>S/ 120.00</td>
              <td><span className="badge ok">Completado</span></td>
              <td style={{ textAlign: 'right' }}>
                <span className="sub" style={{ fontSize: '11.5px' }}>1 sesión</span>
              </td>
            </tr>
            <tr>
              <td><span className="pf-code-pill">T-005</span></td>
              <td>
                <b>Obturación con resina compuesta (A2)</b>
                <div style={{ fontSize: '11px', color: 'var(--text-muted)' }}>Pieza 26 (Caries oclusomesial)</div>
                <div style={{ display: 'flex', gap: '4px', marginTop: '3px', flexWrap: 'wrap' }}>
                  <span style={{ fontSize: '10px', background: 'rgba(59, 130, 246, 0.08)', color: 'var(--brand)', padding: '1px 5px', borderRadius: '4px' }}>
                    Descuenta: 1 Resina Filtek Z250, 1 Ácido Grabador, 1 Babero Desechable
                  </span>
                </div>
              </td>
              <td>Restauradora</td>
              <td>
                <span className="badge" style={{ background: 'rgba(239, 68, 68, 0.12)', color: '#dc2626', fontSize: '11px' }}>
                  CIE-10: K02.1
                </span>
              </td>
              <td>Pieza 26</td>
              <td style={{ fontWeight: 700 }}>S/ 150.00</td>
              <td><span className="badge warn">En Proceso</span></td>
              <td style={{ textAlign: 'right' }}>
                <button
                  type="button"
                  className="btn btn-secondary btn-sm"
                  onClick={() => setExpandedTratId(expandedTratId === 'T-005' ? null : 'T-005')}
                >
                  <Icon name="layers" size="sm" />
                  <span>{expandedTratId === 'T-005' ? 'Ocultar' : `Ver Sesiones (${sesionesState['T-005']?.length || 2})`}</span>
                </button>
              </td>
            </tr>

            {/* Desglose de Sesiones para T-005 */}
            {expandedTratId === 'T-005' && (
              <tr>
                <td colSpan={8} style={{ background: 'var(--surface-2)', padding: '16px' }}>
                  <div style={{ borderLeft: '3px solid #f59e0b', paddingLeft: '14px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px', flexWrap: 'wrap', gap: '8px' }}>
                      <div>
                        <b style={{ fontSize: '13px', color: 'var(--text)' }}>
                          Sesiones de Obturación Compuesta
                        </b>
                        <div className="sub" style={{ marginTop: '2px' }}>
                          {sesionesState['T-005']?.filter((s) => s.estado === 'realizada').length || 0} de{' '}
                          {sesionesState['T-005']?.length || 0} sesiones completadas
                        </div>
                      </div>
                      <button
                        type="button"
                        className="btn btn-secondary btn-sm"
                        onClick={() =>
                          handleAddExtraSesion('T-005', 'Obturación con resina compuesta (A2)')
                        }
                        title="Añadir una sesión adicional a este tratamiento"
                      >
                        <Icon name="plus" size="sm" />
                        <span>+ Añadir Sesión {(sesionesState['T-005']?.length || 0) + 1}</span>
                      </button>
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                      {sesionesState['T-005']?.map((ses) => (
                        <div
                          key={ses.id}
                          style={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'center',
                            padding: '8px 12px',
                            background: 'var(--surface)',
                            borderRadius: '6px',
                            border: '1px solid var(--border)',
                          }}
                        >
                          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                            <span
                              className={`badge ${ses.estado === 'realizada' ? 'ok' : 'warn'}`}
                              style={{ fontSize: '11px' }}
                            >
                              Sesión {ses.num} · {ses.estado === 'realizada' ? 'Realizada' : 'Pendiente'}
                            </span>
                            <div>
                              <span style={{ fontSize: '12px', fontWeight: 600, color: 'var(--text)' }}>
                                {ses.obs}
                              </span>
                              <div style={{ fontSize: '11.5px', color: 'var(--text-muted)', display: 'flex', gap: '8px', flexWrap: 'wrap', alignItems: 'center', marginTop: '2px' }}>
                                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}><Icon name="calendar" size="xs" /> <strong>{ses.fecha || 'Sin fecha'}</strong></span>
                                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}><Icon name="clock" size="xs" /> <strong>{ses.hora ? `${ses.hora} hrs` : 'Por programar'}</strong> ({ses.duracionMin || 30} min)</span>
                                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}><Icon name="user" size="xs" /> {ses.doctor || 'Dr. Diego Mendoza'}</span>
                                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}><Icon name="pin" size="xs" /> {ses.box || 'Consultorio 01 (Principal - General)'}</span>
                              </div>
                              <div style={{ fontSize: '10.5px', color: ses.estado === 'realizada' ? 'var(--text-muted)' : '#10b981', fontWeight: 600, marginTop: '2px' }}>
                                {ses.estado === 'realizada' ? 'Insumos descontados de almacén' : 'Descontará al completar: 1 Resina Filtek Z250, 1 Ácido Grabador, 1 Babero Desechable'}
                              </div>
                            </div>
                          </div>
                          <div style={{ display: 'flex', gap: '6px', alignItems: 'center' }}>
                            {ses.estado === 'pendiente' && (
                              <button
                                type="button"
                                className="btn btn-secondary btn-sm"
                                onClick={() =>
                                  handleOpenScheduleSesion(
                                    'T-005',
                                    'Obturación con resina compuesta (A2)',
                                    ses
                                  )
                                }
                                title="Asignar o modificar fecha, horario y sillón de esta sesión"
                              >
                                <Icon name="calendar" size="sm" />
                                <span>Asignar Fecha y Hora</span>
                              </button>
                            )}
                            <button
                              type="button"
                              className={`btn btn-sm ${ses.estado === 'realizada' ? 'btn-secondary' : 'btn-primary'}`}
                              onClick={() => {
                                const isTurningRealizada = ses.estado !== 'realizada';
                                setSesionesState((prev) => ({
                                  ...prev,
                                  'T-005': prev['T-005'].map((s) =>
                                    s.id === ses.id
                                      ? { ...s, estado: isTurningRealizada ? 'realizada' : 'pendiente' }
                                      : s
                                  ),
                                }));
                                if (isTurningRealizada && onConsumirInsumos) {
                                  onConsumirInsumos('T-005', 'Obturación con resina compuesta (A2)');
                                }
                                onShowToast?.(
                                  `Sesión ${ses.num} marcada como ${isTurningRealizada ? 'Completada (Materiales descontados de inventario)' : 'Pendiente'}`
                                );
                              }}
                            >
                              <Icon name={ses.estado === 'realizada' ? 'clock' : 'check'} size="sm" />
                              <span>{ses.estado === 'realizada' ? 'Reabrir' : 'Marcar Asistida'}</span>
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

