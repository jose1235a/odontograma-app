import React from 'react';
import { CaraDental, CondicionCara } from '../../../shared/types/dental.types';
import { CONDITION_COLORS } from '../types/odontograma.types';

export const getFaceConditions = (
  val: CondicionCara | CondicionCara[] | undefined
): CondicionCara[] => {
  if (!val) return [];
  return Array.isArray(val) ? val : [val];
};

export const getFaceSvgVisual = (
  faceVal: CondicionCara | CondicionCara[] | undefined,
  gradientId: string
): { className: string; fill?: string; style?: React.CSSProperties } => {
  const conds = getFaceConditions(faceVal);
  if (conds.length === 0) {
    return { className: 'face', fill: undefined, style: undefined };
  }
  if (conds.length === 1) {
    return { className: `face ${conds[0]}`, fill: undefined, style: undefined };
  }
  return {
    className: 'face multi-cond',
    fill: `url(#${gradientId})`,
    style: { fill: `url(#${gradientId})` },
  };
};

export const renderMultiCondGradients = (
  faces: Partial<Record<CaraDental, CondicionCara | CondicionCara[]>> | undefined,
  prefix: string
) => {
  if (!faces) return null;
  const relevantFaces: CaraDental[] = ['V', 'P', 'L', 'M', 'D', 'O'];
  return relevantFaces.map((fKey) => {
    const conds = getFaceConditions(faces[fKey]);
    if (conds.length <= 1) return null;
    const step = 100 / conds.length;
    return (
      <linearGradient
        key={fKey}
        id={`${prefix}-${fKey}`}
        x1="0%"
        y1="0%"
        x2="100%"
        y2="100%"
      >
        {conds.flatMap((c, idx) => [
          <stop
            key={`${c}-${idx}-1`}
            offset={`${idx * step}%`}
            stopColor={CONDITION_COLORS[c] || '#3b82f6'}
          />,
          <stop
            key={`${c}-${idx}-2`}
            offset={`${(idx + 1) * step}%`}
            stopColor={CONDITION_COLORS[c] || '#3b82f6'}
          />,
        ])}
      </linearGradient>
    );
  });
};

export const pointsToSmoothSvgPath = (points: { x: number; y: number }[]): string => {
  if (points.length === 0) return '';
  if (points.length === 1) return `M ${points[0].x.toFixed(1)} ${points[0].y.toFixed(1)}`;
  if (points.length === 2) {
    return `M ${points[0].x.toFixed(1)} ${points[0].y.toFixed(1)} L ${points[1].x.toFixed(1)} ${points[1].y.toFixed(1)}`;
  }

  let d = `M ${points[0].x.toFixed(1)} ${points[0].y.toFixed(1)}`;
  for (let i = 0; i < points.length - 1; i++) {
    const p0 = points[i === 0 ? i : i - 1];
    const p1 = points[i];
    const p2 = points[i + 1];
    const p3 = points[i + 2 < points.length ? i + 2 : i + 1];

    const cp1x = p1.x + (p2.x - p0.x) / 6;
    const cp1y = p1.y + (p2.y - p0.y) / 6;
    const cp2x = p2.x - (p3.x - p1.x) / 6;
    const cp2y = p2.y - (p3.y - p1.y) / 6;

    d += ` C ${cp1x.toFixed(1)} ${cp1y.toFixed(1)}, ${cp2x.toFixed(1)} ${cp2y.toFixed(1)}, ${p2.x.toFixed(1)} ${p2.y.toFixed(1)}`;
  }
  return d;
};

