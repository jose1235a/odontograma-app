import React from 'react';
import { Paciente, OdontogramaData } from '../../../shared/types/dental.types';
import { OdontogramaModule } from '../../odontograma/OdontogramaModule';

export interface TabHistoriaOdontogramaProps {
  pacientes: Paciente[];
  selectedPacienteId: number;
  initialOdontoData?: OdontogramaData;
  currentPaciente?: Paciente;
  onSaveOdontograma?: (data: OdontogramaData) => void;
  onShowToast?: (msg: string, type?: 'ok' | 'warn' | 'err' | 'info') => void;
}

export const TabHistoriaOdontograma: React.FC<TabHistoriaOdontogramaProps> = ({
  pacientes,
  selectedPacienteId,
  initialOdontoData,
  currentPaciente,
  onSaveOdontograma,
  onShowToast,
}) => {
  return (
    <div className="hc-tab-content">
      <OdontogramaModule
        embedded
        hideHero
        hideKpis
        hideSubTabs
        pacientes={pacientes}
        selectedPacienteId={selectedPacienteId}
        initialData={initialOdontoData}
        onSave={(data) => {
          onSaveOdontograma?.(data);
          onShowToast?.(`Odontograma de ${currentPaciente?.nom} guardado en su historia clínica`);
        }}
        onShowToast={onShowToast}
      />
    </div>
  );
};

