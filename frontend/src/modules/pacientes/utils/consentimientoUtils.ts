import { Paciente, ConsentimientoInformado } from '../../../shared/types/dental.types';

export interface PlantillaConsentimientoConfig {
  id: string;
  nombre: string;
  categoria: string;
  nivel: 'corto' | 'quirurgico';
  titulo: string;
  descripcionClinica: string;
  riesgosEspecificos: string;
  cuidadosPost: string;
}

export const PLANTILLAS_CONSENTIMIENTO_BASE: PlantillaConsentimientoConfig[] = [
  {
    id: 'PLANT-01',
    nombre: 'Restauración / Resina Fotocurable',
    categoria: 'Operatoria & Preventiva',
    nivel: 'corto',
    titulo: 'Consentimiento para Tratamiento Restaurador con Resina Compuesta',
    descripcionClinica: 'Aislamiento del campo operatorio, eliminación del tejido cariado o restauración defectuosa, grabado ácido, adhesión y obturación anatómica con resina microhíbrida fotocurable.',
    riesgosEspecificos: 'Posible sensibilidad dentinaria transitoria al frío o calor durante los primeros días. Si la cavidad era profunda, existe riesgo de afectación pulpar latente que requiera posteriormente tratamiento de endodoncia.',
    cuidadosPost: 'Evitar alimentos muy duros o masticación forzada en las primeras horas. Mantener higiene dental diaria con cepillo de cerdas suaves y seda dental.',
  },
  {
    id: 'PLANT-02',
    nombre: 'Blanqueamiento Dental Clínico',
    categoria: 'Estética Dental',
    nivel: 'corto',
    titulo: 'Consentimiento Informado para Aclaramiento / Blanqueamiento Dental',
    descripcionClinica: 'Protección gingival con barrera fotocurable y aplicación controlada de peróxido de hidrógeno/carbamida activado para aclarar cromógenos en el esmalte dental.',
    riesgosEspecificos: 'Hipersensibilidad térmica transitoria durante las primeras 24 a 72 horas. Ligera irritación gingival reversible. El tratamiento no modifica el color de restauraciones previas, resinas ni coronas protésicas.',
    cuidadosPost: 'Dieta blanca estricta durante 48 a 72 horas (evitar café, té, vino tinto, gaseosas oscuras, salsas rojas y tabaco).',
  },
  {
    id: 'PLANT-03',
    nombre: 'Exodoncia de Terceras Molares / Cirugía Bucal',
    categoria: 'Cirugía Bucal & Maxilofacial',
    nivel: 'quirurgico',
    titulo: 'Consentimiento Quirúrgico para Exodoncia de Terceras Molares y Cirugía Bucal',
    descripcionClinica: 'Procedimiento quirúrgico de incisión, debridamiento mucoperióstico, ostectomía, odontosección si corresponde, extracción del diente retenido/incluido, curetaje alveolar y sutura con anestesia local infiltrativa o troncular.',
    riesgosEspecificos: 'Dolor e inflamación facial (edema) postoperatorio previsible durante 3 a 5 días, trismus (dificultad para abrir la boca), hematoma facial o equimosis. Riesgo de alveolitis seca en caso de desalojo prematuro del coágulo sanguíneo. En piezas inferiores con proximidad al canal mandibular, existe riesgo infrecuente de parestesia (adormecimiento) temporal o prolongada del nervio dentario inferior o lingual.',
    cuidadosPost: 'Reposo relativo las primeras 48 horas. Aplicar compresas frías externas en intervalos de 15 minutos. No escupir, no enjuagarse con fuerza, no fumar ni usar cañita/sorbete. Dieta blanda y fría. Tomar estrictamente los antibióticos y analgésicos prescritos.',
  },
  {
    id: 'PLANT-04',
    nombre: 'Endodoncia / Terapia de Conductos',
    categoria: 'Endodoncia',
    nivel: 'quirurgico',
    titulo: 'Consentimiento para Tratamiento de Conductos Radiculares (Endodoncia)',
    descripcionClinica: 'Apertura cameral, localización de conductos, instrumentación biomecánica mecanizada o manual, irrigación con desinfectantes antimicrobianos y obturación tridimensional hermética con gutapercha y cemento sellador biocompatible.',
    riesgosEspecificos: 'Molestia o dolor a la percusión y masticación durante los primeros días post-intervención. Posible agudización inflamatoria periapical. En conductos muy curvos o calcificados existe riesgo de sobreinstrumentación o fractura microscópica de limas endodónticas. La pieza desvitalizada queda susceptible a fractura coronal o radicular, por lo que requiere obligatoriamente rehabilitación definitiva (incrustación o corona con perno).',
    cuidadosPost: 'No masticar alimentos duros del lado tratado hasta que se complete la rehabilitación definitiva. Tomar la medicación antiinflamatoria según receta médica.',
  },
  {
    id: 'PLANT-05',
    nombre: 'Ortodoncia Correctiva (Brackets / Alineadores)',
    categoria: 'Ortodoncia & Ortopedia',
    nivel: 'quirurgico',
    titulo: 'Consentimiento Informado para Tratamiento de Ortodoncia y Alineación Dental',
    descripcionClinica: 'Colocación de aparatología fija (brackets metálicos o estéticos, tubos, bandas) o alineadores secuenciales removibles, con aplicación progresiva de fuerzas biomecánicas continuas para corrección de maloclusión y estética dentofacial.',
    riesgosEspecificos: 'Molestias dentarias y sensibilidad durante los primeros días y tras cada cambio de arcos/activación mensual. Ligeras reabsorciones radiculares apicales fisiológicas microscópicas. Riesgo de descalcificación (manchas blancas) o caries si el paciente no mantiene una técnica de higiene minuciosa. Obligatoriedad de asistir puntualmente a los controles mensuales y uso permanente de retenedores al terminar el tratamiento para evitar recidiva (desalineación posterior).',
    cuidadosPost: 'Uso obligatorio de cepillo ortodóntico, interproximales e hilo superfloss. Evitar morder alimentos duros directamente (manzanas, frutos secos, caramelos) para no desprender brackets.',
  },
  {
    id: 'PLANT-06',
    nombre: 'Implantes Dentales de Titanio',
    categoria: 'Implantología & Rehabilitación',
    nivel: 'quirurgico',
    titulo: 'Consentimiento Quirúrgico para Colocación de Implante Dental Oseointegrado',
    descripcionClinica: 'Incisión quirúrgica mucoperióstica, preparación secuencial del lecho óseo con fresado calibrado bajo irrigación estéril, inserción de implante de titanio grado médico a torque controlado y cierre con sutura quirúrgica, previo a la futura fase protésica.',
    riesgosEspecificos: 'Riesgo de fallo en la oseointegración (rechazo biológico o falta de anclaje óseo secundario) con necesidad de explantación y reintento posterior. Sangrado leve, hematoma, edema postquirúrgico. Riesgo de contacto o perforación de estructuras anatómicas adyacentes (seno maxilar, fosas nasales, canal mandibular). El tabaquismo, mala higiene oral o enfermedades sistémicas no controladas aumentan significativamente el riesgo de pérdida del implante.',
    cuidadosPost: 'Morder gasa compresiva por 45 minutos. Higiene oral suave con colutorio de clorhexidina al 0.12% a partir de las 24 horas. Dieta blanda. Prohibido fumar o ingerir alcohol.',
  },
  {
    id: 'PLANT-07',
    nombre: 'General / Personalizado',
    categoria: 'Odontología Integral',
    nivel: 'corto',
    titulo: 'Consentimiento Informado Odontológico General',
    descripcionClinica: 'Procedimiento clínico estomatológico integral orientado a la recuperación de la salud bucal, función masticatoria y estética dental del paciente.',
    riesgosEspecificos: 'Molestias locales transitorias derivadas de la manipulación odontológica y administración de anestesia local infiltrativa. Posible necesidad de procedimientos complementarios según evolución clínica.',
    cuidadosPost: 'Cumplir las indicaciones de higiene oral y acudir a sus citas de control programadas.',
  },
];

export interface ConsentimientoConfig {
  titulo: string;
  nivel: 'corto' | 'quirurgico';
  procedimientoNombre: string;
  descripcionClinica: string;
  riesgosEspecificos: string;
  cuidadosPost?: string;
  piezasDentales?: string;
  doctorNombre: string;
  cop: string;
}

export const generateFormatoPersonalizadoHTML = (p: Paciente, cfg: ConsentimientoConfig): string => {
  const isMinor = p.edad < 18;
  const isQuirurgico = cfg.nivel === 'quirurgico';

  return `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>${cfg.titulo} - Dental FJL</title>
  <style>
    @page { 
      size: A4 portrait; 
      margin: ${isQuirurgico ? '12mm 12mm' : '15mm 14mm'}; 
    }
    * {
      box-sizing: border-box;
    }
    body { 
      font-family: Arial, Helvetica, sans-serif; 
      color: #0f172a; 
      margin: 0; 
      padding: 18px; 
      font-size: ${isQuirurgico ? '9pt' : '9.5pt'}; 
      line-height: ${isQuirurgico ? '1.4' : '1.45'}; 
      background: #fff; 
    }
    .no-print {
      background: #0284c7; 
      color: white; 
      padding: 10px 16px; 
      margin-bottom: 16px; 
      border-radius: 6px; 
      display: flex; 
      justify-content: space-between; 
      align-items: center; 
      font-family: sans-serif;
    }
    .header { 
      border-bottom: 2px solid #0f172a; 
      padding-bottom: 6px; 
      margin-bottom: 12px; 
      display: flex; 
      justify-content: space-between; 
      align-items: flex-start; 
    }
    .logo-box h1 { 
      font-size: 14pt; 
      margin: 0; 
      color: #0284c7; 
      letter-spacing: -0.5px;
    }
    .logo-box p { 
      font-size: 7.5pt; 
      color: #64748b; 
      margin: 2px 0 0 0; 
      line-height: 1.25;
    }
    .meta-box { 
      text-align: right; 
      font-size: 7.5pt; 
      color: #334155; 
      line-height: 1.35;
    }
    .title-box { 
      text-align: center; 
      margin: 8px 0 12px 0; 
    }
    .title-box h2 { 
      font-size: ${isQuirurgico ? '11.5pt' : '12pt'}; 
      margin: 0 0 3px 0; 
      text-transform: uppercase; 
      color: #0f172a; 
      letter-spacing: 0.3px;
    }
    .title-box p { 
      font-size: 7.5pt; 
      color: #475569; 
      margin: 0; 
      font-weight: bold; 
    }
    .patient-table { 
      width: 100%; 
      border-collapse: collapse; 
      margin-bottom: 10px; 
      font-size: 8.5pt; 
    }
    .patient-table td { 
      padding: 4px 7px; 
      border: 1px solid #cbd5e1; 
    }
    .patient-table .label { 
      background: #f8fafc; 
      font-weight: bold; 
      width: 18%; 
      color: #334155; 
    }
    .legal-body { 
      font-size: ${isQuirurgico ? '8.5pt' : '9pt'}; 
      line-height: 1.45; 
      text-align: justify; 
      margin-bottom: 12px; 
      color: #1f2937; 
    }
    .legal-body p {
      margin: 0 0 7px 0;
    }
    .clinical-box { 
      border: 1px solid #94a3b8; 
      border-radius: 4px;
      padding: 8px 10px; 
      margin: 5px 0 8px 0; 
      background: #f8fafc; 
      font-size: ${isQuirurgico ? '8.5pt' : '9pt'};
      line-height: 1.4;
      color: #1e293b; 
    }
    .risk-box {
      border: 1px solid #fca5a5;
      border-left: 4px solid #ef4444;
      border-radius: 4px;
      padding: 8px 10px;
      margin: 5px 0 8px 0;
      background: #fef2f2;
      font-size: ${isQuirurgico ? '8.5pt' : '9pt'};
      line-height: 1.4;
      color: #991b1b;
    }
    
    /* BLOQUE COMPLETO DE FIRMAS Y HUELLA DACTILAR */
    .signatures-container { 
      margin-top: 14px; 
      border: 1.5px solid #0f172a; 
      border-radius: 6px; 
      padding: 8px; 
      background: #fafafa;
      page-break-inside: avoid !important; 
      break-inside: avoid !important;
    }
    .signatures-header { 
      font-size: 8.5pt; 
      font-weight: bold; 
      text-transform: uppercase; 
      color: #0f172a; 
      border-bottom: 1px solid #cbd5e1; 
      padding-bottom: 3px; 
      margin-bottom: 3px; 
      text-align: center;
      letter-spacing: 0.2px;
    }
    .signatures-sub { 
      font-size: 7pt; 
      color: #475569; 
      margin: 0 0 8px 0; 
      text-align: center; 
    }
    .signatures-grid { 
      display: flex; 
      gap: 8px; 
      justify-content: space-between; 
      page-break-inside: avoid !important;
      break-inside: avoid !important;
    }
    .sig-card { 
      flex: 1; 
      border: 1px solid #cbd5e1; 
      border-radius: 5px; 
      background: #ffffff; 
      padding: 7px 5px; 
      display: flex; 
      flex-direction: column; 
      justify-content: space-between; 
      text-align: center; 
      font-size: 7.5pt; 
      page-break-inside: avoid !important;
      break-inside: avoid !important;
      min-height: 205px;
    }
    .sig-card-title { 
      font-weight: bold; 
      font-size: 7pt; 
      color: #0f172a; 
      border-bottom: 1px dashed #cbd5e1; 
      padding-bottom: 2px; 
      margin-bottom: 5px; 
      text-transform: uppercase; 
      background: #f8fafc;
      border-radius: 3px;
      padding-top: 2px;
    }
    .sig-space { 
      height: 42px; 
      margin-bottom: 2px; 
    }
    .sig-line-data { 
      border-top: 1px solid #0f172a; 
      padding-top: 3px; 
      margin-top: auto; 
      font-size: 7pt; 
      line-height: 1.25; 
      color: #0f172a; 
    }
    .huella-box { 
      width: 65px; 
      height: 78px; 
      border: 2px dashed #475569; 
      border-radius: 4px; 
      margin: 5px auto 0 auto; 
      display: flex; 
      flex-direction: column; 
      align-items: center; 
      justify-content: center; 
      font-size: 6.5pt; 
      color: #475569; 
      background: #f8fafc; 
      line-height: 1.1; 
    }
    .huella-box .huella-icon { 
      font-size: 14pt; 
      margin-bottom: 1px; 
      opacity: 0.65; 
    }
    .sello-box { 
      width: 78px; 
      height: 78px; 
      border: 1.5px dashed #0284c7; 
      border-radius: 4px; 
      margin: 5px auto 0 auto; 
      display: flex; 
      flex-direction: column; 
      align-items: center; 
      justify-content: center; 
      font-size: 6.5pt; 
      color: #0284c7; 
      background: #f0f9ff; 
      text-align: center; 
      padding: 2px; 
      line-height: 1.1;
    }
    .footer-note { 
      margin-top: 12px; 
      font-size: 7pt; 
      color: #64748b; 
      text-align: center; 
      border-top: 1px solid #e2e8f0; 
      padding-top: 5px; 
    }

    @media print {
      body { 
        padding: 0 !important; 
        background: #fff !important; 
      }
      .no-print { 
        display: none !important; 
      }
      .signatures-container, .sig-card, .signatures-grid { 
        page-break-inside: avoid !important; 
        break-inside: avoid !important; 
      }
    }
  </style>
</head>
<body>
  <div class="no-print">
    <span><b>Consentimiento Informado Personalizado — Clínica Dental FJL</b> (Datos inyectados)</span>
    <button onclick="window.print()" style="background: white; color: #0284c7; border: none; padding: 6px 14px; border-radius: 4px; font-weight: bold; cursor: pointer;">Imprimir / Guardar en PDF</button>
  </div>

  <div class="header">
    <div class="logo-box">
      <h1>CLÍNICA DENTAL FJL</h1>
      <p>CENTRO DE ESPECIALIDADES ODONTOLÓGICAS · SEDE PRINCIPAL</p>
      <p>RUC: 20601234567 · Registro Nacional de IPRESS N° 0002148</p>
    </div>
    <div class="meta-box">
      <div><b>HISTORIA CLÍNICA:</b> HC-${p.id.toString().padStart(5, '0')}</div>
      <div><b>FECHA DE EMISIÓN:</b> ${new Date().toLocaleDateString('es-PE')}</div>
      <div><b>MODALIDAD:</b> SUSCRIPCIÓN FÍSICA AUTÓGRAFA</div>
    </div>
  </div>

  <div class="title-box">
    <h2>${cfg.titulo.toUpperCase()}</h2>
    <p>CONFORME A LA LEY GENERAL DE SALUD N° 26842 Y LA NTS N° 139-MINSA/2018/DGIEM</p>
  </div>

  <table class="patient-table">
    <tr>
      <td class="label">Paciente:</td>
      <td><b>${p.nom}</b></td>
      <td class="label">Documento:</td>
      <td><b>${p.tipo}: ${p.doc}</b></td>
    </tr>
    <tr>
      <td class="label">Edad / Sexo:</td>
      <td>
        <b>${p.edad} años</b> / ${p.sex === 'F' ? 'Femenino' : 'Masculino'}
        ${isMinor ? '<span style="display:inline-block; margin-left:6px; padding:1px 5px; background:#fee2e2; color:#b91c1c; border-radius:3px; font-size:6.5pt; font-weight:bold;">PACIENTE MENOR DE EDAD</span>' : ''}
      </td>
      <td class="label">Teléfono:</td>
      <td>${p.tel}</td>
    </tr>
    <tr>
      <td class="label">Cirujano Dentista:</td>
      <td><b>${cfg.doctorNombre}</b></td>
      <td class="label">Colegiatura:</td>
      <td><b>${cfg.cop}</b></td>
    </tr>
    ${cfg.piezasDentales ? `
    <tr>
      <td class="label">Pieza(s) / Arcada:</td>
      <td colspan="3"><b>${cfg.piezasDentales}</b></td>
    </tr>` : ''}
  </table>

  <div class="legal-body">
    <p>
      <b>1. DECLARACIÓN DEL PACIENTE O REPRESENTANTE LEGAL / APODERADO:</b><br>
      ${isMinor ? `
      Por ser el paciente <b>${p.nom}</b> menor de edad (${p.edad} años), yo, ______________________________________________________________________, identificado con DNI/CE N° ________________________, en mi condición de [ &nbsp; ] Padre &nbsp; [ &nbsp; ] Madre &nbsp; [ &nbsp; ] Tutor Legal / Apoderado, declaro que el cirujano dentista tratante me ha explicado en lenguaje claro y comprensible el diagnóstico clínico, los objetivos del procedimiento odontológico a realizarse, así como sus beneficios, riesgos inherentes, alternativas terapéuticas y consecuencias en caso de interrupción.
      ` : `
      Yo, <b>${p.nom}</b>, identificado con <b>${p.tipo} N° ${p.doc}</b>, en pleno uso de mis facultades mentales (o en mi representación mi apoderado legal debidamente identificado en este acto), declaro que el cirujano dentista tratante me ha explicado en lenguaje claro y comprensible el diagnóstico clínico, los objetivos del procedimiento odontológico a realizarse, así como sus beneficios, riesgos inherentes, alternativas terapéuticas y consecuencias en caso de interrupción.
      `}
    </p>

    <p><b>2. PROCEDIMIENTO CLÍNICO AUTORIZADO (${cfg.procedimientoNombre}):</b></p>
    <div class="clinical-box">
      ${cfg.descripcionClinica}
    </div>

    <p><b>3. RIESGOS INFORMADOS, COMPLICACIONES & ADVERTENCIAS MÉDICAS:</b></p>
    <div class="risk-box">
      <b>Advertencias específicas del procedimiento:</b> ${cfg.riesgosEspecificos}
    </div>

    ${cfg.cuidadosPost ? `
    <p><b>4. CUIDADOS POSTOPERATORIOS & COMPROMISO DEL PACIENTE:</b></p>
    <div class="clinical-box">
      ${cfg.cuidadosPost}
    </div>` : ''}

    <p>
      <b>${cfg.cuidadosPost ? '5' : '4'}. REVOCATORIA DEL CONSENTIMIENTO:</b><br>
      Comprendo que puedo revocar este consentimiento en cualquier momento antes o durante el acto médico, asumiendo la responsabilidad y consecuencias de salud que de dicha decisión deriven.
    </p>
  </div>

  <!-- BLOQUE COMPLETO DE FIRMAS Y HUELLAS DACTILARES -->
  <div class="signatures-container">
    <div class="signatures-header">
      SUSCRIPCIÓN MÉDICO-LEGAL, FIRMAS Y REGISTRO DACTILAR (Ley N° 26842)
    </div>
    <div class="signatures-sub">
      Documento suscrito en físico con plena validez probatoria. Toda enmendadura o tachadura invalida el presente documento.
    </div>

    <div class="signatures-grid">
      <!-- 1. PACIENTE (Mayor de Edad) -->
      <div class="sig-card">
        <div class="sig-card-title">1. PACIENTE (Mayor de Edad)</div>
        <div class="sig-space"></div>
        <div class="sig-line-data">
          <b>Firma del Paciente</b><br>
          ${p.nom}<br>
          <span style="font-size: 6.5pt; color: #475569;">${p.tipo}: ${p.doc} · ${p.edad} años</span>
        </div>
        <div class="huella-box">
          <div class="huella-icon" style="font-size: 8pt; font-weight: bold; color: #475569;">[HUELLA]</div>
          <span>HUELLA DACTILAR<br><b>Índice Derecho</b></span>
        </div>
      </div>

      <!-- 2. PADRE / MADRE / APODERADO LEGAL (En menores de edad o incapaces) -->
      <div class="sig-card">
        <div class="sig-card-title">2. PADRE / MADRE / APODERADO</div>
        <div class="sig-space"></div>
        <div class="sig-line-data">
          <b>Firma del Apoderado Legal</b><br>
          <span style="font-size: 6.5pt;">Nombre: _____________________</span><br>
          <span style="font-size: 6.5pt; color: #475569;">DNI/CE: __________ Tel: _________</span><br>
          <span style="font-size: 6.2pt; color: #334155;">[ ] Padre &nbsp; [ ] Madre &nbsp; [ ] Tutor</span>
        </div>
        <div class="huella-box">
          <div class="huella-icon" style="font-size: 8pt; font-weight: bold; color: #475569;">[HUELLA]</div>
          <span>HUELLA DACTILAR<br><b>Índice Derecho</b></span>
        </div>
      </div>

      <!-- 3. CIRUJANO DENTISTA TRATANTE -->
      <div class="sig-card">
        <div class="sig-card-title">3. CIRUJANO DENTISTA TRATANTE</div>
        <div class="sig-space"></div>
        <div class="sig-line-data">
          <b>Firma y Sello Profesional</b><br>
          ${cfg.doctorNombre}<br>
          <span style="font-size: 6.5pt; color: #475569;">${cfg.cop}</span><br>
          <span style="font-size: 6.2pt; color: #334155;">Fecha: ____/____/2026 Hora: ____:____</span>
        </div>
        <div class="sello-box">
          <div style="font-size: 8pt; font-weight: bold; line-height: 1; margin-bottom: 2px; color: #475569;">[SELLO]</div>
          <span>SELLO OFICIAL<br><b>CON COP VIGENTE</b></span>
        </div>
      </div>
    </div>
  </div>

  <div class="footer-note">
    Documento médico-legal de custodia obligatoria en la Historia Clínica Dental según lo estipulado por la Ley General de Salud N° 26842 y la NTS N° 139-MINSA/2018/DGIEM. Clínica Dental FJL · En caso de extenderse a segunda página, este bloque mantiene plena validez legal.
  </div>
</body>
</html>`;
};

export const generateFormatoBlancoHTML = (p: Paciente, docNom: string, cop: string): string => {
  return generateFormatoPersonalizadoHTML(p, {
    titulo: 'Consentimiento Informado Odontológico',
    nivel: 'corto',
    procedimientoNombre: 'Procedimiento Odontológico General',
    descripcionClinica: 'Procedimiento clínico estomatológico integral orientado a la recuperación de la salud bucal, función masticatoria y estética dental del paciente.',
    riesgosEspecificos: 'Molestias locales transitorias derivadas de la manipulación odontológica y administración de anestesia local infiltrativa. Posible necesidad de procedimientos complementarios según evolución clínica.',
    doctorNombre: docNom,
    cop: cop,
  });
};

export const generateConsentimientoCustodiadoHTML = (p: Paciente, c: ConsentimientoInformado): string => `
<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>${c.titulo} - Expediente Digital Dental FJL</title>
  <style>
    @page { size: A4 portrait; margin: 14mm 12mm; }
    * { box-sizing: border-box; }
    body { font-family: Arial, Helvetica, sans-serif; color: #111827; margin: 0; padding: 20px; font-size: 10pt; line-height: 1.5; background: #fff; }
    .header { border-bottom: 2px solid #0f172a; padding-bottom: 10px; margin-bottom: 14px; display: flex; justify-content: space-between; }
    .badge-ok { background: #dcfce7; color: #166534; padding: 4px 8px; border-radius: 4px; font-weight: bold; font-size: 8pt; display: inline-block; }
    .patient-box { background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 6px; padding: 10px; margin-bottom: 14px; font-size: 9pt; }
    .signatures-grid { display: flex; justify-content: space-between; margin-top: 24px; gap: 10px; page-break-inside: avoid !important; break-inside: avoid !important; }
    .sig-box { flex: 1; text-align: center; border: 1px dashed #94a3b8; padding: 12px 8px; border-radius: 6px; background: #f8fafc; font-size: 8pt; }
    @media print { 
      .no-print { display: none !important; }
      body { padding: 0 !important; }
      .signatures-grid, .sig-box { page-break-inside: avoid !important; break-inside: avoid !important; }
    }
  </style>
</head>
<body>
  <div class="no-print" style="background: #059669; color: white; padding: 10px 16px; margin-bottom: 16px; border-radius: 6px; display: flex; justify-content: space-between; align-items: center; font-family: sans-serif;">
    <span><b>Documento Médico-Legal Custodiado (Ley N° 26842 & NTS N° 139-MINSA)</b></span>
    <button onclick="window.print()" style="background: white; color: #059669; border: none; padding: 6px 14px; border-radius: 4px; font-weight: bold; cursor: pointer;">Imprimir / Guardar en PDF</button>
  </div>
  <div class="header">
    <div>
      <h2 style="margin: 0; color: #0284c7; font-size: 15pt;">CLÍNICA DENTAL FJL</h2>
      <div style="font-size: 8.5pt; color: #64748b;">EXPEDIENTE DE CONSENTIMIENTO INFORMADO FÍSICO DIGITALIZADO</div>
    </div>
    <div style="text-align: right; font-size: 8pt;">
      <div><b>N° REGISTRO:</b> ${c.id}</div>
      <div><b>HISTORIA CLÍNICA:</b> HC-${p.id.toString().padStart(5, '0')}</div>
      <div class="badge-ok" style="margin-top: 4px;">FIRMA Y HUELLA EN CUSTODIA</div>
    </div>
  </div>
  <div class="patient-box">
    <b>Paciente:</b> ${p.nom} &nbsp;|&nbsp; <b>${p.tipo}:</b> ${p.doc} &nbsp;|&nbsp; <b>Edad:</b> ${p.edad} años &nbsp;|&nbsp; <b>Fecha de Suscripción:</b> ${c.fechaFirma || '—'} &nbsp;|&nbsp; <b>Cirujano:</b> ${c.doctorTestigo || 'Dra. Valeria Ríos'}
  </div>
  <h3 style="text-align: center; text-transform: uppercase; margin: 14px 0 6px 0; font-size: 11.5pt;">${c.titulo}</h3>
  <div style="text-align: justify; font-size: 9.5pt; line-height: 1.5; margin-bottom: 16px;">
    <p><b>ALCANCE CLÍNICO INFORMADO:</b> ${c.descripcion}</p>
    <p>Se deja constancia formal en la Historia Clínica que el paciente (o su padre, madre o apoderado legal en caso de ser menor de edad) suscribió presencialmente el documento físico con firma autógrafa y huella dactilar, tras recibir amplia explicación clínica respecto a la naturaleza del acto quirúrgico/odontológico, sus riesgos previsibles y cuidados postoperatorios.</p>
  </div>
  <div class="signatures-grid">
    <div class="sig-box">
      <div style="font-family: Brush Script MT, cursive; font-size: 22pt; color: #0f172a; height: 42px;">
        ${p.nom.split(' ')[0]} ${p.nom.split(' ')[1] || ''}
      </div>
      <div style="border-top: 1px solid #334155; padding-top: 4px; font-size: 8pt; font-weight: bold;">
        FIRMA DEL PACIENTE O APODERADO
      </div>
      <div style="font-size: 7.5pt; color: #64748b; margin-top: 2px;">
        ${p.edad < 18 ? 'Suscrito por Padre / Madre / Tutor Legal' : `Doc: ${p.doc}`}
      </div>
    </div>
    <div class="sig-box">
      <div style="font-size: 9pt; height: 42px; display: flex; align-items: center; justify-content: center; font-weight: bold; color: #475569;">[ HUELLA DACTILAR ]</div>
      <div style="border-top: 1px solid #334155; padding-top: 4px; font-size: 8pt; font-weight: bold;">
        HUELLA DACTILAR VERIFICADA
      </div>
      <div style="font-size: 7.5pt; color: #64748b; margin-top: 2px;">
        Índice Derecho Registrado
      </div>
    </div>
    <div class="sig-box">
      <div style="font-size: 11pt; font-weight: bold; color: #0284c7; height: 42px; display: flex; align-items: center; justify-content: center;">
        Dra. Valeria Ríos
      </div>
      <div style="border-top: 1px solid #334155; padding-top: 4px; font-size: 8pt; font-weight: bold;">
        CIRUJANO DENTISTA (COP 33620)
      </div>
      <div style="font-size: 7.5pt; color: #64748b; margin-top: 2px;">
        Firma & Sello de Verificación
      </div>
    </div>
  </div>
  <div style="margin-top: 24px; text-align: center; font-size: 7.5pt; color: #64748b; border-top: 1px solid #e2e8f0; padding-top: 6px;">
    Documento certificado y digitalizado bajo la Ley General de Salud N° 26842 y Directiva NTS N° 139-MINSA. Archivo oficial de Dental FJL.
  </div>
</body>
</html>
`;
