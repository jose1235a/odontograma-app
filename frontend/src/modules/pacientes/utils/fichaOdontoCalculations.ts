import { OdontogramaData } from '../../../shared/types/dental.types';
import { OdontoFindingSummary } from '../types/fichaPaciente.types';

export const TOOTH_NAMES_MAP: Record<number, string> = {
  18: 'Tercer molar sup. der.',
  17: 'Segundo molar sup. der.',
  16: 'Primer molar sup. der.',
  15: 'Segundo premolar sup. der.',
  14: 'Primer premolar sup. der.',
  13: 'Canino sup. der.',
  12: 'Incisivo lateral sup. der.',
  11: 'Incisivo central sup. der.',
  21: 'Incisivo central sup. izq.',
  22: 'Incisivo lateral sup. izq.',
  23: 'Canino sup. izq.',
  24: 'Primer premolar sup. izq.',
  25: 'Segundo premolar sup. izq.',
  26: 'Primer molar sup. izq.',
  27: 'Segundo molar sup. izq.',
  28: 'Tercer molar sup. izq.',
  48: 'Tercer molar inf. der.',
  47: 'Segundo molar inf. der.',
  46: 'Primer molar inf. der.',
  45: 'Segundo premolar inf. der.',
  44: 'Primer premolar inf. der.',
  43: 'Canino inf. der.',
  42: 'Incisivo lateral inf. der.',
  41: 'Incisivo central inf. der.',
  31: 'Incisivo central inf. izq.',
  32: 'Incisivo lateral inf. izq.',
  33: 'Canino inf. izq.',
  34: 'Primer premolar inf. izq.',
  35: 'Segundo premolar inf. izq.',
  36: 'Primer molar inf. izq.',
  37: 'Segundo molar inf. izq.',
  38: 'Tercer molar inf. izq.',
};

export const FACE_NAMES_MAP: Record<string, string> = {
  V: 'Vestibular',
  P: 'Palatina',
  L: 'Lingual',
  M: 'Mesial',
  D: 'Distal',
  O: 'Oclusal',
};

export const DEFAULT_PATIENT_ODONTO_DATA: OdontogramaData = {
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
};

export interface OdontoCalculatedStats {
  caries: number;
  obturadas: number;
  endosCoronas: number;
  implantesAusentes: number;
  presupuestoEstimado: number;
  cpod: number;
}

export const calculateOdontoStats = (data: OdontogramaData): OdontoCalculatedStats => {
  let caries = 0;
  let obturadas = 0;
  let endosCoronas = 0;
  let implantesAusentes = 0;
  let presupuestoEstimado = 0;

  Object.entries(data).forEach(([_, val]) => {
    let toothHasCaries = false;
    let toothHasObtur = false;

    if (val.whole) {
      if (val.whole === 'endo') {
        endosCoronas++;
        presupuestoEstimado += 350;
      } else if (val.whole === 'corona') {
        endosCoronas++;
        presupuestoEstimado += 450;
      } else if (val.whole === 'implante') {
        implantesAusentes++;
        presupuestoEstimado += 1200;
      } else if (val.whole === 'ausente') {
        implantesAusentes++;
      }
    }

    if (val.f) {
      Object.values(val.f).forEach((condVal) => {
        const conds = Array.isArray(condVal) ? condVal : condVal ? [condVal] : [];
        conds.forEach((cond) => {
          if (cond === 'caries') {
            toothHasCaries = true;
            presupuestoEstimado += 80;
          } else if (cond === 'obtur') {
            toothHasObtur = true;
          } else if (cond === 'sellante') {
            presupuestoEstimado += 50;
          } else if (cond === 'fractura') {
            presupuestoEstimado += 120;
          }
        });
      });
    }

    if (toothHasCaries) caries++;
    if (toothHasObtur) obturadas++;
  });

  const cpod = caries + implantesAusentes + obturadas;
  return {
    caries,
    obturadas,
    endosCoronas,
    implantesAusentes,
    presupuestoEstimado,
    cpod,
  };
};

export const calculateActiveFindingsList = (data: OdontogramaData): OdontoFindingSummary[] => {
  const list: OdontoFindingSummary[] = [];

  Object.entries(data).forEach(([toothStr, val]) => {
    const tooth = parseInt(toothStr, 10);
    const toothName = TOOTH_NAMES_MAP[tooth] || `Pieza #${tooth}`;

    if (val.whole) {
      if (val.whole === 'endo') {
        list.push({
          pieza: tooth,
          nombre: toothName,
          diagnostico: 'Pulpitis irreversible / Necrosis',
          tipoCondicion: 'Endodoncia',
          caras: 'Conductos radiculares',
          tratamiento: 'Endodoncia multirradicular mecanizada',
          costo: 350,
          estado: 'Realizado',
        });
      } else if (val.whole === 'corona') {
        list.push({
          pieza: tooth,
          nombre: toothName,
          diagnostico: 'Destrucción coronaria severa',
          tipoCondicion: 'Corona dental',
          caras: 'Corona completa',
          tratamiento: 'Corona de porcelana libre de metal',
          costo: 450,
          estado: 'Realizado',
        });
      } else if (val.whole === 'implante') {
        list.push({
          pieza: tooth,
          nombre: toothName,
          diagnostico: 'Edentulismo rehabilitado',
          tipoCondicion: 'Implante dental',
          caras: 'Reborde / Corona sobre implante',
          tratamiento: 'Implante oseointegrado de titanio',
          costo: 1200,
          estado: 'Realizado',
        });
      } else if (val.whole === 'ausente') {
        list.push({
          pieza: tooth,
          nombre: toothName,
          diagnostico: 'Pieza ausente / Exodoncia previa',
          tipoCondicion: 'Pieza ausente',
          caras: 'Reborde alveolar',
          tratamiento: 'Evaluación para rehabilitación protésica',
          costo: 0,
          estado: 'Realizado',
        });
      }
    }

    if (val.f && Object.keys(val.f).length > 0) {
      const carasArray = Object.entries(val.f);
      const hasCond = (c: any, target: string) => (Array.isArray(c) ? c : [c]).includes(target);
      const cariesCaras = carasArray.filter(([_, c]) => hasCond(c, 'caries')).map(([f]) => FACE_NAMES_MAP[f] || f);
      const obturCaras = carasArray.filter(([_, c]) => hasCond(c, 'obtur')).map(([f]) => FACE_NAMES_MAP[f] || f);
      const sellanteCaras = carasArray.filter(([_, c]) => hasCond(c, 'sellante')).map(([f]) => FACE_NAMES_MAP[f] || f);
      const fracturaCaras = carasArray.filter(([_, c]) => hasCond(c, 'fractura')).map(([f]) => FACE_NAMES_MAP[f] || f);

      const formatCarasSummary = (caras: string[]) => {
        if (caras.length >= 5) return 'Diente Completo';
        return caras.join(', ');
      };

      if (cariesCaras.length > 0) {
        list.push({
          pieza: tooth,
          nombre: toothName,
          diagnostico: 'Caries de esmalte y dentina activa',
          tipoCondicion: 'Caries',
          caras: formatCarasSummary(cariesCaras),
          tratamiento: `Restauración con resina nanoparticulada (${cariesCaras.length >= 5 ? 'Diente Completo' : `${cariesCaras.length} cara${cariesCaras.length > 1 ? 's' : ''}`})`,
          costo: 80 * cariesCaras.length,
          estado: 'Pendiente',
        });
      }

      if (obturCaras.length > 0) {
        list.push({
          pieza: tooth,
          nombre: toothName,
          diagnostico: 'Restauración en buen estado',
          tipoCondicion: 'Obturación',
          caras: formatCarasSummary(obturCaras),
          tratamiento: 'Control periódico y pulido',
          costo: 0,
          estado: 'Realizado',
        });
      }

      if (sellanteCaras.length > 0) {
        list.push({
          pieza: tooth,
          nombre: toothName,
          diagnostico: 'Fosas y fisuras profundas',
          tipoCondicion: 'Sellante',
          caras: formatCarasSummary(sellanteCaras),
          tratamiento: 'Sellante de fosas y fisuras preventivo',
          costo: 50 * sellanteCaras.length,
          estado: 'Realizado',
        });
      }

      if (fracturaCaras.length > 0) {
        list.push({
          pieza: tooth,
          nombre: toothName,
          diagnostico: 'Fractura coronaria de esmalte/dentina',
          tipoCondicion: 'Fractura',
          caras: formatCarasSummary(fracturaCaras),
          tratamiento: 'Reconstrucción estética con resina compuesta',
          costo: 120,
          estado: 'En curso',
        });
      }
    }
  });

  return list;
};

