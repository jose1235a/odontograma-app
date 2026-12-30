import React, { useMemo } from 'react';
import { Icon } from '../../../shared/components/Icon';
import {
  CaraDental,
  OdontogramaData,
} from '../../../shared/types/dental.types';
import {
  BocaToothCoord,
  DentalBridge,
  FACE_FULL_NAMES,
  OrthoState,
  TOOTH_NAMES,
} from '../types/odontograma.types';
import {
  getFaceConditions,
  getFaceSvgVisual,
  pointsToSmoothSvgPath,
  renderMultiCondGradients,
} from '../helpers/odontogramaSvgHelpers';
import { OdontogramaSpecialBar } from './OdontogramaSpecialBar';

interface OdontogramaDiagramProps {
  dentition: 'perm' | 'temp';
  mouthViewMode: 'boca' | 'ortogonal';
  setMouthViewMode: (m: 'boca' | 'ortogonal') => void;
  selectedTooth: number;
  setSelectedTooth: (n: number) => void;
  odontoData: OdontogramaData;
  handleFaceClick: (toothNum: number, face: CaraDental, e?: React.MouseEvent) => void;
  handleFaceContextMenu?: (toothNum: number, face: CaraDental, e?: React.MouseEvent) => void;
  handleToothClick: (toothNum: number) => void;
  bridges: DentalBridge[];
  removeBridge: (bridgeId: string) => void;
  addBridge: (start: number, end: number, material: 'Zirconio' | 'Metal-Porcelana' | 'Provisorio') => void;
  orthoState: OrthoState;
  setOrthoState: React.Dispatch<React.SetStateAction<OrthoState>>;
  handleOrthoScopeChange: (scope: 'none' | 'both' | 'superior' | 'inferior') => void;
  currentOrthoScope: 'none' | 'both' | 'superior' | 'inferior';
  showBridgeForm: boolean;
  setShowBridgeForm: (show: boolean) => void;
  newBridgeStart: number;
  setNewBridgeStart: (n: number) => void;
  newBridgeEnd: number;
  setNewBridgeEnd: (n: number) => void;
  newBridgeMaterial: 'Zirconio' | 'Metal-Porcelana' | 'Provisorio';
  setNewBridgeMaterial: (m: 'Zirconio' | 'Metal-Porcelana' | 'Provisorio') => void;
  onOpenLegend: () => void;
}

export const OdontogramaDiagram: React.FC<OdontogramaDiagramProps> = ({
  dentition,
  mouthViewMode,
  setMouthViewMode,
  selectedTooth,
  setSelectedTooth,
  odontoData,
  handleFaceClick,
  handleFaceContextMenu,
  handleToothClick,
  bridges,
  removeBridge,
  addBridge,
  orthoState,
  setOrthoState,
  handleOrthoScopeChange,
  currentOrthoScope,
  showBridgeForm,
  setShowBridgeForm,
  newBridgeStart,
  setNewBridgeStart,
  newBridgeEnd,
  setNewBridgeEnd,
  newBridgeMaterial,
  setNewBridgeMaterial,
  onOpenLegend,
}) => {
  // Arcos Permanentes (FDI)
  const permSupDer = [18, 17, 16, 15, 14, 13, 12, 11];
  const permSupIzq = [21, 22, 23, 24, 25, 26, 27, 28];
  const permInfDer = [48, 47, 46, 45, 44, 43, 42, 41];
  const permInfIzq = [31, 32, 33, 34, 35, 36, 37, 38];

  // Arcos Temporales (Deciduos)
  const tempSupDer = [55, 54, 53, 52, 51];
  const tempSupIzq = [61, 62, 63, 64, 65];
  const tempInfDer = [85, 84, 83, 82, 81];
  const tempInfIzq = [71, 72, 73, 74, 75];

  const supDer = dentition === 'perm' ? permSupDer : tempSupDer;
  const supIzq = dentition === 'perm' ? permSupIzq : tempSupIzq;
  const infDer = dentition === 'perm' ? permInfDer : tempInfDer;
  const infIzq = dentition === 'perm' ? permInfIzq : tempInfIzq;

  const allTeethNumbers = useMemo(() => {
    return supDer.concat(supIzq, infDer, infIzq);
  }, [supDer, supIzq, infDer, infIzq]);

  const getTeethInBridge = (start: number, end: number): number[] => {
    const isUpper = (start >= 11 && start <= 28) || (start >= 51 && start <= 65);
    const order = isUpper
      ? [18, 17, 16, 15, 14, 13, 12, 11, 21, 22, 23, 24, 25, 26, 27, 28]
      : [48, 47, 46, 45, 44, 43, 42, 41, 31, 32, 33, 34, 35, 36, 37, 38];
    const idxA = order.indexOf(start);
    const idxB = order.indexOf(end);
    if (idxA === -1 || idxB === -1) return [start, end];
    const minIdx = Math.min(idxA, idxB);
    const maxIdx = Math.max(idxA, idxB);
    return order.slice(minIdx, maxIdx + 1);
  };

  const getBridgeForTooth = (toothNum: number): { bridge: DentalBridge; role: 'abutment' | 'pontic' } | null => {
    for (const b of bridges) {
      const teeth = getTeethInBridge(b.startTooth, b.endTooth);
      if (teeth.includes(toothNum)) {
        const isAbutment = toothNum === b.startTooth || toothNum === b.endTooth;
        return {
          bridge: b,
          role: isAbutment ? 'abutment' : 'pontic',
        };
      }
    }
    return null;
  };

  // Coordenadas anatómicas en boca real
  const bocaRealUpperTeeth: BocaToothCoord[] = dentition === 'perm' ? [
    { n: 18, x: 76, y: 336, rot: -84, type: 'molar' },
    { n: 17, x: 122, y: 282, rot: -76, type: 'molar' },
    { n: 16, x: 178, y: 234, rot: -66, type: 'molar' },
    { n: 15, x: 242, y: 194, rot: -54, type: 'molar' },
    { n: 14, x: 308, y: 162, rot: -40, type: 'molar' },
    { n: 13, x: 372, y: 138, rot: -26, type: 'canine' },
    { n: 12, x: 432, y: 122, rot: -13, type: 'incisor' },
    { n: 11, x: 479, y: 116, rot: -4, type: 'incisor' },
    { n: 21, x: 521, y: 116, rot: 4, type: 'incisor' },
    { n: 22, x: 568, y: 122, rot: 13, type: 'incisor' },
    { n: 23, x: 628, y: 138, rot: 26, type: 'canine' },
    { n: 24, x: 692, y: 162, rot: 40, type: 'molar' },
    { n: 25, x: 758, y: 194, rot: 54, type: 'molar' },
    { n: 26, x: 822, y: 234, rot: 66, type: 'molar' },
    { n: 27, x: 878, y: 282, rot: 76, type: 'molar' },
    { n: 28, x: 924, y: 336, rot: 84, type: 'molar' },
  ] : [
    { n: 55, x: 178, y: 240, rot: -68, type: 'molar' },
    { n: 54, x: 272, y: 185, rot: -48, type: 'molar' },
    { n: 53, x: 360, y: 146, rot: -28, type: 'canine' },
    { n: 52, x: 425, y: 126, rot: -15, type: 'incisor' },
    { n: 51, x: 478, y: 116, rot: -4, type: 'incisor' },
    { n: 61, x: 522, y: 116, rot: 4, type: 'incisor' },
    { n: 62, x: 575, y: 126, rot: 15, type: 'incisor' },
    { n: 63, x: 640, y: 146, rot: 28, type: 'canine' },
    { n: 64, x: 728, y: 185, rot: 48, type: 'molar' },
    { n: 65, x: 822, y: 240, rot: 68, type: 'molar' },
  ];

  const bocaRealLowerTeeth: BocaToothCoord[] = dentition === 'perm' ? [
    { n: 48, x: 76, y: 404, rot: -84, type: 'molar' },
    { n: 47, x: 122, y: 458, rot: -76, type: 'molar' },
    { n: 46, x: 178, y: 506, rot: -66, type: 'molar' },
    { n: 45, x: 242, y: 546, rot: -54, type: 'molar' },
    { n: 44, x: 308, y: 578, rot: -40, type: 'molar' },
    { n: 43, x: 372, y: 602, rot: -26, type: 'canine' },
    { n: 42, x: 432, y: 618, rot: -13, type: 'incisor' },
    { n: 41, x: 479, y: 624, rot: -4, type: 'incisor' },
    { n: 31, x: 521, y: 624, rot: 4, type: 'incisor' },
    { n: 32, x: 568, y: 618, rot: 13, type: 'incisor' },
    { n: 33, x: 628, y: 602, rot: 26, type: 'canine' },
    { n: 34, x: 692, y: 578, rot: 40, type: 'molar' },
    { n: 35, x: 758, y: 546, rot: 54, type: 'molar' },
    { n: 36, x: 822, y: 506, rot: 66, type: 'molar' },
    { n: 37, x: 878, y: 458, rot: 76, type: 'molar' },
    { n: 38, x: 924, y: 404, rot: 84, type: 'molar' },
  ] : [
    { n: 85, x: 178, y: 500, rot: -68, type: 'molar' },
    { n: 84, x: 272, y: 555, rot: -48, type: 'molar' },
    { n: 83, x: 360, y: 594, rot: -28, type: 'canine' },
    { n: 82, x: 425, y: 614, rot: -15, type: 'incisor' },
    { n: 81, x: 478, y: 624, rot: -4, type: 'incisor' },
    { n: 71, x: 522, y: 624, rot: 4, type: 'incisor' },
    { n: 72, x: 575, y: 614, rot: 15, type: 'incisor' },
    { n: 73, x: 640, y: 594, rot: 28, type: 'canine' },
    { n: 74, x: 728, y: 555, rot: 48, type: 'molar' },
    { n: 75, x: 822, y: 500, rot: 68, type: 'molar' },
  ];

  const bocaCoordsMap = useMemo(() => {
    const map = new Map<number, BocaToothCoord>();
    bocaRealUpperTeeth.forEach((t) => map.set(t.n, t));
    bocaRealLowerTeeth.forEach((t) => map.set(t.n, t));
    return map;
  }, [bocaRealUpperTeeth, bocaRealLowerTeeth]);

  const upperOrthoTeeth = [17, 16, 15, 14, 13, 12, 11, 21, 22, 23, 24, 25, 26, 27];
  const upperWirePoints = useMemo(() => {
    return upperOrthoTeeth
      .map((num) => {
        const t = bocaCoordsMap.get(num);
        if (!t) return null;
        const rad = (t.rot * Math.PI) / 180;
        const R = 21;
        return {
          tooth: t,
          x: t.x + R * Math.sin(rad),
          y: t.y - R * Math.cos(rad),
        };
      })
      .filter((p): p is { tooth: BocaToothCoord; x: number; y: number } => Boolean(p));
  }, [bocaCoordsMap]);

  const upperWirePath = useMemo(() => {
    return pointsToSmoothSvgPath(upperWirePoints);
  }, [upperWirePoints]);

  const lowerOrthoTeeth = [47, 46, 45, 44, 43, 42, 41, 31, 32, 33, 34, 35, 36, 37];
  const lowerWirePoints = useMemo(() => {
    return lowerOrthoTeeth
      .map((num) => {
        const t = bocaCoordsMap.get(num);
        if (!t) return null;
        const rad = (t.rot * Math.PI) / 180;
        const R = 21;
        return {
          tooth: t,
          x: t.x + R * Math.sin(rad),
          y: t.y + R * Math.cos(rad),
        };
      })
      .filter((p): p is { tooth: BocaToothCoord; x: number; y: number } => Boolean(p));
  }, [bocaCoordsMap]);

  const lowerWirePath = useMemo(() => {
    return pointsToSmoothSvgPath(lowerWirePoints);
  }, [lowerWirePoints]);

  const renderBocaRealTooth = (t: BocaToothCoord, isUpper: boolean) => {
    const num = t.n;
    const toothData = odontoData[num] || { f: {} };
    const faces = toothData.f || {};
    const whole = toothData.whole;
    const isSelected = selectedTooth === num;
    const isAbsent = whole === 'ausente';

    const topFace: CaraDental = isUpper ? 'V' : 'L';
    const bottomFace: CaraDental = isUpper ? 'P' : 'V';

    const isQuadrant1or4 =
      (num >= 11 && num <= 18) ||
      (num >= 41 && num <= 48) ||
      (num >= 51 && num <= 55) ||
      (num >= 81 && num <= 85);

    const rightFace: CaraDental = isQuadrant1or4 ? 'M' : 'D';
    const leftFace: CaraDental = isQuadrant1or4 ? 'D' : 'M';
    const centerFace: CaraDental = 'O';

    const getFaceTitle = (faceKey: CaraDental) => {
      const conds = getFaceConditions(faces[faceKey]);
      const condText = conds.length > 0 ? ` [${conds.map((c) => c.toUpperCase()).join(' + ')}]` : ' [Sano]';
      return `Pieza ${num} — Cara ${FACE_FULL_NAMES[faceKey]} (${faceKey})${condText}`;
    };

    const renderBocaFacePath = (faceKey: CaraDental, d: string, classNameExtra: string) => {
      const visual = getFaceSvgVisual(faces[faceKey], `boca-grad-${num}-${faceKey}`);
      return (
        <path
          key={faceKey}
          className={`face ${classNameExtra} ${visual.className.replace('face', '').trim()}`}
          fill={visual.fill}
          style={visual.style}
          d={d}
          onClick={(e) => handleFaceClick(num, faceKey, e)}
          onContextMenu={(e) => {
            e.preventDefault();
            e.stopPropagation();
            if (handleFaceContextMenu) {
              handleFaceContextMenu(num, faceKey, e);
            } else {
              handleFaceClick(num, faceKey, e);
            }
          }}
        >
          <title>{getFaceTitle(faceKey)}</title>
        </path>
      );
    };

    let pathologyDotColor: string | null = null;
    if (whole === 'ausente') pathologyDotColor = 'var(--danger, #ef4444)';
    else if (whole === 'implante') pathologyDotColor = 'var(--teal, #06b6d4)';
    else if (whole === 'corona') pathologyDotColor = 'var(--gold, #eab308)';
    else if (whole === 'endo') pathologyDotColor = 'var(--purple, #a855f7)';
    else if (faces) {
      const allConds = Object.values(faces).flatMap((c) => getFaceConditions(c));
      if (allConds.includes('caries')) pathologyDotColor = 'var(--danger, #ef4444)';
      else if (allConds.includes('fractura')) pathologyDotColor = 'var(--warn, #f59e0b)';
      else if (allConds.includes('obtur')) pathologyDotColor = 'var(--info, #3b82f6)';
      else if (allConds.includes('sellante')) pathologyDotColor = 'var(--ok, #10b981)';
    }

    let facePolygons: React.ReactNode = null;

    if (t.type === 'molar') {
      facePolygons = (
        <g className="tooth-crown-molar">
          <defs>{renderMultiCondGradients(faces, `boca-grad-${num}`)}</defs>
          <path
            d="M -16,-14 C -8,-17 8,-17 16,-14 C 20,-8 20,8 16,14 C 8,17 -8,17 -16,14 C -20,8 -20,-8 -16,-14 Z"
            fill="url(#enamelToothGrad)"
            stroke="var(--tooth-stroke, #94a3b8)"
            strokeWidth="1.2"
          />
          {renderBocaFacePath(topFace, "M -16,-14 C -8,-17 8,-17 16,-14 L 10,-6 L -10,-6 Z", "face-v")}
          {renderBocaFacePath(bottomFace, "M -10,6 L 10,6 L 16,14 C 8,17 -8,17 -16,14 Z", "face-p")}
          {renderBocaFacePath(rightFace, "M 10,-6 L 16,-14 C 20,-8 20,8 16,14 L 10,6 Z", "face-r")}
          {renderBocaFacePath(leftFace, "M -16,-14 L -10,-6 L -10,6 L -16,14 C -20,8 -20,-8 -16,-14 Z", "face-l")}
          {renderBocaFacePath(centerFace, "M -10,-6 L 10,-6 L 10,6 L -10,6 Z", "face-o")}
        </g>
      );
    } else if (t.type === 'canine') {
      facePolygons = (
        <g className="tooth-crown-canine">
          <defs>{renderMultiCondGradients(faces, `boca-grad-${num}`)}</defs>
          <path
            d="M 0,-16 C 6,-14 12,-8 13,-2 C 12,8 7,16 0,16 C -7,16 -12,8 -13,-2 C -12,-8 -6,-14 0,-16 Z"
            fill="url(#enamelToothGrad)"
            stroke="var(--tooth-stroke, #94a3b8)"
            strokeWidth="1.2"
          />
          {renderBocaFacePath(topFace, "M 0,-16 C 6,-13 9,-10 11,-7 L 3,-2.5 L 0,-5 L -3,-2.5 L -11,-7 C -9,-10 -6,-13 0,-16 Z", "face-v")}
          {renderBocaFacePath(bottomFace, "M 0,5 L 3,2.5 L 10,7 C 9,11 6,15 0,16 C -6,15 -9,11 -10,7 L -3,2.5 L 0,5 Z", "face-p")}
          {renderBocaFacePath(rightFace, "M 3,-2.5 L 6,0 L 3,2.5 L 10,7 C 12.5,3 13,-1 11,-7 Z", "face-r")}
          {renderBocaFacePath(leftFace, "M -3,-2.5 L -6,0 L -3,2.5 L -10,7 C -12.5,3 -13,-1 -11,-7 Z", "face-l")}
          {renderBocaFacePath(centerFace, "M 0,-5 L 6,0 L 0,5 L -6,0 Z", "face-o")}
        </g>
      );
    } else {
      facePolygons = (
        <g className="tooth-crown-incisor">
          <defs>{renderMultiCondGradients(faces, `boca-grad-${num}`)}</defs>
          <path
            d="M -15,-10 C -6,-11 6,-11 15,-10 C 16,-4 15,4 13,10 C 6,11 -6,11 -13,10 C -15,4 -16,-4 -15,-10 Z"
            fill="url(#enamelToothGrad)"
            stroke="var(--tooth-stroke, #94a3b8)"
            strokeWidth="1.2"
          />
          {renderBocaFacePath(topFace, "M -15,-10 C -6,-11 6,-11 15,-10 L 10,-3 L -10,-3 Z", "face-v")}
          {renderBocaFacePath(bottomFace, "M -10,3 L 10,3 L 13,10 C 6,11 -6,11 -13,10 Z", "face-p")}
          {renderBocaFacePath(rightFace, "M 10,-3 L 15,-10 C 16,-4 15,4 13,10 L 10,3 Z", "face-r")}
          {renderBocaFacePath(leftFace, "M -15,-10 L -10,-3 L -10,3 L -13,10 C -15,4 -16,-4 -15,-10 Z", "face-l")}
          {renderBocaFacePath(centerFace, "M -10,-3 L 10,-3 L 10,3 L -10,3 Z", "face-o")}
        </g>
      );
    }

    const rad = (t.rot * Math.PI) / 180;
    const bx = Math.round(38 * Math.sin(rad));
    const by = Math.round((isUpper ? -38 : 38) * Math.cos(rad));

    return (
      <g
        key={t.n}
        className={`mouth-real-tooth-node ${isSelected ? 'selected' : ''}`}
        onClick={() => handleToothClick(num)}
        transform={`translate(${t.x}, ${t.y})`}
        style={{ cursor: 'pointer' }}
      >
        <g transform={`rotate(${t.rot}) scale(1.38)`} className={isAbsent ? 'tooth-absent-ghost' : ''}>
          {facePolygons}

          {whole === 'endo' && (
            <line x1="0" y1="-16" x2="0" y2="16" stroke="var(--purple, #a855f7)" strokeWidth="4.4" strokeLinecap="round" className="overlay-shape" />
          )}
          {whole === 'corona' && (
            <circle cx="0" cy="0" r="18" fill="none" stroke="var(--gold, #eab308)" strokeWidth="3.8" className="overlay-shape" />
          )}
          {whole === 'implante' && (
            <g className="overlay-shape">
              <polygon points="0,-8.5 6,-4.2 6,4.2 0,8.5 -6,4.2 -6,-4.2" fill="var(--teal, #06b6d4)" stroke="#0891b2" strokeWidth="1.4" />
              <line x1="-10" y1="0" x2="10" y2="0" stroke="var(--teal, #06b6d4)" strokeWidth="2.2" />
            </g>
          )}
          {isAbsent && (
            <g className="overlay-shape">
              <line x1="-16" y1="-16" x2="16" y2="16" stroke="var(--danger, #ef4444)" strokeWidth="3.6" strokeLinecap="round" />
              <line x1="16" y1="-16" x2="-16" y2="16" stroke="var(--danger, #ef4444)" strokeWidth="3.6" strokeLinecap="round" />
            </g>
          )}
        </g>

        {/* Badge numérico con desplazamiento radial ergonómico */}
        <g transform={`translate(${bx}, ${by})`} className="tooth-badge-group">
          <rect
            x={-12}
            y={-9}
            width={24}
            height={18}
            rx={5}
            fill={isSelected ? 'var(--primary, #3b82f6)' : 'var(--surface, #ffffff)'}
            stroke={isSelected ? 'var(--primary, #3b82f6)' : 'var(--border, #cbd5e1)'}
            strokeWidth={isSelected ? '2' : '1.2'}
            filter="drop-shadow(0 2px 4px rgba(0,0,0,0.15))"
          />
          <text
            x={0}
            y={0.5}
            textAnchor="middle"
            dominantBaseline="central"
            fontSize="9.5"
            fontWeight="800"
            fill={isSelected ? '#ffffff' : 'var(--text-soft, #334155)'}
          >
            {num}
          </text>
          {pathologyDotColor && (
            <circle cx={9} cy={-7} r={3.5} fill={pathologyDotColor} stroke="#ffffff" strokeWidth={1.2} />
          )}
        </g>
      </g>
    );
  };

  const renderSingleTooth = (num: number) => {
    const toothData = odontoData[num] || { f: {} };
    const faces = toothData.f || {};
    const whole = toothData.whole;
    const isSelected = selectedTooth === num;
    const isAbsent = whole === 'ausente';

    const isUpper = (num >= 11 && num <= 28) || (num >= 51 && num <= 65);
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

    const getFaceTitle = (faceKey: CaraDental) => {
      const conds = getFaceConditions(faces[faceKey]);
      const condText = conds.length > 0 ? ` [${conds.map((c) => c.toUpperCase()).join(' + ')}]` : ' [Sano]';
      return `Pieza ${num} — Cara ${FACE_FULL_NAMES[faceKey]} (${faceKey})${condText}`;
    };

    const renderFacePolygon = (faceKey: CaraDental, points: string) => {
      const visual = getFaceSvgVisual(faces[faceKey], `ortho-grad-${num}-${faceKey}`);
      return (
        <polygon
          key={faceKey}
          className={visual.className}
          fill={visual.fill}
          style={visual.style}
          points={points}
          onClick={(e) => handleFaceClick(num, faceKey, e)}
          onContextMenu={(e) => {
            e.preventDefault();
            e.stopPropagation();
            if (handleFaceContextMenu) {
              handleFaceContextMenu(num, faceKey, e);
            } else {
              handleFaceClick(num, faceKey, e);
            }
          }}
        >
          <title>{getFaceTitle(faceKey)}</title>
        </polygon>
      );
    };

    const bridgeInfo = getBridgeForTooth(num);
    const isPillar = bridgeInfo?.role === 'abutment';
    const isPontic = bridgeInfo?.role === 'pontic';

    const isExcluded = (isUpper ? orthoState.superior.excludedTeeth : orthoState.inferior.excludedTeeth)?.includes(num);
    const hasUpperOrtho = isUpper && orthoState.superior.active && (num !== 18 && num !== 28) && !isExcluded;
    const hasLowerOrtho = !isUpper && orthoState.inferior.active && (num !== 48 && num !== 38) && !isExcluded;
    const hasOrthoTooth = hasUpperOrtho || hasLowerOrtho;
    const currentLigatureColor = isUpper ? orthoState.superior.ligatureColor : orthoState.inferior.ligatureColor;
    const currentBracketType = isUpper ? orthoState.superior.bracketType : orthoState.inferior.bracketType;
    const isSapphire = currentBracketType === 'Zafiro Estético';

    return (
      <div
        key={num}
        className={`tooth ${isSelected ? 'sel' : ''} ${isAbsent ? 'absent' : ''} ${isPillar ? 'in-bridge-abutment' : ''} ${isPontic ? 'in-bridge-pontic' : ''}`}
        onClick={() => handleToothClick(num)}
        title={`Pieza ${num}: ${TOOTH_NAMES[num] || ''}${isPillar ? ' (Pilar de Puente)' : isPontic ? ' (Póntico de Puente)' : ''}${hasOrthoTooth ? ' [Bracket ' + currentBracketType + ']' : ''}`}
      >
        <div className="num-pill">{num}</div>
        <svg viewBox="0 0 44 44" aria-label={`Pieza dental ${num}`}>
          <defs>{renderMultiCondGradients(faces, `ortho-grad-${num}`)}</defs>
          {renderFacePolygon(topFace, "0,0 44,0 33,11 11,11")}
          {renderFacePolygon(rightFace, "44,0 44,44 33,33 33,11")}
          {renderFacePolygon(bottomFace, "0,44 44,44 33,33 11,33")}
          {renderFacePolygon(leftFace, "0,0 11,11 11,33 0,44")}
          {renderFacePolygon(centerFace, "11,11 33,11 33,33 11,33")}

          {whole === 'endo' && (
            <line x1="22" y1="2" x2="22" y2="42" stroke="var(--purple, #a855f7)" strokeWidth="3.8" className="overlay-shape" />
          )}
          {whole === 'corona' && (
            <circle cx="22" cy="22" r="18" fill="none" stroke="var(--gold, #eab308)" strokeWidth="3" className="overlay-shape" />
          )}
          {whole === 'implante' && (
            <line x1="22" y1="2" x2="22" y2="42" stroke="var(--teal, #06b6d4)" strokeWidth="3.5" strokeDasharray="3 3" className="overlay-shape" />
          )}
          {whole === 'ausente' && (
            <g className="overlay-shape">
              <line x1="4" y1="4" x2="40" y2="40" stroke="var(--danger, #ef4444)" strokeWidth="3" />
              <line x1="40" y1="4" x2="4" y2="40" stroke="var(--danger, #ef4444)" strokeWidth="3" />
            </g>
          )}

          {isPillar && (
            <circle cx="22" cy="22" r="19" fill="none" stroke="var(--gold, #eab308)" strokeWidth="3" strokeDasharray="5 2.5" className="overlay-shape" />
          )}
          {isPontic && (
            <g className="overlay-shape">
              <line x1="0" y1="22" x2="44" y2="22" stroke="var(--gold, #eab308)" strokeWidth="6" strokeLinecap="round" />
              <circle cx="22" cy="22" r="9" fill="var(--gold, #eab308)" stroke="#b45309" strokeWidth="1" />
              <text x="22" y="22.5" textAnchor="middle" dominantBaseline="central" fontSize="7" fontWeight="900" fill="#ffffff">P</text>
            </g>
          )}

          {hasUpperOrtho && !isAbsent && (
            <g className="ortho-fdi-bracket">
              <line x1="0" y1="5.5" x2="44" y2="5.5" stroke="#94a3b8" strokeWidth="2.4" />
              <line x1="0" y1="5.5" x2="44" y2="5.5" stroke="#ffffff" strokeWidth="0.8" opacity="0.9" />
              <rect x="16" y="1" width="12" height="9" rx="1.5" fill={isSapphire ? 'rgba(255,255,255,0.92)' : 'url(#bracketMetalGrad)'} stroke={isSapphire ? '#93c5fd' : '#334155'} strokeWidth="0.8" />
              <line x1="16" y1="5.5" x2="28" y2="5.5" stroke="#0f172a" strokeWidth="1" />
              <rect x="18" y="2" width="8" height="7" rx="1.5" fill="none" stroke={isSapphire ? '#38bdf8' : currentLigatureColor} strokeWidth="1.5" />
            </g>
          )}

          {hasLowerOrtho && !isAbsent && (
            <g className="ortho-fdi-bracket">
              <line x1="0" y1="38.5" x2="44" y2="38.5" stroke="#94a3b8" strokeWidth="2.4" />
              <line x1="0" y1="38.5" x2="44" y2="38.5" stroke="#ffffff" strokeWidth="0.8" opacity="0.9" />
              <rect x="16" y="34" width="12" height="9" rx="1.5" fill={isSapphire ? 'rgba(255,255,255,0.92)' : 'url(#bracketMetalGrad)'} stroke={isSapphire ? '#93c5fd' : '#334155'} strokeWidth="0.8" />
              <line x1="16" y1="38.5" x2="28" y2="38.5" stroke="#0f172a" strokeWidth="1" />
              <rect x="18" y="35" width="8" height="7" rx="1.5" fill="none" stroke={isSapphire ? '#38bdf8' : currentLigatureColor} strokeWidth="1.5" />
            </g>
          )}
        </svg>

        {isPillar && <span className="bridge-role-pill abutment">PILAR</span>}
        {isPontic && <span className="bridge-role-pill pontic">PÓNTICO</span>}
      </div>
    );
  };

  return (
    <div className="odo-chart-col">
      <div className="odo-box">
        <div className="odo-box-head">
          <div className="odo-box-title">
            <Icon name="tooth" size="sm" style={{ color: 'var(--primary)' }} />
            <span>
              Odontograma Anatómico FDI — Dentición{' '}
              {dentition === 'perm' ? 'Permanente (32)' : 'Temporal / Decidua (20)'}
            </span>
          </div>
          <div className="odo-view-switch-tabs">
            <button
              type="button"
              className={`odo-view-btn ${mouthViewMode === 'boca' ? 'active' : ''}`}
              onClick={() => setMouthViewMode('boca')}
              title="Vista Anatómica de Boca Real Abierta con Dientes y Encías"
            >
              <Icon name="eye" size="xs" />
              <span>Boca Real Anatómica</span>
            </button>
            <button
              type="button"
              className={`odo-view-btn ${mouthViewMode === 'ortogonal' ? 'active' : ''}`}
              onClick={() => setMouthViewMode('ortogonal')}
              title="Vista Ortogonal Esquemática FDI por Cuadrantes"
            >
              <Icon name="grid" size="xs" />
              <span>Vista Ortogonal FDI</span>
            </button>
            <button
              type="button"
              className="odo-view-btn odo-legend-nav-btn"
              onClick={onOpenLegend}
              title="Ver catálogo y leyenda de tratamientos odontológicos (Norma FDI)"
            >
              <Icon name="tag" size="sm" />
              <span>Leyenda</span>
            </button>
          </div>
        </div>

        {/* BARRA DE PROCEDIMIENTOS ESPECIALES: PUENTES & BRACKETS */}
        <OdontogramaSpecialBar
          currentOrthoScope={currentOrthoScope}
          onOrthoScopeChange={handleOrthoScopeChange}
          orthoState={orthoState}
          setOrthoState={setOrthoState}
          bridges={bridges}
          showBridgeForm={showBridgeForm}
          setShowBridgeForm={setShowBridgeForm}
          newBridgeStart={newBridgeStart}
          setNewBridgeStart={setNewBridgeStart}
          newBridgeEnd={newBridgeEnd}
          setNewBridgeEnd={setNewBridgeEnd}
          newBridgeMaterial={newBridgeMaterial}
          setNewBridgeMaterial={setNewBridgeMaterial}
          onAddBridge={addBridge}
          onRemoveBridge={removeBridge}
          selectedTooth={selectedTooth}
          allTeethNumbers={allTeethNumbers}
        />

        {mouthViewMode === 'boca' ? (
          <div className="mouth-real-scroll">
            <div className="mouth-real-canvas">
              <svg
                viewBox="0 0 1000 740"
                className="mouth-real-svg"
                role="img"
                aria-label="Odontograma Anatómico Boca Real"
              >
                <defs>
                  <radialGradient id="mouthBackdropGrad" cx="50%" cy="50%" r="55%">
                    <stop offset="0%" stopColor="#1a0b12" />
                    <stop offset="50%" stopColor="#2c111c" />
                    <stop offset="85%" stopColor="#18070e" />
                    <stop offset="100%" stopColor="#0f0408" />
                  </radialGradient>

                  <linearGradient id="enamelToothGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#ffffff" />
                    <stop offset="65%" stopColor="#f8fafc" />
                    <stop offset="100%" stopColor="#e2e8f0" />
                  </linearGradient>

                  <linearGradient id="gingivaGradUpper" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#f472b6" />
                    <stop offset="35%" stopColor="#fb7185" />
                    <stop offset="70%" stopColor="#e11d48" />
                    <stop offset="100%" stopColor="#be123c" />
                  </linearGradient>

                  <linearGradient id="gingivaGradLower" x1="0%" y1="100%" x2="0%" y2="0%">
                    <stop offset="0%" stopColor="#f472b6" />
                    <stop offset="35%" stopColor="#fb7185" />
                    <stop offset="70%" stopColor="#e11d48" />
                    <stop offset="100%" stopColor="#be123c" />
                  </linearGradient>

                  <radialGradient id="palateGrad" cx="50%" cy="30%" r="65%">
                    <stop offset="0%" stopColor="#fda4af" stopOpacity="0.45" />
                    <stop offset="60%" stopColor="#f43f5e" stopOpacity="0.25" />
                    <stop offset="100%" stopColor="#be123c" stopOpacity="0.05" />
                  </radialGradient>

                  <radialGradient id="tongueGrad" cx="50%" cy="65%" r="60%">
                    <stop offset="0%" stopColor="#fb7185" stopOpacity="0.85" />
                    <stop offset="45%" stopColor="#f43f5e" stopOpacity="0.75" />
                    <stop offset="80%" stopColor="#e11d48" stopOpacity="0.65" />
                    <stop offset="100%" stopColor="#881337" stopOpacity="0.4" />
                  </radialGradient>

                  <filter id="softMouthShadow" x="-10%" y="-10%" width="120%" height="120%">
                    <feDropShadow dx="0" dy="3" stdDeviation="5" floodColor="#000000" floodOpacity="0.35" />
                  </filter>

                  <linearGradient id="bridgeGoldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#d97706" />
                    <stop offset="35%" stopColor="#f59e0b" />
                    <stop offset="70%" stopColor="#fbbf24" />
                    <stop offset="100%" stopColor="#b45309" />
                  </linearGradient>

                  <linearGradient id="bridgeZirconiaGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#cbd5e1" />
                    <stop offset="35%" stopColor="#ffffff" />
                    <stop offset="70%" stopColor="#f1f5f9" />
                    <stop offset="100%" stopColor="#94a3b8" />
                  </linearGradient>

                  <linearGradient id="bracketMetalGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#cbd5e1" />
                    <stop offset="30%" stopColor="#ffffff" />
                    <stop offset="60%" stopColor="#94a3b8" />
                    <stop offset="100%" stopColor="#64748b" />
                  </linearGradient>
                </defs>

                {/* Fondo Cavidad Bucal Profunda */}
                <rect x="0" y="0" width="1000" height="740" rx="20" fill="url(#mouthBackdropGrad)" />

                {/* Contorno labial exterior amplio */}
                <ellipse
                  cx="500"
                  cy="370"
                  rx="485"
                  ry="345"
                  fill="none"
                  stroke="#881337"
                  strokeWidth="3"
                  strokeOpacity="0.35"
                />

                {/* Paladar duro anatómico (Maxilar Superior) ampliado */}
                <path
                  d="M 130,265 C 180,170 320,115 500,115 C 680,115 820,170 870,265 C 800,335 680,355 500,355 C 320,355 200,335 130,265 Z"
                  fill="url(#palateGrad)"
                />
                <line x1="500" y1="118" x2="500" y2="350" stroke="#fda4af" strokeWidth="1.6" strokeDasharray="3 3" opacity="0.6" />
                <path d="M 440,148 Q 500,156 560,148" stroke="#fda4af" strokeWidth="1.3" fill="none" opacity="0.5" />
                <path d="M 415,182 Q 500,192 585,182" stroke="#fda4af" strokeWidth="1.3" fill="none" opacity="0.45" />
                <path d="M 395,218 Q 500,230 605,218" stroke="#fda4af" strokeWidth="1.3" fill="none" opacity="0.4" />
                <path d="M 380,256 Q 500,270 620,256" stroke="#fda4af" strokeWidth="1.3" fill="none" opacity="0.35" />

                {/* Encía Maxilar Superior continua extendida hacia los costados */}
                <path
                  d="M 24,360 C 65,200 240,65 500,65 C 760,65 935,200 976,360 C 930,350 860,240 500,135 C 140,240 70,350 24,360 Z"
                  fill="url(#gingivaGradUpper)"
                  filter="url(#softMouthShadow)"
                  opacity="0.95"
                />

                {/* Lengua Mandibular Inferior (Dorso lingual) ampliada */}
                <path
                  d="M 160,445 C 215,370 340,340 500,340 C 660,340 785,370 840,445 C 785,555 660,585 500,585 C 340,585 215,555 160,445 Z"
                  fill="url(#tongueGrad)"
                />
                <line x1="500" y1="345" x2="500" y2="575" stroke="#881337" strokeWidth="2.2" strokeLinecap="round" opacity="0.55" />
                <ellipse cx="500" cy="425" rx="55" ry="22" fill="#fda4af" opacity="0.15" />

                {/* Encía Mandibular Inferior continua extendida hacia los costados */}
                <path
                  d="M 24,380 C 65,540 240,675 500,675 C 760,675 935,540 976,380 C 930,390 860,500 500,605 C 140,500 70,390 24,380 Z"
                  fill="url(#gingivaGradLower)"
                  filter="url(#softMouthShadow)"
                  opacity="0.95"
                />

                {/* Plano Oclusal Intermaxilar Guía sutil */}
                <line
                  x1="20"
                  y1="370"
                  x2="980"
                  y2="370"
                  stroke="#475569"
                  strokeWidth="1.2"
                  strokeDasharray="4 4"
                  strokeOpacity="0.35"
                />

                {/* Etiquetas anatómicas con espacio despejado */}
                <text x="500" y="32" textAnchor="middle" fill="#f472b6" fontSize="11" fontWeight="800" letterSpacing="1.5">
                  MAXILAR SUPERIOR — LABIAL / VESTIBULAR
                </text>
                <text x="500" y="718" textAnchor="middle" fill="#f472b6" fontSize="11" fontWeight="800" letterSpacing="1.5">
                  MANDÍBULA INFERIOR — LABIAL / VESTIBULAR
                </text>

                {/* DIENTES ARCADA SUPERIOR */}
                <g className="boca-real-upper-arch">
                  {bocaRealUpperTeeth.map((t) => renderBocaRealTooth(t, true))}
                </g>

                {/* DIENTES ARCADA INFERIOR */}
                <g className="boca-real-lower-arch">
                  {bocaRealLowerTeeth.map((t) => renderBocaRealTooth(t, false))}
                </g>

                {/* PUENTES DENTALES ANATÓMICOS EN BOCA REAL */}
                <g className="boca-real-bridges">
                  {bridges.map((bridge) => {
                    const teethInBridge = getTeethInBridge(bridge.startTooth, bridge.endTooth);
                    const coords = teethInBridge
                      .map((num) => bocaCoordsMap.get(num))
                      .filter((c): c is BocaToothCoord => Boolean(c));

                    if (coords.length < 2) return null;

                    const bridgePath = pointsToSmoothSvgPath(coords);
                    const isZirconia = bridge.material === 'Zirconio';

                    return (
                      <g key={bridge.id} className="boca-real-bridge-group">
                        <path
                          d={bridgePath}
                          fill="none"
                          stroke="rgba(0,0,0,0.5)"
                          strokeWidth="13"
                          strokeLinecap="round"
                          filter="blur(2px)"
                        />
                        <path
                          d={bridgePath}
                          fill="none"
                          stroke={isZirconia ? 'url(#bridgeZirconiaGrad)' : 'url(#bridgeGoldGrad)'}
                          strokeWidth="9.5"
                          strokeLinecap="round"
                          className="boca-real-bridge-path"
                        />
                        <path
                          d={bridgePath}
                          fill="none"
                          stroke="#ffffff"
                          strokeWidth="2.4"
                          strokeLinecap="round"
                          opacity="0.85"
                        />

                        {coords.map((c, idx) => {
                          const isPillar = idx === 0 || idx === coords.length - 1;
                          if (isPillar) {
                            return (
                              <circle
                                key={`pillar-${c.n}`}
                                cx={c.x}
                                cy={c.y}
                                r="18"
                                fill="none"
                                stroke={isZirconia ? '#38bdf8' : 'var(--gold, #eab308)'}
                                strokeWidth="3.4"
                                strokeDasharray="4 2"
                              />
                            );
                          } else {
                            return (
                              <g key={`pontic-${c.n}`}>
                                <circle
                                  cx={c.x}
                                  cy={c.y}
                                  r="13"
                                  fill={isZirconia ? 'url(#bridgeZirconiaGrad)' : 'url(#bridgeGoldGrad)'}
                                  stroke="#b45309"
                                  strokeWidth="1.2"
                                />
                                <text
                                  x={c.x}
                                  y={c.y + 0.5}
                                  textAnchor="middle"
                                  dominantBaseline="central"
                                  fontSize="8"
                                  fontWeight="900"
                                  fill="#1e293b"
                                >
                                  P
                                </text>
                              </g>
                            );
                          }
                        })}
                      </g>
                    );
                  })}
                </g>

                {/* ORTODONCIA ARCADA SUPERIOR */}
                {orthoState.superior.active && (
                  <g className="boca-real-ortho superior-ortho">
                    <path
                      d={upperWirePath}
                      fill="none"
                      stroke="rgba(0,0,0,0.45)"
                      strokeWidth="5"
                      strokeLinecap="round"
                      filter="blur(1.5px)"
                    />
                    <path
                      d={upperWirePath}
                      fill="none"
                      stroke="#94a3b8"
                      strokeWidth="2.8"
                      strokeLinecap="round"
                    />
                    <path
                      d={upperWirePath}
                      fill="none"
                      stroke="#ffffff"
                      strokeWidth="0.9"
                      strokeLinecap="round"
                      opacity="0.9"
                    />

                    {upperWirePoints.map(({ tooth, x, y }) => {
                      const isAbsent = odontoData[tooth.n]?.whole === 'ausente';
                      const isExcluded = orthoState.superior.excludedTeeth?.includes(tooth.n);
                      if (isAbsent || isExcluded) return null;
                      const isSapphire = orthoState.superior.bracketType === 'Zafiro Estético';

                      return (
                        <g
                          key={`bracket-sup-${tooth.n}`}
                          transform={`translate(${x}, ${y}) rotate(${tooth.rot})`}
                          className="ortho-bracket-node"
                          onClick={(e) => {
                            e.stopPropagation();
                            setSelectedTooth(tooth.n);
                          }}
                        >
                          <title>{`Pieza ${tooth.n}: Bracket ${orthoState.superior.bracketType}`}</title>
                          <rect
                            x="-6"
                            y="-4.5"
                            width="12"
                            height="9"
                            rx="1.8"
                            fill={isSapphire ? 'rgba(255, 255, 255, 0.88)' : 'url(#bracketMetalGrad)'}
                            stroke={isSapphire ? '#93c5fd' : '#334155'}
                            strokeWidth="0.9"
                            filter="drop-shadow(0 1px 3px rgba(0,0,0,0.4))"
                          />
                          <line x1="-6" y1="0" x2="6" y2="0" stroke="#0f172a" strokeWidth="1.2" />
                          <rect
                            x="-4.5"
                            y="-3.5"
                            width="9"
                            height="7"
                            rx="2"
                            fill="none"
                            stroke={isSapphire ? '#38bdf8' : orthoState.superior.ligatureColor}
                            strokeWidth="1.6"
                          />
                          <circle cx="-4" cy="-2.5" r="0.8" fill={isSapphire ? '#e0f2fe' : '#475569'} />
                          <circle cx="4" cy="-2.5" r="0.8" fill={isSapphire ? '#e0f2fe' : '#475569'} />
                          <circle cx="-4" cy="2.5" r="0.8" fill={isSapphire ? '#e0f2fe' : '#475569'} />
                          <circle cx="4" cy="2.5" r="0.8" fill={isSapphire ? '#e0f2fe' : '#475569'} />
                        </g>
                      );
                    })}
                  </g>
                )}

                {/* ORTODONCIA ARCADA INFERIOR */}
                {orthoState.inferior.active && (
                  <g className="boca-real-ortho inferior-ortho">
                    <path
                      d={lowerWirePath}
                      fill="none"
                      stroke="rgba(0,0,0,0.45)"
                      strokeWidth="5"
                      strokeLinecap="round"
                      filter="blur(1.5px)"
                    />
                    <path
                      d={lowerWirePath}
                      fill="none"
                      stroke="#94a3b8"
                      strokeWidth="2.8"
                      strokeLinecap="round"
                    />
                    <path
                      d={lowerWirePath}
                      fill="none"
                      stroke="#ffffff"
                      strokeWidth="0.9"
                      strokeLinecap="round"
                      opacity="0.9"
                    />

                    {lowerWirePoints.map(({ tooth, x, y }) => {
                      const isAbsent = odontoData[tooth.n]?.whole === 'ausente';
                      const isExcluded = orthoState.inferior.excludedTeeth?.includes(tooth.n);
                      if (isAbsent || isExcluded) return null;
                      const isSapphire = orthoState.inferior.bracketType === 'Zafiro Estético';

                      return (
                        <g
                          key={`bracket-inf-${tooth.n}`}
                          transform={`translate(${x}, ${y}) rotate(${tooth.rot})`}
                          className="ortho-bracket-node"
                          onClick={(e) => {
                            e.stopPropagation();
                            setSelectedTooth(tooth.n);
                          }}
                        >
                          <title>{`Pieza ${tooth.n}: Bracket ${orthoState.inferior.bracketType}`}</title>
                          <rect
                            x="-6"
                            y="-4.5"
                            width="12"
                            height="9"
                            rx="1.8"
                            fill={isSapphire ? 'rgba(255, 255, 255, 0.88)' : 'url(#bracketMetalGrad)'}
                            stroke={isSapphire ? '#93c5fd' : '#334155'}
                            strokeWidth="0.9"
                            filter="drop-shadow(0 1px 3px rgba(0,0,0,0.4))"
                          />
                          <line x1="-6" y1="0" x2="6" y2="0" stroke="#0f172a" strokeWidth="1.2" />
                          <rect
                            x="-4.5"
                            y="-3.5"
                            width="9"
                            height="7"
                            rx="2"
                            fill="none"
                            stroke={isSapphire ? '#38bdf8' : orthoState.inferior.ligatureColor}
                            strokeWidth="1.6"
                          />
                          <circle cx="-4" cy="-2.5" r="0.8" fill={isSapphire ? '#e0f2fe' : '#475569'} />
                          <circle cx="4" cy="-2.5" r="0.8" fill={isSapphire ? '#e0f2fe' : '#475569'} />
                          <circle cx="-4" cy="2.5" r="0.8" fill={isSapphire ? '#e0f2fe' : '#475569'} />
                          <circle cx="4" cy="2.5" r="0.8" fill={isSapphire ? '#e0f2fe' : '#475569'} />
                        </g>
                      );
                    })}
                  </g>
                )}
              </svg>
            </div>
          </div>
        ) : (
          <div className="chart-scroll">
            <div className="chart">
              {/* Divisor de Puentes en Maxilar Superior */}
              {bridges
                .filter((b) => b.startTooth >= 11 && b.startTooth <= 28)
                .map((b) => (
                  <div key={`banner-${b.id}`} className="bridge-span-banner">
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                      <Icon name="layers" size="xs" />
                      <span>PUENTE DENTAL FIJO #{b.startTooth}—#{b.endTooth} ({b.material.toUpperCase()})</span>
                    </span>
                  </div>
                ))}

              {/* Encabezados de Cuadrante Superior */}
              <div className="orient">
                <span className="orient-quad">
                  {dentition === 'perm' ? 'Cuadrante 1 (Sup. Der 18 - 11)' : 'Cuadrante 5 (Sup. Der 55 - 51)'}
                </span>
                <span className="orient-mid">LÍNEA MEDIA MAXILAR</span>
                <span className="orient-quad">
                  {dentition === 'perm' ? 'Cuadrante 2 (Sup. Izq 21 - 28)' : 'Cuadrante 6 (Sup. Izq 61 - 65)'}
                </span>
              </div>

              {/* Arcada Superior */}
              <div className="arch-row">
                <div className="arch-half">{supDer.map((num) => renderSingleTooth(num))}</div>
                <div className="arch-midline-spacer">
                  {orthoState.superior.active && <div className="arch-midline-wire top" />}
                </div>
                <div className="arch-half">{supIzq.map((num) => renderSingleTooth(num))}</div>
              </div>

              {/* Divisor Oclusal / Intermaxilar */}
              <div className="arch-sep">
                <span className="arch-sep-tag">PLANO OCLUSAL INTERMAXILAR</span>
              </div>

              {/* Divisor de Puentes en Mandíbula Inferior */}
              {bridges
                .filter((b) => b.startTooth >= 31 && b.startTooth <= 48)
                .map((b) => (
                  <div key={`banner-${b.id}`} className="bridge-span-banner">
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                      <Icon name="layers" size="xs" />
                      <span>PUENTE DENTAL FIJO #{b.startTooth}—#{b.endTooth} ({b.material.toUpperCase()})</span>
                    </span>
                  </div>
                ))}

              {/* Arcada Inferior */}
              <div className="arch-row">
                <div className="arch-half">{infDer.map((num) => renderSingleTooth(num))}</div>
                <div className="arch-midline-spacer">
                  {orthoState.inferior.active && <div className="arch-midline-wire bottom" />}
                </div>
                <div className="arch-half">{infIzq.map((num) => renderSingleTooth(num))}</div>
              </div>

              {/* Encabezados de Cuadrante Inferior */}
              <div className="orient" style={{ marginTop: '10px' }}>
                <span className="orient-quad">
                  {dentition === 'perm' ? 'Cuadrante 4 (Inf. Der 48 - 41)' : 'Cuadrante 8 (Inf. Der 85 - 81)'}
                </span>
                <span className="orient-mid">LÍNEA MEDIA MANDIBULAR</span>
                <span className="orient-quad">
                  {dentition === 'perm' ? 'Cuadrante 3 (Inf. Izq 31 - 38)' : 'Cuadrante 7 (Inf. Izq 71 - 75)'}
                </span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

