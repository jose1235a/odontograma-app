import { Insumo } from '../../../shared/types/dental.types';

export interface InventarioModuleProps {
  insumos: Insumo[];
  onOpenNewInsumo: () => void;
  onPedirStock: (nombreInsumo?: string) => void;
  onAjustarStock?: (id: string, delta: number) => void;
}

