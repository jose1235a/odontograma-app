import React from 'react';
import { Icon } from '../../../shared/components/Icon';
import { FichaTabType } from '../types/fichaPaciente.types';

export interface PacienteNavTabsProps {
  activeTab: FichaTabType;
  setActiveTab: (tab: FichaTabType) => void;
  isMoreOpen: boolean;
  setIsMoreOpen: React.Dispatch<React.SetStateAction<boolean>>;
  moreDropdownRef: React.RefObject<HTMLDivElement | null>;
  evolucionesCount: number;
  recetasCount: number;
  archivosCount: number;
  consentimientosCount: number;
  diagnosticosCount: number;
}

export const PacienteNavTabs: React.FC<PacienteNavTabsProps> = ({
  activeTab,
  setActiveTab,
  isMoreOpen,
  setIsMoreOpen,
  moreDropdownRef,
  evolucionesCount,
  recetasCount,
  archivosCount,
  consentimientosCount,
  diagnosticosCount,
}) => {
  const isMoreActive =
    activeTab === 'pagos' ||
    activeTab === 'archivos' ||
    activeTab === 'consentimientos' ||
    activeTab === 'diagnosticos';

  return (
    <div className="tabs pf-tabs-bar">
      <button
        className={`tab pf-tab-citas ${activeTab === 'citas' ? 'on' : ''}`}
        onClick={() => {
          setActiveTab('citas');
          setIsMoreOpen(false);
        }}
      >
        <Icon name="calendar" size="sm" />
        <span>Citas &amp; Controles</span>
        <span className="n">3</span>
      </button>

      <button
        className={`tab pf-tab-historia ${activeTab === 'historia' ? 'on' : ''}`}
        onClick={() => {
          setActiveTab('historia');
          setIsMoreOpen(false);
        }}
      >
        <Icon name="tooth" size="sm" />
        <span>Historia Dental</span>
        <span className="n">FDI</span>
      </button>

      <button
        className={`tab pf-tab-trat ${activeTab === 'trat' ? 'on' : ''}`}
        onClick={() => {
          setActiveTab('trat');
          setIsMoreOpen(false);
        }}
      >
        <Icon name="clipboard" size="sm" />
        <span>Tratamientos</span>
        <span className="n">4</span>
      </button>

      <button
        className={`tab pf-tab-evoluciones ${activeTab === 'evoluciones' ? 'on' : ''}`}
        onClick={() => {
          setActiveTab('evoluciones');
          setIsMoreOpen(false);
        }}
      >
        <Icon name="activity" size="sm" />
        <span>Evolución (SOAP)</span>
        <span className="n">{evolucionesCount}</span>
      </button>

      <button
        className={`tab pf-tab-recetas ${activeTab === 'recetas' ? 'on' : ''}`}
        onClick={() => {
          setActiveTab('recetas');
          setIsMoreOpen(false);
        }}
      >
        <Icon name="file" size="sm" />
        <span>Recetario</span>
        <span className="n">{recetasCount}</span>
      </button>

      {/* PESTAÑA DROPDOWN: SIGNO DE MÁS '+' CON LOS MÓDULOS QUE NO ALCANZAN EN LA BARRA */}
      <div className="pf-tab-more-dropdown-wrap" ref={moreDropdownRef}>
        <button
          type="button"
          className={`tab tab-more-trigger ${isMoreActive ? `on more-${activeTab}` : ''} ${
            isMoreOpen ? 'dropdown-open' : ''
          }`}
          onClick={() => setIsMoreOpen((prev) => !prev)}
          title="Módulos adicionales del paciente (Estado de cuenta, Archivos, Consentimientos, Diagnósticos)"
        >
          <Icon
            name={
              activeTab === 'pagos'
                ? 'card'
                : activeTab === 'archivos'
                ? 'folder'
                : activeTab === 'consentimientos'
                ? 'shield'
                : activeTab === 'diagnosticos'
                ? 'activity'
                : 'plus'
            }
            size="sm"
          />
          <span>
            {activeTab === 'pagos'
              ? 'Cuenta & Pagos'
              : activeTab === 'archivos'
              ? 'Archivos'
              : activeTab === 'consentimientos'
              ? 'Consentimientos'
              : activeTab === 'diagnosticos'
              ? 'Diagnósticos'
              : 'Más'}
          </span>
          <span className="n">
            {activeTab === 'pagos'
              ? '4'
              : activeTab === 'archivos'
              ? archivosCount
              : activeTab === 'consentimientos'
              ? consentimientosCount
              : activeTab === 'diagnosticos'
              ? diagnosticosCount
              : '4'}
          </span>
          <Icon name="chevron" size="sm" className={`tab-more-chevron ${isMoreOpen ? 'open' : ''}`} />
        </button>

        {isMoreOpen && (
          <div className="pf-tab-more-menu">
            {/* Opción 1: Estado de Cuenta & Pagos */}
            <button
              type="button"
              className={`pf-tab-more-item ${activeTab === 'pagos' ? 'selected' : ''}`}
              onClick={() => {
                setActiveTab('pagos');
                setIsMoreOpen(false);
              }}
            >
              <div className="pf-tab-more-item-left">
                <span className="pf-tab-more-icon-box pagos">
                  <Icon name="card" size="sm" />
                </span>
                <div className="pf-tab-more-item-text">
                  <span className="pf-tab-more-item-title">Estado de Cuenta &amp; Pagos</span>
                  <span className="pf-tab-more-item-sub">Historial de pagos, deudas y comprobantes</span>
                </div>
              </div>
              <span className="n">4</span>
            </button>

            {/* Opción 2: Archivos & Fotografías Clínicas */}
            <button
              type="button"
              className={`pf-tab-more-item ${activeTab === 'archivos' ? 'selected' : ''}`}
              onClick={() => {
                setActiveTab('archivos');
                setIsMoreOpen(false);
              }}
            >
              <div className="pf-tab-more-item-left">
                <span className="pf-tab-more-icon-box archivos">
                  <Icon name="folder" size="sm" />
                </span>
                <div className="pf-tab-more-item-text">
                  <span className="pf-tab-more-item-title">Archivos &amp; Fotos Clínicas</span>
                  <span className="pf-tab-more-item-sub">Radiografías, fotos intraorales y PDFs</span>
                </div>
              </div>
              <span className="n">{archivosCount}</span>
            </button>

            {/* Opción 3: Consentimientos Informados */}
            <button
              type="button"
              className={`pf-tab-more-item ${activeTab === 'consentimientos' ? 'selected' : ''}`}
              onClick={() => {
                setActiveTab('consentimientos');
                setIsMoreOpen(false);
              }}
            >
              <div className="pf-tab-more-item-left">
                <span className="pf-tab-more-icon-box consent">
                  <Icon name="shield" size="sm" />
                </span>
                <div className="pf-tab-more-item-text">
                  <span className="pf-tab-more-item-title">Consentimientos Informados</span>
                  <span className="pf-tab-more-item-sub">Consentimientos escaneados con firma y huella</span>
                </div>
              </div>
              <span className="n">{consentimientosCount}</span>
            </button>

            {/* Opción 4: Diagnósticos CIE-10 */}
            <button
              type="button"
              className={`pf-tab-more-item ${activeTab === 'diagnosticos' ? 'selected' : ''}`}
              onClick={() => {
                setActiveTab('diagnosticos');
                setIsMoreOpen(false);
              }}
            >
              <div className="pf-tab-more-item-left">
                <span className="pf-tab-more-icon-box diag">
                  <Icon name="activity" size="sm" />
                </span>
                <div className="pf-tab-more-item-text">
                  <span className="pf-tab-more-item-title">Diagnósticos CIE-10</span>
                  <span className="pf-tab-more-item-sub">Codificación de patologías bucales</span>
                </div>
              </div>
              <span className="n">{diagnosticosCount}</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

