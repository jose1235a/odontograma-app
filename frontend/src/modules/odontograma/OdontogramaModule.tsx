import React, { useState, useEffect, useMemo } from 'react';
import { Icon } from '../../shared/components/Icon';
import {
  CaraDental,
  CondicionCara,
  CondicionPieza,
  OdontogramaData,
  Paciente,
} from '../../shared/types/dental.types';
import './OdontogramaModule.css';
import {
  ClinicalTool,
  CLINICAL_TOOLS,
  DEFAULT_AUDIT_LOGS,
  DentalBridge,
  FACE_FULL_NAMES,
  OdontoAuditItem,
  OdontogramaModuleProps,
  OrthoState,
  TOOTH_NAMES,
  TreatmentItem,
} from './types/odontograma.types';
import { getFaceConditions } from './helpers/odontogramaSvgHelpers';
import { OdontogramaHero } from './components/OdontogramaHero';
import { OdontogramaToolbar } from './components/OdontogramaToolbar';
import { OdontogramaKPIs } from './components/OdontogramaKPIs';
import { OdontogramaDiagram } from './components/OdontogramaDiagram';
import { OdontogramaInspector } from './components/OdontogramaInspector';
import { OdontogramaAuditTable } from './components/OdontogramaAuditTable';
import { ModalOdontogramaLegend } from './modals/ModalOdontogramaLegend';

export * from './types/odontograma.types';
export * from './helpers/odontogramaSvgHelpers';

export const OdontogramaModule: React.FC<OdontogramaModuleProps> = ({
  pacientes,
  initialData,
  onSave,
  selectedPacienteId = 1,
  embedded = false,
  hideHero = false,
  hideKpis = false,
  hidePatientPicker = false,
  hideSubTabs: _hideSubTabs = false,
  auditLog,
  onShowToast,
}) => {
  const [currentPacienteId, setCurrentPacienteId] = useState<number>(selectedPacienteId);
  const [localLogs, setLocalLogs] = useState<OdontoAuditItem[]>(
    auditLog && auditLog.length > 0 ? auditLog : DEFAULT_AUDIT_LOGS
  );
  const activeLogs = localLogs;
  const [activeTool, setActiveTool] = useState<ClinicalTool | null>(null);
  const [paintMode, setPaintMode] = useState<'reemplazar' | 'superponer'>('reemplazar');
  const [isLegendModalOpen, setIsLegendModalOpen] = useState(false);
  const [dentition, setDentition] = useState<'perm' | 'temp'>('perm');
  const [selectedTooth, setSelectedTooth] = useState<number>(16);
  const [mouthViewMode, setMouthViewMode] = useState<'boca' | 'ortogonal'>('boca');
  const [saveSuccessMsg, setSaveSuccessMsg] = useState<string | null>(null);

  // Estados de Procedimientos Especiales: Puentes Dentales & Ortodoncia
  const [bridges, setBridges] = useState<DentalBridge[]>([]);
  const [orthoState, setOrthoState] = useState<OrthoState>({
    superior: {
      active: false,
      bracketType: 'Metálico',
      ligatureColor: '#3b82f6',
      excludedTeeth: [],
    },
    inferior: {
      active: false,
      bracketType: 'Metálico',
      ligatureColor: '#3b82f6',
      excludedTeeth: [],
    },
  });

  const [showBridgeForm, setShowBridgeForm] = useState(false);
  const [newBridgeStart, setNewBridgeStart] = useState<number>(24);
  const [newBridgeEnd, setNewBridgeEnd] = useState<number>(26);
  const [newBridgeMaterial, setNewBridgeMaterial] = useState<
    'Zirconio' | 'Metal-Porcelana' | 'Provisorio'
  >('Zirconio');

  useEffect(() => {
    if (selectedPacienteId) {
      setCurrentPacienteId(selectedPacienteId);
    }
  }, [selectedPacienteId]);

  const [odontoData, setOdontoData] = useState<OdontogramaData>(
    initialData || {
      16: { f: { O: 'caries', D: 'caries' } },
      26: { f: { O: 'obtur', M: 'obtur' } },
      36: { whole: 'endo', f: {} },
      46: { whole: 'corona', f: {} },
      18: { whole: 'ausente', f: {} },
      11: { f: { M: 'fractura' } },
      24: { f: { O: 'sellante' } },
      37: { whole: 'implante', f: {} },
      21: { f: { V: 'obtur' } },
      47: { f: { O: 'caries' } },
    }
  );

  const removeBridge = (bridgeId: string) => {
    setBridges((prev) => prev.filter((b) => b.id !== bridgeId));
  };

  const addBridge = (
    start: number,
    end: number,
    material: 'Zirconio' | 'Metal-Porcelana' | 'Provisorio'
  ) => {
    if (start === end) {
      alert('Un puente dental requiere al menos 2 piezas diferentes como pilares extremos.');
      return;
    }
    const newBridge: DentalBridge = {
      id: `BRIDGE-${Date.now()}`,
      startTooth: Math.min(start, end),
      endTooth: Math.max(start, end),
      material,
      status: 'Planificado',
    };
    setBridges((prev) => [...prev, newBridge]);
    setShowBridgeForm(false);
  };

  const currentOrthoScope = useMemo<'none' | 'both' | 'superior' | 'inferior'>(() => {
    const sup = orthoState.superior.active;
    const inf = orthoState.inferior.active;
    if (sup && inf) return 'both';
    if (sup) return 'superior';
    if (inf) return 'inferior';
    return 'none';
  }, [orthoState.superior.active, orthoState.inferior.active]);

  const handleOrthoScopeChange = (scope: 'none' | 'both' | 'superior' | 'inferior') => {
    setOrthoState((prev) => {
      switch (scope) {
        case 'both':
          return {
            superior: { ...prev.superior, active: true },
            inferior: { ...prev.inferior, active: true },
          };
        case 'superior':
          return {
            superior: { ...prev.superior, active: true },
            inferior: { ...prev.inferior, active: false },
          };
        case 'inferior':
          return {
            superior: { ...prev.superior, active: false },
            inferior: { ...prev.inferior, active: true },
          };
        case 'none':
        default:
          return {
            superior: { ...prev.superior, active: false, excludedTeeth: [] },
            inferior: { ...prev.inferior, active: false, excludedTeeth: [] },
          };
      }
    });
  };

  const currentPaciente: Paciente = pacientes.find((p) => p.id === currentPacienteId) || pacientes[0] || {
    id: 1,
    nom: 'Paciente Clínico',
    tipo: 'DNI',
    doc: '00000000',
    edad: 30,
    sex: 'M',
    tel: '987 654 321',
    mail: 'paciente@dental.pe',
    dir: 'Lima',
    tags: ['General'],
    est: 'Activo',
    fav: false,
  };

  const applyClinicalCondition = (
    toothNum: number,
    faceKey?: CaraDental | 'todas',
    tool: ClinicalTool | null = activeTool,
    overrideMode?: 'reemplazar' | 'superponer'
  ) => {
    const currentMode = overrideMode || paintMode;
    if (!tool) {
      setIsLegendModalOpen(true);
      return;
    }
    setOdontoData((prev) => {
      const copy = { ...prev };
      const currentTooth = copy[toothNum] || { f: {} };
      const currentFaces = { ...(currentTooth.f || {}) };

      if (tool === 'borrar') {
        if (faceKey === 'todas') {
          delete copy[toothNum];
        } else if (faceKey) {
          delete currentFaces[faceKey];
          if (Object.keys(currentFaces).length === 0 && !currentTooth.whole) {
            delete copy[toothNum];
          } else {
            copy[toothNum] = { ...currentTooth, f: currentFaces };
          }
        } else {
          const updated = { ...currentTooth };
          delete updated.whole;
          if (Object.keys(updated.f || {}).length === 0) {
            delete copy[toothNum];
          } else {
            copy[toothNum] = updated;
          }
        }
        return copy;
      }

      if (tool === 'endo' || tool === 'corona' || tool === 'implante' || tool === 'ausente') {
        if (currentTooth.whole === tool) {
          const updated = { ...currentTooth };
          delete updated.whole;
          if (Object.keys(updated.f || {}).length === 0) {
            delete copy[toothNum];
          } else {
            copy[toothNum] = updated;
          }
        } else {
          copy[toothNum] = { ...currentTooth, whole: tool as CondicionPieza };
        }
        return copy;
      }

      if (faceKey === 'todas') {
        const isUpper = (toothNum >= 11 && toothNum <= 28) || (toothNum >= 51 && toothNum <= 65);
        const facesToApply: CaraDental[] = ['V', isUpper ? 'P' : 'L', 'M', 'D', 'O'];

        if (currentMode === 'reemplazar') {
          const allAlreadyHaveOnlyTool = facesToApply.every((f) => {
            const conds = getFaceConditions(currentFaces[f]);
            return conds.length === 1 && conds[0] === tool;
          });

          if (allAlreadyHaveOnlyTool) {
            facesToApply.forEach((f) => {
              delete currentFaces[f];
            });
          } else {
            facesToApply.forEach((f) => {
              currentFaces[f] = tool as CondicionCara;
            });
          }
        } else {
          facesToApply.forEach((f) => {
            const existing = getFaceConditions(currentFaces[f]);
            if (!existing.includes(tool as CondicionCara)) {
              currentFaces[f] = [...existing, tool as CondicionCara];
            }
          });
        }

        if (Object.keys(currentFaces).length === 0 && !currentTooth.whole) {
          delete copy[toothNum];
        } else {
          copy[toothNum] = { ...currentTooth, f: currentFaces };
        }
      } else if (faceKey) {
        const existing = getFaceConditions(currentFaces[faceKey]);

        if (currentMode === 'reemplazar') {
          if (existing.length === 1 && existing[0] === tool) {
            delete currentFaces[faceKey];
          } else {
            currentFaces[faceKey] = tool as CondicionCara;
          }
        } else {
          if (existing.includes(tool as CondicionCara)) {
            const next = existing.filter((c) => c !== tool);
            if (next.length === 0) {
              delete currentFaces[faceKey];
            } else {
              currentFaces[faceKey] = next.length === 1 ? next[0] : next;
            }
          } else {
            const next = [...existing, tool as CondicionCara];
            currentFaces[faceKey] = next.length === 1 ? next[0] : next;
          }
        }

        if (Object.keys(currentFaces).length === 0 && !currentTooth.whole) {
          delete copy[toothNum];
        } else {
          copy[toothNum] = { ...currentTooth, f: currentFaces };
        }
      }

      return copy;
    });

    const now = new Date();
    const timeStr = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
    const dateStr = `${String(now.getDate()).padStart(2, '0')}/${String(now.getMonth() + 1).padStart(2, '0')}/${now.getFullYear()}`;

    const toolFound = CLINICAL_TOOLS.find((t) => t.id === tool);
    const toolLabel = toolFound ? toolFound.label : tool;

    let logAccion: OdontoAuditItem['accion'] = 'Tratamiento Realizado';
    let logDetalle = '';

    if (tool === 'borrar') {
      logAccion = 'Eliminación';
      if (faceKey === 'todas') {
        logDetalle = `Todas las caras de la pieza #${toothNum} fueron limpiadas y restablecidas a estado sano.`;
      } else if (faceKey) {
        logDetalle = `Cara ${faceKey} (${FACE_FULL_NAMES[faceKey]}) limpiada: condición retirada y restablecida a estado sano.`;
      } else {
        logDetalle = `Pieza #${toothNum} limpiada y restablecida a estado sano.`;
      }
    } else if (tool === 'caries') {
      logAccion = 'Diagnóstico';
      logDetalle = faceKey
        ? `Diagnóstico de Caries Dental ${faceKey === 'todas' ? 'en todas las caras' : `en cara ${faceKey} (${FACE_FULL_NAMES[faceKey]})`} de la pieza #${toothNum}.`
        : `Diagnóstico de Caries Dental en la pieza #${toothNum}.`;
    } else {
      logAccion = 'Tratamiento Realizado';
      logDetalle = faceKey
        ? `${toolLabel} aplicado ${faceKey === 'todas' ? 'en todas las caras' : `en cara ${faceKey} (${FACE_FULL_NAMES[faceKey]})`} de la pieza #${toothNum}.`
        : `${toolLabel} aplicado a la pieza #${toothNum}.`;
    }

    const newLogItem: OdontoAuditItem = {
      id: `OD-LOG-${Date.now()}`,
      fecha: dateStr,
      hora: timeStr,
      doctor: 'Dra. Valeria Ríos',
      cop: 'COP 28145',
      pieza: toothNum,
      tipo: tool,
      detalle: logDetalle,
      accion: logAccion,
    };

    setLocalLogs((prev) => [newLogItem, ...prev]);
  };

  const handleFaceClick = (toothNum: number, face: CaraDental, e?: React.MouseEvent) => {
    e?.stopPropagation();
    if (selectedTooth === toothNum) {
      if (!activeTool) {
        return;
      }
      applyClinicalCondition(toothNum, face, activeTool);
    } else {
      setSelectedTooth(toothNum);
    }
  };

  const handleFaceContextMenu = (toothNum: number, face: CaraDental, e?: React.MouseEvent) => {
    e?.preventDefault();
    e?.stopPropagation();
    setSelectedTooth(toothNum);
    applyClinicalCondition(toothNum, face, 'borrar');
  };

  const handleToothClick = (toothNum: number) => {
    setSelectedTooth(toothNum);
  };

  const handleResetAll = () => {
    if (
      window.confirm(
        '¿Está seguro de restablecer todas las piezas dentales a estado sano y retirar puentes y ortodoncia?'
      )
    ) {
      setOdontoData({});
      setBridges([]);
      setOrthoState({
        superior: { active: false, bracketType: 'Metálico', ligatureColor: '#3b82f6', excludedTeeth: [] },
        inferior: { active: false, bracketType: 'Metálico', ligatureColor: '#3b82f6', excludedTeeth: [] },
      });
    }
  };

  const handleSave = () => {
    if (onSave) {
      onSave(odontoData);
    }
    setSaveSuccessMsg('Odontograma guardado correctamente');
    setTimeout(() => setSaveSuccessMsg(null), 3000);
  };

  // Métricas Consolidadas y Estadísticas Epidemiológicas (CPO-D)
  const {
    countCaries,
    countObtur,
    countEndo,
    countCorona,
    countImplante,
    countAusente,
    teethWithCaries,
    cpoD,
  } = useMemo(() => {
    let cariesCount = 0;
    let obturCount = 0;
    let endoCount = 0;
    let coronaCount = 0;
    let implanteCount = 0;
    let ausenteCount = 0;
    let distinctCariesTeeth = 0;
    let distinctObturTeeth = 0;

    Object.values(odontoData).forEach((entry) => {
      if (entry.whole === 'endo') endoCount++;
      if (entry.whole === 'corona') coronaCount++;
      if (entry.whole === 'implante') implanteCount++;
      if (entry.whole === 'ausente') ausenteCount++;

      let hasCariesInTooth = false;
      let hasObturInTooth = false;

      if (entry.f) {
        Object.values(entry.f).forEach((val) => {
          const conds = getFaceConditions(val);
          conds.forEach((c) => {
            if (c === 'caries') {
              cariesCount++;
              hasCariesInTooth = true;
            }
            if (c === 'obtur') {
              obturCount++;
              hasObturInTooth = true;
            }
          });
        });
      }

      if (hasCariesInTooth) distinctCariesTeeth++;
      if (hasObturInTooth) distinctObturTeeth++;
    });

    const cpodVal = distinctCariesTeeth + ausenteCount + distinctObturTeeth;

    return {
      countCaries: cariesCount,
      countObtur: obturCount,
      countEndo: endoCount,
      countCorona: coronaCount,
      countImplante: implanteCount,
      countAusente: ausenteCount,
      teethWithCaries: distinctCariesTeeth,
      teethObturated: distinctObturTeeth,
      cpoD: cpodVal,
    };
  }, [odontoData]);

  // Generación Automática del Plan de Tratamiento y Presupuesto Valorizado
  const treatmentPlan = useMemo<TreatmentItem[]>(() => {
    const items: TreatmentItem[] = [];

    Object.entries(odontoData).forEach(([toothStr, entry]) => {
      const toothNum = Number(toothStr);
      const name = TOOTH_NAMES[toothNum] || `Pieza ${toothNum}`;
      const faces = entry.f || {};

      const cariesFaces = Object.entries(faces)
        .filter(([, cond]) => getFaceConditions(cond).includes('caries'))
        .map(([f]) => f);

      if (cariesFaces.length > 0) {
        const isMulti = cariesFaces.length > 1;
        items.push({
          id: `caries-${toothNum}`,
          tooth: toothNum,
          toothName: name,
          finding: `Caries dental en cara(s) ${cariesFaces.join(', ')}`,
          category: 'Operatoria Dental',
          treatment: isMulti
            ? `Curación con resina compuesta compuesta (${cariesFaces.length} caras)`
            : 'Curación con resina estética simple (1 cara)',
          arancel: isMulti ? 150.0 : 100.0,
          est: 'Pendiente',
        });
      }

      if (entry.whole === 'endo') {
        const isMolar =
          (toothNum >= 14 && toothNum <= 18) ||
          (toothNum >= 24 && toothNum <= 28) ||
          (toothNum >= 34 && toothNum <= 38) ||
          (toothNum >= 44 && toothNum <= 48);

        items.push({
          id: `endo-${toothNum}`,
          tooth: toothNum,
          toothName: name,
          finding: 'Compromiso pulpar / Necrosis pulpar',
          category: 'Endodoncia',
          treatment: isMolar
            ? 'Endodoncia mecanizada multirradicular (Molares/Premolares)'
            : 'Endodoncia mecanizada unirradicular (Incisivos/Caninos)',
          arancel: isMolar ? 450.0 : 350.0,
          est: 'Pendiente',
        });
      }

      if (entry.whole === 'corona') {
        items.push({
          id: `corona-${toothNum}`,
          tooth: toothNum,
          toothName: name,
          finding: 'Destrucción coronal severa post-endodoncia',
          category: 'Rehabilitación Oral',
          treatment: 'Corona fija de Zirconio / Porcelana libre de metal',
          arancel: 850.0,
          est: 'Pendiente',
        });
      }

      if (entry.whole === 'implante') {
        items.push({
          id: `impl-${toothNum}`,
          tooth: toothNum,
          toothName: name,
          finding: 'Edentulismo de pieza dental unitaria',
          category: 'Implantología',
          treatment: 'Cirugía de implante de titanio osteointegrado + pilar',
          arancel: 2200.0,
          est: 'Pendiente',
        });
      }
    });

    return items;
  }, [odontoData]);

  const totalPresupuesto = useMemo(() => {
    return treatmentPlan.reduce((acc, it) => acc + it.arancel, 0);
  }, [treatmentPlan]);

  return (
    <section className={`odontograma-module ${embedded ? 'is-embedded' : ''}`}>
      {/* Cabecera Ejecutiva - Estilo Dashboard */}
      {!embedded && !hideHero && (
        <OdontogramaHero
          currentPaciente={currentPaciente}
          totalPresupuesto={totalPresupuesto}
          onExportPDF={() => onShowToast?.('Exportando odontograma FDI a PDF...', 'ok')}
          onSave={handleSave}
        />
      )}

      {/* Alerta de guardado exitoso con nuevo diseño */}
      {saveSuccessMsg && (
        <div className="odo-toast-banner" role="status">
          <div className="odo-toast-icon-wrap">
            <Icon name="check" size="sm" />
          </div>
          <div className="odo-toast-text">
            <span className="odo-toast-title">Odontograma Guardado</span>
            <span className="odo-toast-desc">{saveSuccessMsg}</span>
          </div>
          <button
            type="button"
            className="odo-toast-close"
            onClick={() => setSaveSuccessMsg(null)}
            title="Cerrar notificación"
          >
            <Icon name="x" size="xs" />
          </button>
        </div>
      )}

      {/* Barra de Control: Paciente, Dentición y Acciones Rápidas */}
      <OdontogramaToolbar
        hidePatientPicker={hidePatientPicker}
        embedded={embedded}
        pacientes={pacientes}
        currentPacienteId={currentPacienteId}
        setCurrentPacienteId={setCurrentPacienteId}
        currentPaciente={currentPaciente}
        dentition={dentition}
        setDentition={setDentition}
        setSelectedTooth={setSelectedTooth}
        onResetAll={handleResetAll}
        onSave={handleSave}
        onOpenLegend={() => setIsLegendModalOpen(true)}
      />

      {/* KPI Cluster: Hallazgos Clínicos e Índice CPO-D */}
      {!hideKpis && (
        <OdontogramaKPIs
          countCaries={countCaries}
          teethWithCaries={teethWithCaries}
          countObtur={countObtur}
          countEndo={countEndo}
          countCorona={countCorona}
          countImplante={countImplante}
          countAusente={countAusente}
          totalPresupuesto={totalPresupuesto}
          treatmentPlan={treatmentPlan}
          cpoD={cpoD}
        />
      )}

      {/* Layout Principal */}
      <div className="odo-main-grid">
        {/* Columna Izquierda: Diagrama Anatómico FDI + Curva de Oclusión */}
        <OdontogramaDiagram
          dentition={dentition}
          mouthViewMode={mouthViewMode}
          setMouthViewMode={setMouthViewMode}
          selectedTooth={selectedTooth}
          setSelectedTooth={setSelectedTooth}
          odontoData={odontoData}
          handleFaceClick={handleFaceClick}
          handleFaceContextMenu={handleFaceContextMenu}
          handleToothClick={handleToothClick}
          bridges={bridges}
          removeBridge={removeBridge}
          addBridge={addBridge}
          orthoState={orthoState}
          setOrthoState={setOrthoState}
          handleOrthoScopeChange={handleOrthoScopeChange}
          currentOrthoScope={currentOrthoScope}
          showBridgeForm={showBridgeForm}
          setShowBridgeForm={setShowBridgeForm}
          newBridgeStart={newBridgeStart}
          setNewBridgeStart={setNewBridgeStart}
          newBridgeEnd={newBridgeEnd}
          setNewBridgeEnd={setNewBridgeEnd}
          newBridgeMaterial={newBridgeMaterial}
          setNewBridgeMaterial={setNewBridgeMaterial}
          onOpenLegend={() => setIsLegendModalOpen(true)}
        />

        {/* Columna Derecha: Apartado Inspector — Ficha de Datos del Diente Seleccionado */}
        <OdontogramaInspector
          selectedTooth={selectedTooth}
          odontoData={odontoData}
          setOdontoData={setOdontoData}
          bridges={bridges}
          removeBridge={removeBridge}
          orthoState={orthoState}
          currentOrthoScope={currentOrthoScope}
          handleOrthoScopeChange={handleOrthoScopeChange}
          activeTool={activeTool}
          setActiveTool={setActiveTool}
          paintMode={paintMode}
          setPaintMode={setPaintMode}
          onOpenLegend={() => setIsLegendModalOpen(true)}
          applyClinicalCondition={applyClinicalCondition}
          setLocalLogs={setLocalLogs}
          setNewBridgeStart={setNewBridgeStart}
          setNewBridgeEnd={setNewBridgeEnd}
          setShowBridgeForm={setShowBridgeForm}
          logs={activeLogs}
        />
      </div>

      {/* SECCIÓN 3: TABLA DE HISTORIAL DE CAMBIOS Y TRAZABILIDAD DEL ODONTOGRAMA */}
      <OdontogramaAuditTable
        logs={activeLogs}
        selectedTooth={selectedTooth}
        onSelectTooth={setSelectedTooth}
      />

      {/* MODAL: LEYENDA CLÍNICA DE TRATAMIENTOS & CÓDIGOS DE COLOR */}
      <ModalOdontogramaLegend
        isOpen={isLegendModalOpen}
        onClose={() => setIsLegendModalOpen(false)}
        activeTool={activeTool}
        onSelectTool={setActiveTool}
      />
    </section>
  );
};
