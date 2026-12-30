import React, { useState } from 'react';
import { Icon } from '../../../shared/components/Icon';
import { CaraDental } from '../../../shared/types/dental.types';
import { OdontoAuditItem } from '../types/odontograma.types';
import { ModalToothHistory } from '../modals/ModalToothHistory';
import { SelectedToothInfo } from './ToothSvgPreview';

export interface AppliedTreatmentItem {
  id: string;
  label: string;
  facesText: string;
  colorClass: string;
  facesKeys?: CaraDental[];
  isWhole?: boolean;
  type: string;
}

interface ToothAppliedConditionsListProps {
  appliedTreatmentsList?: AppliedTreatmentItem[];
  selectedTooth: number;
  toothLogs?: OdontoAuditItem[];
  selectedToothInfo?: SelectedToothInfo;
}

export const ToothAppliedConditionsList: React.FC<ToothAppliedConditionsListProps> = ({
  appliedTreatmentsList = [],
  selectedTooth,
  toothLogs = [],
  selectedToothInfo,
}) => {
  const [isHistoryModalOpen, setIsHistoryModalOpen] = useState(false);

  // Asegurar siempre arrays válidos para prevenir errores de 'reading length'
  const treatments = Array.isArray(appliedTreatmentsList) ? appliedTreatmentsList : [];
  const logs = Array.isArray(toothLogs) ? toothLogs : [];

  return (
    <div className="odo-tooth-history-btn-wrap">
      {/* BOTÓN: HISTORIAL DE DIENTE (Abre el modal con los tratamientos aplicados) */}
      <button
        type="button"
        className="odo-tooth-history-btn"
        onClick={() => setIsHistoryModalOpen(true)}
        title={`Ver tratamientos aplicados e historial clínico de la pieza #${selectedTooth}`}
      >
        <Icon name="clock" size="xs" style={{ color: 'var(--primary)' }} />
        <span>Historial de Diente</span>
        {treatments.length > 0 ? (
          <span className="history-btn-count">
            {treatments.length} tratamiento{treatments.length !== 1 ? 's' : ''}
          </span>
        ) : logs.length > 0 ? (
          <span className="history-btn-count">
            {logs.length} {logs.length === 1 ? 'evento' : 'eventos'}
          </span>
        ) : null}
      </button>

      {/* MODAL: Muestra todos los tratamientos aplicados y la trazabilidad del diente */}
      <ModalToothHistory
        isOpen={isHistoryModalOpen}
        onClose={() => setIsHistoryModalOpen(false)}
        selectedTooth={selectedTooth}
        appliedTreatmentsList={treatments}
        toothLogs={logs}
        selectedToothInfo={selectedToothInfo}
      />
    </div>
  );
};
