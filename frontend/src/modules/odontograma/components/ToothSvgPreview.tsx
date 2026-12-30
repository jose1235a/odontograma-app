import React from 'react';
import { CaraDental, CondicionCara } from '../../../shared/types/dental.types';
import { ClinicalTool, CLINICAL_TOOLS, DentalBridge, FACE_FULL_NAMES } from '../types/odontograma.types';
import {
  getFaceConditions,
  getFaceSvgVisual,
  renderMultiCondGradients,
} from '../helpers/odontogramaSvgHelpers';

export interface SelectedToothInfo {
  num: number;
  name: string;
  quadrantName: string;
  archName: string;
  toothType: string;
  isUpper: boolean;
  isDeciduo: boolean;
  faces: Partial<Record<CaraDental, CondicionCara | CondicionCara[]>>;
  whole?: 'ausente' | 'corona' | 'endo' | 'implante';
  topFace: CaraDental;
  bottomFace: CaraDental;
  rightFace: CaraDental;
  leftFace: CaraDental;
  centerFace: CaraDental;
  bridgeSelected?: { bridge: DentalBridge; role: 'abutment' | 'pontic' };
  archHasOrtho: boolean;
  otherArchHasOrtho: boolean;
  isBimaxActive: boolean;
  isExcludedTooth?: boolean;
  isEligibleOrtho: boolean;
  hasOrthoSelected: boolean;
  bracketTypeSelected: string;
  ligatureColorSelected: string;
}

interface ToothSvgPreviewProps {
  selectedToothInfo: SelectedToothInfo;
  activeTool: ClinicalTool | null;
  onFaceClick: (faceKey: CaraDental, e?: React.MouseEvent) => void;
  onClearFace?: (faceKey: CaraDental) => void;
  paintMode?: 'reemplazar' | 'superponer';
}

export const ToothSvgPreview: React.FC<ToothSvgPreviewProps> = ({
  selectedToothInfo,
  activeTool,
  onFaceClick,
  onClearFace,
  paintMode = 'reemplazar',
}) => {
  const { num, toothType, faces, whole, topFace, bottomFace, rightFace, leftFace, centerFace } =
    selectedToothInfo;
  const isMolar = toothType.includes('Molar');
  const isPremolar = toothType.includes('Premolar');
  const isCanine = toothType.includes('Canino');

  const getFaceTitle = (faceKey: CaraDental) => {
    const conds = getFaceConditions(faces[faceKey]);
    const condText =
      conds.length > 0 ? ` [${conds.map((c) => c.toUpperCase()).join(' + ')}]` : ' [Sano]';
    const activeToolItem = CLINICAL_TOOLS.find((t) => t.id === activeTool);
    const modeDesc = paintMode === 'superponer' ? 'agregar' : 'cambiar por';
    return activeToolItem
      ? `Pieza #${num} — Cara ${FACE_FULL_NAMES[faceKey]} (${faceKey})${condText} • Clic para ${modeDesc} ${activeToolItem.label} • Clic derecho: Limpiar cara`
      : `Pieza #${num} — Cara ${FACE_FULL_NAMES[faceKey]} (${faceKey})${condText} • Clic para seleccionar tratamiento • Clic derecho: Limpiar cara`;
  };

  const renderFacePath = (faceKey: CaraDental, d: string, classNameExtra: string) => {
    const visual = getFaceSvgVisual(faces[faceKey], `stage-grad-${num}-${faceKey}`);
    return (
      <path
        key={faceKey}
        className={`face ${classNameExtra} ${visual.className.replace('face', '').trim()}`}
        fill={visual.fill}
        style={visual.style}
        d={d}
        onClick={(e) => onFaceClick(faceKey, e)}
        onContextMenu={(e) => {
          e.preventDefault();
          e.stopPropagation();
          onClearFace?.(faceKey);
        }}
      >
        <title>{getFaceTitle(faceKey)}</title>
      </path>
    );
  };

  let crownContent: React.ReactNode = null;

  if (isMolar) {
    crownContent = (
      <g transform="scale(1.22)">
        <path
          d="M -16,-14 C -8,-17 8,-17 16,-14 C 20,-8 20,8 16,14 C 8,17 -8,17 -16,14 C -20,8 -20,-8 -16,-14 Z"
          fill="url(#stageEnamelGrad)"
          stroke="#334155"
          strokeWidth="1.8"
        />
        {renderFacePath(
          topFace,
          'M -16,-14 C -8,-17 8,-17 16,-14 L 8.5,-5.5 C 4,-6.5 -4,-6.5 -8.5,-5.5 Z',
          'face-v'
        )}
        {renderFacePath(
          bottomFace,
          'M -8.5,5.5 C -4,6.5 4,6.5 8.5,5.5 L 16,14 C 8,17 -8,17 -16,14 Z',
          'face-p'
        )}
        {renderFacePath(
          rightFace,
          'M 8.5,-5.5 C 9.8,-2 9.8,2 8.5,5.5 L 16,14 C 20,8 20,-8 16,-14 Z',
          'face-r'
        )}
        {renderFacePath(
          leftFace,
          'M -16,-14 C -20,-8 -20,8 -16,14 L -8.5,5.5 C -9.8,2 -9.8,-2 -8.5,-5.5 Z',
          'face-l'
        )}
        {renderFacePath(
          centerFace,
          'M -8.5,-5.5 C -4,-6.5 4,-6.5 8.5,-5.5 C 9.8,-2 9.8,2 8.5,5.5 C 4,6.5 -4,6.5 -8.5,5.5 C -9.8,2 -9.8,-2 -8.5,-5.5 Z',
          'face-o'
        )}
        {!faces[centerFace] && !whole && (
          <path
            d="M -5,0 Q 0,0.5 5,0 M 0,-4 Q 0,0 0,4"
            stroke="#cbd5e1"
            strokeWidth="0.9"
            fill="none"
            opacity="0.8"
            pointerEvents="none"
          />
        )}
      </g>
    );
  } else if (isPremolar) {
    crownContent = (
      <g transform="scale(1.24)">
        <path
          d="M -14,-13 C -5,-16 5,-16 14,-13 C 18,-6 18,6 14,13 C 5,16 -5,16 -14,13 C -18,6 -18,-6 -14,-13 Z"
          fill="url(#stageEnamelGrad)"
          stroke="#334155"
          strokeWidth="1.8"
        />
        {renderFacePath(
          topFace,
          'M -14,-13 C -5,-16 5,-16 14,-13 L 7.5,-5 C 3,-6 -3,-6 -7.5,-5 Z',
          'face-v'
        )}
        {renderFacePath(
          bottomFace,
          'M -7.5,5 C -3,6 3,6 7.5,5 L 14,13 C 5,16 -5,16 -14,13 Z',
          'face-p'
        )}
        {renderFacePath(
          rightFace,
          'M 7.5,-5 C 8.5,-1.5 8.5,1.5 7.5,5 L 14,13 C 18,6 18,-6 14,-13 Z',
          'face-r'
        )}
        {renderFacePath(
          leftFace,
          'M -14,-13 C -18,-6 -18,6 -14,13 L -7.5,5 C -8.5,1.5 -8.5,-1.5 -7.5,-5 Z',
          'face-l'
        )}
        {renderFacePath(
          centerFace,
          'M -7.5,-5 C -3,-6 3,-6 7.5,-5 C 8.5,-1.5 8.5,1.5 7.5,5 C 3,6 -3,6 -7.5,5 C -8.5,1.5 -8.5,-1.5 -7.5,-5 Z',
          'face-o'
        )}
        {!faces[centerFace] && !whole && (
          <line
            x1="-5"
            y1="0"
            x2="5"
            y2="0"
            stroke="#cbd5e1"
            strokeWidth="0.8"
            opacity="0.8"
            pointerEvents="none"
          />
        )}
      </g>
    );
  } else if (isCanine) {
    crownContent = (
      <g transform="scale(1.28)">
        <path
          d="M 0,-16 C 6,-14 12,-8 13,-2 C 12,8 7,16 0,16 C -7,16 -12,8 -13,-2 C -12,-8 -6,-14 0,-16 Z"
          fill="url(#stageEnamelGrad)"
          stroke="#334155"
          strokeWidth="1.8"
        />
        {renderFacePath(
          topFace,
          'M 0,-16 C 6,-13 9,-10 11,-7 L 3,-2.5 L 0,-5 L -3,-2.5 L -11,-7 C -9,-10 -6,-13 0,-16 Z',
          'face-v'
        )}
        {renderFacePath(
          bottomFace,
          'M 0,5 L 3,2.5 L 10,7 C 9,11 6,15 0,16 C -6,15 -9,11 -10,7 L -3,2.5 L 0,5 Z',
          'face-p'
        )}
        {renderFacePath(
          rightFace,
          'M 3,-2.5 L 6,0 L 3,2.5 L 10,7 C 12.5,3 13,-1 11,-7 Z',
          'face-r'
        )}
        {renderFacePath(
          leftFace,
          'M -3,-2.5 L -6,0 L -3,2.5 L -10,7 C -12.5,3 -13,-1 -11,-7 Z',
          'face-l'
        )}
        {renderFacePath(centerFace, 'M 0,-5 L 6,0 L 0,5 L -6,0 Z', 'face-o')}
      </g>
    );
  } else {
    crownContent = (
      <g transform="scale(1.32)">
        <path
          d="M -15,-10 C -6,-11 6,-11 15,-10 C 16,-4 15,4 13,10 C 6,11 -6,11 -13,10 C -15,4 -16,-4 -15,-10 Z"
          fill="url(#stageEnamelGrad)"
          stroke="#334155"
          strokeWidth="1.8"
        />
        {renderFacePath(topFace, 'M -15,-10 C -6,-11 6,-11 15,-10 L 10,-3 L -10,-3 Z', 'face-v')}
        {renderFacePath(bottomFace, 'M -10,3 L 10,3 L 13,10 C 6,11 -6,11 -13,10 Z', 'face-p')}
        {renderFacePath(
          rightFace,
          'M 10,-3 L 15,-10 C 16,-4 15,4 13,10 L 10,3 Z',
          'face-r'
        )}
        {renderFacePath(
          leftFace,
          'M -15,-10 L -10,-3 L -10,3 L -13,10 C -15,4 -16,-4 -15,-10 Z',
          'face-l'
        )}
        {renderFacePath(centerFace, 'M -10,-3 L 10,-3 L 10,3 L -10,3 Z', 'face-o')}
      </g>
    );
  }

  return (
    <svg
      viewBox="-32 -32 64 64"
      className="odo-stage-tooth-svg"
      aria-label={`Figura de la pieza ${num}`}
    >
      <defs>
        <linearGradient id="stageEnamelGrad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="50%" stopColor="#f8fafc" />
          <stop offset="100%" stopColor="#e2e8f0" />
        </linearGradient>
        {renderMultiCondGradients(faces, `stage-grad-${num}`)}
      </defs>

      <g className={whole === 'ausente' ? 'tooth-absent-ghost' : ''}>
        {crownContent}

        {whole === 'endo' && (
          <g className="overlay-shape">
            <line
              x1="0"
              y1="-22"
              x2="0"
              y2="22"
              stroke="var(--purple, #a855f7)"
              strokeWidth="5.5"
              strokeLinecap="round"
            />
            <circle
              cx="0"
              cy="0"
              r="4.5"
              fill="var(--purple, #a855f7)"
              stroke="#ffffff"
              strokeWidth="1.2"
            />
          </g>
        )}
        {whole === 'corona' && (
          <circle
            cx="0"
            cy="0"
            r="23"
            fill="none"
            stroke="var(--gold, #eab308)"
            strokeWidth="4.5"
            className="overlay-shape"
          />
        )}
        {whole === 'implante' && (
          <g className="overlay-shape">
            <polygon
              points="0,-12 8,-6 8,6 0,12 -8,6 -8,-6"
              fill="var(--teal, #06b6d4)"
              stroke="#0891b2"
              strokeWidth="1.8"
            />
            <line
              x1="-14"
              y1="0"
              x2="14"
              y2="0"
              stroke="var(--teal, #06b6d4)"
              strokeWidth="3"
            />
            <line x1="0" y1="-14" x2="0" y2="14" stroke="#ffffff" strokeWidth="1.8" />
          </g>
        )}
        {whole === 'ausente' && (
          <g className="overlay-shape">
            <line
              x1="-22"
              y1="-22"
              x2="22"
              y2="22"
              stroke="var(--danger, #ef4444)"
              strokeWidth="5"
              strokeLinecap="round"
            />
            <line
              x1="22"
              y1="-22"
              x2="-22"
              y2="22"
              stroke="var(--danger, #ef4444)"
              strokeWidth="5"
              strokeLinecap="round"
            />
          </g>
        )}

        {selectedToothInfo.bridgeSelected && (
          <g className="overlay-shape">
            {selectedToothInfo.bridgeSelected.role === 'abutment' ? (
              <circle
                cx="0"
                cy="0"
                r="26"
                fill="none"
                stroke="var(--gold, #eab308)"
                strokeWidth="4.5"
                strokeDasharray="6 3"
              />
            ) : (
              <g>
                <rect
                  x="-30"
                  y="-8"
                  width="60"
                  height="16"
                  rx="4"
                  fill="var(--gold, #eab308)"
                  opacity="0.9"
                  stroke="#b45309"
                  strokeWidth="1.2"
                />
                <text
                  x="0"
                  y="1"
                  textAnchor="middle"
                  dominantBaseline="central"
                  fontSize="9.5"
                  fontWeight="900"
                  fill="#ffffff"
                >
                  PÓNTICO
                </text>
              </g>
            )}
          </g>
        )}

        {selectedToothInfo.hasOrthoSelected && whole !== 'ausente' && (
          <g transform={`translate(0, ${selectedToothInfo.isUpper ? -23 : 23})`}>
            <line x1="-30" y1="0" x2="30" y2="0" stroke="#94a3b8" strokeWidth="4.5" />
            <line
              x1="-30"
              y1="0"
              x2="30"
              y2="0"
              stroke="#ffffff"
              strokeWidth="1.2"
              opacity="0.9"
            />
            <rect
              x="-12"
              y="-9"
              width="24"
              height="18"
              rx="3"
              fill={
                selectedToothInfo.bracketTypeSelected === 'Zafiro Estético'
                  ? 'rgba(255,255,255,0.92)'
                  : 'url(#stageEnamelGrad)'
              }
              stroke={
                selectedToothInfo.bracketTypeSelected === 'Zafiro Estético'
                  ? '#93c5fd'
                  : '#1e293b'
              }
              strokeWidth="1.5"
              filter="drop-shadow(0 2px 4px rgba(0,0,0,0.35))"
            />
            <line x1="-12" y1="0" x2="12" y2="0" stroke="#0f172a" strokeWidth="2.5" />
            <rect
              x="-9"
              y="-7"
              width="18"
              height="14"
              rx="3"
              fill="none"
              stroke={
                selectedToothInfo.bracketTypeSelected === 'Zafiro Estético'
                  ? '#38bdf8'
                  : selectedToothInfo.ligatureColorSelected
              }
              strokeWidth="2.8"
            />
            <circle cx="-7.5" cy="-5" r="1.5" fill="#475569" />
            <circle cx="7.5" cy="-5" r="1.5" fill="#475569" />
            <circle cx="-7.5" cy="5" r="1.5" fill="#475569" />
            <circle cx="7.5" cy="5" r="1.5" fill="#475569" />
          </g>
        )}
      </g>
    </svg>
  );
};

