import React, { useMemo, useRef, useEffect } from 'react';
import { Icon } from '../../../shared/components/Icon';
import {
  CaraDental,
  OdontogramaData,
} from '../../../shared/types/dental.types';
import {
  ClinicalTool,
  DentalBridge,
  FACE_FULL_NAMES,
  OdontoAuditItem,
  OrthoState,
  TOOTH_NAMES,
} from '../types/odontograma.types';
import { getFaceConditions } from '../helpers/odontogramaSvgHelpers';
import { ToothSvgPreview, SelectedToothInfo } from './ToothSvgPreview';
import { ToothTreatmentSelector } from './ToothTreatmentSelector';
import {
  ToothAppliedConditionsList,
  AppliedTreatmentItem,
} from './ToothAppliedConditionsList';

interface OdontogramaInspectorProps {
  selectedTooth: number;
  odontoData: OdontogramaData;
  setOdontoData: React.Dispatch<React.SetStateAction<OdontogramaData>>;
  bridges: DentalBridge[];
  removeBridge: (bridgeId: string) => void;
  orthoState: OrthoState;
  currentOrthoScope: 'none' | 'both' | 'superior' | 'inferior';
  handleOrthoScopeChange: (scope: 'none' | 'both' | 'superior' | 'inferior') => void;
  activeTool: ClinicalTool | null;
  setActiveTool: (tool: ClinicalTool | null) => void;
  onOpenLegend?: () => void;
  applyClinicalCondition: (
    toothNum: number,
    faceKey?: CaraDental | 'todas',
    tool?: ClinicalTool | null,
    overrideMode?: 'reemplazar' | 'superponer'
  ) => void;
  setLocalLogs: React.Dispatch<React.SetStateAction<OdontoAuditItem[]>>;
  setNewBridgeStart: (n: number) => void;
  setNewBridgeEnd: (n: number) => void;
  setShowBridgeForm: (s: boolean) => void;
  paintMode: 'reemplazar' | 'superponer';
  setPaintMode: (mode: 'reemplazar' | 'superponer') => void;
  logs?: OdontoAuditItem[];
}

export const OdontogramaInspector: React.FC<OdontogramaInspectorProps> = ({
  selectedTooth,
  odontoData,
  setOdontoData,
  bridges,
  removeBridge,
  orthoState,
  currentOrthoScope,
  handleOrthoScopeChange,
  activeTool,
  setActiveTool,
  onOpenLegend,
  applyClinicalCondition,
  setLocalLogs,
  setNewBridgeStart,
  setNewBridgeEnd,
  setShowBridgeForm,
  paintMode,
  setPaintMode,
  logs = [],
}) => {
  const inspectorRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (inspectorRef.current) {
      inspectorRef.current.scrollTop = 0;
    }
  }, [selectedTooth]);

  const getBridgeForTooth = (num: number) => {
    for (const b of bridges) {
      if (b.startTooth === num || b.endTooth === num) {
        return { bridge: b, role: 'abutment' as const };
      }
      const minT = Math.min(b.startTooth, b.endTooth);
      const maxT = Math.max(b.startTooth, b.endTooth);
      if (num > minT && num < maxT) {
        return { bridge: b, role: 'pontic' as const };
      }
    }
    return undefined;
  };

  const selectedToothInfo: SelectedToothInfo = useMemo(() => {
    const num = selectedTooth;
    const isUpper =
      (num >= 11 && num <= 28) || (num >= 51 && num <= 65);
    const isDeciduo =
      (num >= 51 && num <= 55) ||
      (num >= 61 && num <= 65) ||
      (num >= 71 && num <= 75) ||
      (num >= 81 && num <= 85);

    let quadrantName = 'Cuadrante 1 — Superior Derecho';
    if ((num >= 21 && num <= 28) || (num >= 61 && num <= 65))
      quadrantName = 'Cuadrante 2 — Superior Izquierdo';
    else if ((num >= 31 && num <= 38) || (num >= 71 && num <= 75))
      quadrantName = 'Cuadrante 3 — Inferior Izquierdo';
    else if ((num >= 41 && num <= 48) || (num >= 81 && num <= 85))
      quadrantName = 'Cuadrante 4 — Inferior Derecho';

    const archName = isUpper ? 'Arcada Superior' : 'Arcada Inferior';

    const posInQuad = num % 10;
    let toothType = 'Pieza Dental';
    if (!isDeciduo) {
      if (posInQuad === 1) toothType = 'Incisivo Central';
      else if (posInQuad === 2) toothType = 'Incisivo Lateral';
      else if (posInQuad === 3) toothType = 'Canino';
      else if (posInQuad === 4) toothType = 'Primer Premolar';
      else if (posInQuad === 5) toothType = 'Segundo Premolar';
      else if (posInQuad === 6) toothType = 'Primer Molar';
      else if (posInQuad === 7) toothType = 'Segundo Molar';
      else if (posInQuad === 8) toothType = 'Tercer Molar (Cordal)';
    } else {
      if (posInQuad === 1) toothType = 'Incisivo Central Deciduo';
      else if (posInQuad === 2) toothType = 'Incisivo Lateral Deciduo';
      else if (posInQuad === 3) toothType = 'Canino Deciduo';
      else if (posInQuad === 4) toothType = 'Primer Molar Temporal';
      else if (posInQuad === 5) toothType = 'Segundo Molar Temporal';
    }

    const toothData = odontoData[num] || { f: {} };
    const faces = toothData.f || {};
    const whole = toothData.whole;

    const isQuadrant1or4 =
      (num >= 11 && num <= 18) ||
      (num >= 41 && num <= 48) ||
      (num >= 51 && num <= 55) ||
      (num >= 81 && num <= 85);

    const topFace: CaraDental = isUpper ? 'V' : 'L';
    const bottomFace: CaraDental = isUpper ? 'P' : 'V';
    const rightFace: CaraDental = isQuadrant1or4 ? 'M' : 'D';
    const leftFace: CaraDental = isQuadrant1or4 ? 'D' : 'M';
    const centerFace: CaraDental = 'O';

    const bridgeSelected = getBridgeForTooth(num);

    const archHasOrtho = isUpper ? orthoState.superior.active : orthoState.inferior.active;
    const otherArchHasOrtho = isUpper ? orthoState.inferior.active : orthoState.superior.active;
    const isBimaxActive = archHasOrtho && otherArchHasOrtho;
    const isExcludedTooth = (
      isUpper ? orthoState.superior.excludedTeeth : orthoState.inferior.excludedTeeth
    )?.includes(num);
    const isEligibleOrtho = !isDeciduo && num !== 18 && num !== 28 && num !== 38 && num !== 48;
    const hasOrthoSelected = archHasOrtho && isEligibleOrtho && !isExcludedTooth;
    const bracketTypeSelected = isUpper
      ? orthoState.superior.bracketType
      : orthoState.inferior.bracketType;
    const ligatureColorSelected = isUpper
      ? orthoState.superior.ligatureColor
      : orthoState.inferior.ligatureColor;

    return {
      num,
      name: TOOTH_NAMES[num] || `Pieza #${num}`,
      quadrantName,
      archName,
      toothType,
      isUpper,
      isDeciduo,
      faces,
      whole,
      topFace,
      bottomFace,
      rightFace,
      leftFace,
      centerFace,
      bridgeSelected,
      archHasOrtho,
      otherArchHasOrtho,
      isBimaxActive,
      isExcludedTooth,
      isEligibleOrtho,
      hasOrthoSelected,
      bracketTypeSelected,
      ligatureColorSelected,
    };
  }, [selectedTooth, odontoData, bridges, orthoState]);

  const appliedTreatmentsList: AppliedTreatmentItem[] = useMemo(() => {
    const list: AppliedTreatmentItem[] = [];
    const faces = selectedToothInfo.faces;
    const whole = selectedToothInfo.whole;

    const formatFacesText = (entries: [string, any][]) => {
      if (entries.length >= 5) {
        return 'Diente Completo';
      }
      return entries
        .map(([f]) => `${FACE_FULL_NAMES[f as CaraDental] || f} (${f})`)
        .join(', ');
    };

    const cariesEntries = Object.entries(faces).filter(([, c]) =>
      getFaceConditions(c).includes('caries')
    );
    if (cariesEntries.length > 0) {
      list.push({
        id: 'caries',
        type: 'caries',
        label: 'Caries Dental',
        facesText: formatFacesText(cariesEntries),
        facesKeys: cariesEntries.map(([f]) => f as CaraDental),
        colorClass: 'chip-danger',
      });
    }

    const obturEntries = Object.entries(faces).filter(([, c]) =>
      getFaceConditions(c).includes('obtur')
    );
    if (obturEntries.length > 0) {
      list.push({
        id: 'obtur',
        type: 'obtur',
        label: 'Obturación (Resina)',
        facesText: formatFacesText(obturEntries),
        facesKeys: obturEntries.map(([f]) => f as CaraDental),
        colorClass: 'chip-info',
      });
    }

    const sellanteEntries = Object.entries(faces).filter(([, c]) =>
      getFaceConditions(c).includes('sellante')
    );
    if (sellanteEntries.length > 0) {
      list.push({
        id: 'sellante',
        type: 'sellante',
        label: 'Sellante Preventivo',
        facesText: formatFacesText(sellanteEntries),
        facesKeys: sellanteEntries.map(([f]) => f as CaraDental),
        colorClass: 'chip-ok',
      });
    }

    const fracturaEntries = Object.entries(faces).filter(([, c]) =>
      getFaceConditions(c).includes('fractura')
    );
    if (fracturaEntries.length > 0) {
      list.push({
        id: 'fractura',
        type: 'fractura',
        label: 'Fractura Dental',
        facesText: formatFacesText(fracturaEntries),
        facesKeys: fracturaEntries.map(([f]) => f as CaraDental),
        colorClass: 'chip-warn',
      });
    }

    if (whole === 'endo') {
      list.push({
        id: 'endo',
        type: 'endo',
        isWhole: true,
        label: 'Endodoncia Realizada',
        facesText: 'Conductometría obturada',
        colorClass: 'chip-purple',
      });
    } else if (whole === 'corona') {
      list.push({
        id: 'corona',
        type: 'corona',
        isWhole: true,
        label: 'Corona Protésica',
        facesText: 'Prótesis fija libre de metal',
        colorClass: 'chip-gold',
      });
    } else if (whole === 'implante') {
      list.push({
        id: 'implante',
        type: 'implante',
        isWhole: true,
        label: 'Implante Dental',
        facesText: 'Perno osteointegrado de titanio',
        colorClass: 'chip-teal',
      });
    } else if (whole === 'ausente') {
      list.push({
        id: 'ausente',
        type: 'ausente',
        isWhole: true,
        label: 'Pieza Ausente',
        facesText: 'Exodoncia registrada',
        colorClass: 'chip-danger',
      });
    }

    return list;
  }, [selectedToothInfo]);

  const toothLogs = useMemo(() => {
    return (logs || []).filter((l) => l.pieza === selectedTooth);
  }, [logs, selectedTooth]);

  const handleInspectorFaceClick = (faceKey: CaraDental, e?: React.MouseEvent) => {
    e?.stopPropagation();
    applyClinicalCondition(selectedTooth, faceKey, activeTool);
  };

  const handleClearFace = (faceKey: CaraDental) => {
    applyClinicalCondition(selectedTooth, faceKey, 'borrar');
  };

  const handleRemoveTreatmentItem = (item: AppliedTreatmentItem) => {
    setOdontoData((prev) => {
      const copy = { ...prev };
      const currentTooth = copy[selectedTooth];
      if (!currentTooth) return prev;

      if (item.isWhole) {
        delete currentTooth.whole;
      } else if (item.facesKeys) {
        const faces = { ...(currentTooth.f || {}) };
        item.facesKeys.forEach((f) => {
          const existing = getFaceConditions(faces[f]);
          const next = existing.filter((c) => c !== item.type);
          if (next.length === 0) {
            delete faces[f];
          } else {
            faces[f] = next.length === 1 ? next[0] : next;
          }
        });
        currentTooth.f = faces;
      }

      if (!currentTooth.whole && Object.keys(currentTooth.f || {}).length === 0) {
        delete copy[selectedTooth];
      } else {
        copy[selectedTooth] = { ...currentTooth };
      }
      return copy;
    });

    const now = new Date();
    const timeStr = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
    const dateStr = `${String(now.getDate()).padStart(2, '0')}/${String(now.getMonth() + 1).padStart(2, '0')}/${now.getFullYear()}`;

    const newLogItem: OdontoAuditItem = {
      id: `OD-LOG-${Date.now()}`,
      fecha: dateStr,
      hora: timeStr,
      doctor: 'Dra. Valeria Ríos',
      cop: 'COP 28145',
      pieza: selectedTooth,
      tipo: item.type,
      detalle: `Retirado ${item.label} de la pieza #${selectedTooth}.`,
      accion: 'Eliminación',
    };

    setLocalLogs((prev) => [newLogItem, ...prev]);
  };

  return (
    <aside className="odo-side-inspector" ref={inspectorRef}>
      {/* Cabecera del Inspector */}
      <div className="odo-inspector-card">
        <div className="odo-inspector-header">
          <div className="odo-inspector-avatar-box">
            <span className="odo-inspector-num">#{selectedToothInfo.num}</span>
          </div>
          <div className="odo-inspector-title-area">
            <h4 className="odo-inspector-name">{selectedToothInfo.name}</h4>
            <span className="odo-inspector-quadrant">
              {selectedToothInfo.archName} • {selectedToothInfo.quadrantName}
            </span>
          </div>
        </div>

        {/* Stage Anatómico Unificado */}
        <div className="odo-inspector-unified-stage">
          <div className="odo-visualizer-stage">
            <div className="odo-stage-svg-wrap">
              <ToothSvgPreview
                selectedToothInfo={selectedToothInfo}
                activeTool={activeTool}
                paintMode={paintMode}
                onFaceClick={handleInspectorFaceClick}
                onClearFace={handleClearFace}
              />
            </div>
          </div>

          <ToothAppliedConditionsList
            appliedTreatmentsList={appliedTreatmentsList}
            selectedTooth={selectedTooth}
            toothLogs={toothLogs}
            selectedToothInfo={selectedToothInfo}
          />
        </div>

        {/* Contenido / Datos de la Pieza */}
        <div className="odo-inspector-body">
          {/* PALETA Y SELECTOR DE TRATAMIENTOS DE LA PIEZA */}
          <ToothTreatmentSelector
            selectedToothInfo={selectedToothInfo}
            activeTool={activeTool}
            setActiveTool={setActiveTool}
            applyClinicalCondition={applyClinicalCondition}
            paintMode={paintMode}
            setPaintMode={setPaintMode}
          />

          {/* OPCIONES DE PROCEDIMIENTOS ESPECIALES EN LA PIEZA: ORTODONCIA */}
          {selectedToothInfo.hasOrthoSelected && (
            <div className="odo-inspector-special-card ortho">
              <div className="special-card-head" style={{ color: 'var(--primary)' }}>
                <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <Icon name="tooth" size="xs" />
                  <span>Ortodoncia Activa</span>
                </span>
                <span className="badge info" style={{ fontSize: '10px' }}>
                  {selectedToothInfo.isBimaxActive
                    ? 'Bimaxilar (Ambas Dentaduras)'
                    : `Dentadura ${selectedToothInfo.isUpper ? 'Superior' : 'Inferior'}`}
                </span>
              </div>
              <div className="special-card-row">
                <span>Aparatología:</span>
                <span>{selectedToothInfo.bracketTypeSelected}</span>
              </div>
              <div className="special-card-row">
                <span>Ligadura Elástica:</span>
                <span style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                  <span
                    style={{
                      width: '10px',
                      height: '10px',
                      borderRadius: '50%',
                      background: selectedToothInfo.ligatureColorSelected,
                      display: 'inline-block',
                      boxShadow: '0 1px 3px rgba(0,0,0,0.2)',
                    }}
                  />
                  <span>Colocada</span>
                </span>
              </div>
              <div className="special-card-row">
                <span>Arco de Torsión:</span>
                <span>NiTi .016 Redondo</span>
              </div>
              <div className="special-card-row">
                <span>Aplicar en Dentadura:</span>
                <select
                  className="select select-sm"
                  style={{ height: '26px', fontSize: '11px', fontWeight: 600 }}
                  value={currentOrthoScope}
                  onChange={(e) => handleOrthoScopeChange(e.target.value as any)}
                >
                  <option value="none">-- Retirar Ortodoncia --</option>
                  <option value="both">Ambas Dentaduras (Superior e Inferior)</option>
                  <option value="superior">Solo Dentadura Superior</option>
                  <option value="inferior">Solo Dentadura Inferior</option>
                </select>
              </div>
              <div className="special-card-actions">
                <button
                  type="button"
                  className="btn-special-remove"
                  onClick={() => handleOrthoScopeChange('none')}
                  title="Retirar ortodoncia de todas las arcadas"
                >
                  <Icon name="trash" size="sm" />
                  <span>Retirar Ortodoncia Completa</span>
                </button>
              </div>
            </div>
          )}

          {/* OPCIONES DE PROCEDIMIENTOS ESPECIALES EN LA PIEZA: PUENTE DENTAL */}
          {selectedToothInfo.bridgeSelected ? (
            <div className="odo-inspector-special-card bridge">
              <div className="special-card-head" style={{ color: '#b45309' }}>
                <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <Icon name="layers" size="xs" />
                  <span>Prótesis Fija Plural (Puente)</span>
                </span>
                <span className="badge gold" style={{ fontSize: '10px' }}>
                  {selectedToothInfo.bridgeSelected.bridge.status}
                </span>
              </div>
              <div className="special-card-row">
                <span>Estructura:</span>
                <span>
                  Puente #{selectedToothInfo.bridgeSelected.bridge.startTooth}—#
                  {selectedToothInfo.bridgeSelected.bridge.endTooth}
                </span>
              </div>
              <div className="special-card-row">
                <span>Función en Puente:</span>
                <span
                  style={{
                    color:
                      selectedToothInfo.bridgeSelected.role === 'abutment'
                        ? '#b45309'
                        : '#d97706',
                    fontWeight: 800,
                  }}
                >
                  {selectedToothInfo.bridgeSelected.role === 'abutment'
                    ? 'Pilar de Retención'
                    : 'Póntico Suspendido'}
                </span>
              </div>
              <div className="special-card-row">
                <span>Material Protésico:</span>
                <span>{selectedToothInfo.bridgeSelected.bridge.material}</span>
              </div>
              <div className="special-card-actions">
                <button
                  type="button"
                  className="btn-special-remove"
                  onClick={() => removeBridge(selectedToothInfo.bridgeSelected!.bridge.id)}
                  title="Quitar y desinstalar este puente dental"
                >
                  <Icon name="trash" size="sm" />
                  <span>
                    Quitar Puente #{selectedToothInfo.bridgeSelected.bridge.startTooth}—#
                    {selectedToothInfo.bridgeSelected.bridge.endTooth}
                  </span>
                </button>
              </div>
            </div>
          ) : (
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              style={{
                width: '100%',
                justifyContent: 'center',
                fontSize: '11.5px',
                fontWeight: 700,
              }}
              onClick={() => {
                setNewBridgeStart(selectedToothInfo.num);
                setNewBridgeEnd(
                  selectedToothInfo.num <= 28
                    ? Math.min(28, selectedToothInfo.num + 2)
                    : Math.min(48, selectedToothInfo.num + 2)
                );
                setShowBridgeForm(true);
              }}
              title="Crear un puente dental usando esta pieza como pilar de inicio"
            >
              <Icon name="layers" size="sm" style={{ color: 'var(--gold, #eab308)' }} />
              <span>Crear Puente Fijo desde Pieza #{selectedToothInfo.num}</span>
            </button>
          )}

          {/* Acciones Rápidas */}
          <div className="odo-inspector-actions">
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={() => {
                setOdontoData((prev) => {
                  const copy = { ...prev };
                  delete copy[selectedToothInfo.num];
                  return copy;
                });
                const now = new Date();
                const timeStr = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
                const dateStr = `${String(now.getDate()).padStart(2, '0')}/${String(now.getMonth() + 1).padStart(2, '0')}/${now.getFullYear()}`;
                setLocalLogs((prev) => [
                  {
                    id: `OD-LOG-${Date.now()}`,
                    fecha: dateStr,
                    hora: timeStr,
                    doctor: 'Dra. Valeria Ríos',
                    cop: 'COP 28145',
                    pieza: selectedToothInfo.num,
                    tipo: 'sano',
                    detalle: `Pieza #${selectedToothInfo.num} restablecida completamente a estado sano.`,
                    accion: 'Eliminación',
                  },
                  ...prev,
                ]);
              }}
              style={{ justifyContent: 'center', width: '100%', color: 'var(--ok)' }}
              title="Eliminar todas las patologías y restaurar a estado sano"
            >
              <Icon name="check" size="sm" />
              <span>Marcar Pieza #{selectedToothInfo.num} como Sana</span>
            </button>
          </div>
        </div>
      </div>
    </aside>
  );
};
