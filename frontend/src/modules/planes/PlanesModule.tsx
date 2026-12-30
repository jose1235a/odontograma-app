import React, { useState } from 'react';
import { SubscriptionPlanDef, DEFAULT_SUBSCRIPTION_PLANS } from '../../shared/data/plansData';
import { CrearPlanModal } from './CrearPlanModal';
import './PlanesModule.css';

import { PlanesModuleProps } from './types/planes.types';
import { PlanesHero } from './components/PlanesHero';
import { PlanesAccountStatus } from './components/PlanesAccountStatus';
import { PlanesBillingToggle } from './components/PlanesBillingToggle';
import { PlanesCardsGrid } from './components/PlanesCardsGrid';
import { PlanesComparativaTable } from './components/PlanesComparativaTable';
import { PlanesInvoicesTable } from './components/PlanesInvoicesTable';

export type { PlanesModuleProps };

export const PlanesModule: React.FC<PlanesModuleProps> = ({
  planes = DEFAULT_SUBSCRIPTION_PLANS,
  onAddPlan,
  onDeletePlan,
  onShowToast,
}) => {
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'annual'>('monthly');
  const [selectedPlanId, setSelectedPlanId] = useState<string>('pro');
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);

  const activePlans = planes && planes.length > 0 ? planes : DEFAULT_SUBSCRIPTION_PLANS;

  const handleSelectPlan = (tier: SubscriptionPlanDef) => {
    if (tier.isCurrent || tier.id === selectedPlanId) {
      onShowToast?.(`Tu clínica o consultorio ya cuenta con el plan ${tier.nombre}`, 'ok');
      return;
    }
    setSelectedPlanId(tier.id);
    onShowToast?.(
      `Solicitud enviada para migrar al ${tier.nombre}. Se aplicará en tu próximo ciclo.`,
      'ok'
    );
  };

  const handleDownloadInvoice = (folio: string) => {
    onShowToast?.(`Descargando comprobante oficial ${folio} en formato PDF...`, 'ok');
  };

  return (
    <section className="planes-module">
      <PlanesHero
        onOpenCreateModal={() => setIsCreateModalOpen(true)}
        onSyncFiscalHistory={() => onShowToast?.('Historial fiscal sincronizado', 'ok')}
      />

      <PlanesAccountStatus />

      <PlanesBillingToggle
        billingCycle={billingCycle}
        setBillingCycle={setBillingCycle}
        onOpenCreateModal={() => setIsCreateModalOpen(true)}
      />

      <PlanesCardsGrid
        activePlans={activePlans}
        billingCycle={billingCycle}
        selectedPlanId={selectedPlanId}
        onSelectPlan={handleSelectPlan}
        onDeletePlan={onDeletePlan}
        onShowToast={onShowToast}
      />

      <PlanesComparativaTable />

      <PlanesInvoicesTable
        onExportExcel={() =>
          onShowToast?.('Exportando comprobantes de suscripción a Excel...', 'ok')
        }
        onExportPdf={() =>
          onShowToast?.('Generando historial de facturación SaaS en PDF...', 'ok')
        }
        onDownloadInvoice={handleDownloadInvoice}
      />

      <CrearPlanModal
        isOpen={isCreateModalOpen}
        onClose={() => setIsCreateModalOpen(false)}
        onSave={(newPlan) => onAddPlan?.(newPlan)}
        onShowToast={onShowToast}
      />
    </section>
  );
};
