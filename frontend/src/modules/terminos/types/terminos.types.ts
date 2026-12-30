export interface TerminosModuleProps {
  onShowToast?: (msg: string) => void;
}

export interface TerminoSeccion {
  id: number;
  titulo: string;
  resumen: string;
  contenido: {
    parrafos: string[];
    puntosClave?: string[];
    normativa?: string;
  };
}

export const SECCIONES_LEGALES: TerminoSeccion[] = [
  {
    id: 1,
    titulo: '1. Introducción y Aceptación',
    resumen: 'Marco normativo del software odontológico SaaS y aceptación vinculante de términos.',
    contenido: {
      parrafos: [
        'El presente documento establece los términos, condiciones y políticas de uso legal del software clínico como servicio (SaaS) Dental FC / Dental ArkFlow, desarrollado para la administración estomatológica de clínicas dentales y consultorios de odontólogos independientes.',
        'Al acceder, registrar credenciales o interactuar con cualquier módulo de la plataforma, el usuario contratante (odontólogo titular independiente, cirujano dentista, personal médico o administrativo) declara haber leído, comprendido y aceptado plenamente todas las disposiciones aquí contenidas sin reserva alguna.',
      ],
      puntosClave: [
        'Licencia de uso otorgada a la clínica dental o consultorio unipersonal contratante.',
        'Uso estrictamente confidencial de credenciales personales de acceso médico.',
        'Aceptación incondicional de los protocolos de seguridad y auditoría en tiempo real.',
      ],
      normativa: 'Conforme a la Ley General de Salud N° 26842 y normativa sectorial del MINSA.',
    },
  },
  {
    id: 2,
    titulo: '2. Privacidad y Datos Sensibles',
    resumen: 'Tratamiento de historias clínicas, datos biomédicos y confidencialidad médica.',
    contenido: {
      parrafos: [
        'De acuerdo con la Ley de Protección de Datos Personales (Ley N° 29733), toda la información clínica odontológica, antecedentes patológicos, odontogramas, radiografías y prescripciones son calificados formalmente como Datos Sensibles de Salud.',
        'La clínica y sus profesionales asumen el deber inquebrantable de secreto profesional y confidencialidad. Ningún miembro del equipo podrá extraer, compartir, fotografiar o divulgar registros médicos fuera del estricto marco de la atención asistencial del paciente.',
      ],
      puntosClave: [
        'Aislamiento de bases de datos por sede clínica (arquitectura multi-tenant criptográfica).',
        'Cifrado de extremo a extremo en tránsito (TLS 1.3) y en reposo (AES-256).',
        'Derecho exclusivo de acceso, rectificación y cancelación por parte del paciente titular.',
      ],
      normativa: 'Ley N° 29733 de Protección de Datos Personales y secreto médico deontológico COP.',
    },
  },
  {
    id: 3,
    titulo: '3. Responsabilidad de Cuentas y Accesos',
    resumen: 'Custodia de contraseñas, roles de usuario y responsabilidad médica individual.',
    contenido: {
      parrafos: [
        'Cada usuario habilitado es responsable único de la confidencialidad de su usuario y contraseña institucional. Queda expresamente prohibido el uso compartido de cuentas entre especialistas o personal de apoyo.',
        'El sistema mantiene un registro forense inmutable de auditoría donde cada inicio de sesión, modificación de odontograma o emisión de comprobante queda asociado a la identidad del profesional, dirección IP y marca de tiempo.',
      ],
      puntosClave: [
        'Cierre automático de sesión tras inactividad prolongada en consultorio.',
        'Obligación de reporte inmediato ante cualquier sospecha de vulneración de credenciales.',
        'Los diagnósticos y recetas emitidos son de responsabilidad exclusiva del dentista colegiado (COP).',
      ],
      normativa: 'Código de Ética y Deontología del Colegio Odontológico del Perú (COP).',
    },
  },
  {
    id: 4,
    titulo: '4. Transacciones, Caja y Comprobantes Internos',
    resumen: 'Registro contable fidedigno, arqueo de caja y emisión de recibos internos de atención.',
    contenido: {
      parrafos: [
        'Todo ingreso, abono, anticipo o cobro registrado en el módulo de Caja Diaria debe corresponder fidedignamente a prestaciones odontológicas o aranceles efectivamente cotizados en el catálogo de tratamientos del consultorio o clínica.',
        'La plataforma gestiona actualmente comprobantes y recibos internos de atención clínica y control de caja (sin requerir integración electrónica activa ante SUNAT). Cada clínica u odontólogo es responsable del cumplimiento tributario externo ante la autoridad fiscal según su régimen.',
      ],
      puntosClave: [
        'Trazabilidad correlativa de recibos y movimientos internos de caja.',
        'Registro obligatorio del método de pago (Efectivo, Tarjeta POS, Yape, Plin o Transferencia).',
        'Cuadre de caja diario y conciliación al cierre de cada jornada clínica.',
      ],
      normativa: 'Normativa interna de control financiero y Código Tributario aplicable.',
    },
  },
  {
    id: 5,
    titulo: '5. Terminación e Incumplimiento',
    resumen: 'Sanciones, revocación de accesos por mala praxis o vulneración de datos.',
    contenido: {
      parrafos: [
        'La clínica Dental FC se reserva el derecho de suspender o revocar el acceso de forma inmediata a cualquier usuario del sistema que incumpla las políticas de confidencialidad de datos de pacientes, abuse del uso de la red o manipule de forma maliciosa las bases de datos de cobros y facturación.',
        'El cese laboral o profesional de un especialista conlleva la inhabilitación automática e irrevocable de su perfil en la plataforma, preservándose la integridad histórica de sus actos médicos conforme a ley.',
      ],
      puntosClave: [
        'Inhabilitación inmediata ante filtración intencional de fichas o radiografías.',
        'Retención de auditoría forense por un periodo mínimo de 20 años según normativa de salud.',
        'Responsabilidad civil y penal derivada del mal uso de historias clínicas electrónicas.',
      ],
      normativa: 'Norma Técnica de Salud para la Gestión de Historias Clínicas (NTS N° 139-MINSA).',
    },
  },
  {
    id: 6,
    titulo: '6. Límite de Responsabilidad e Indemnidad',
    resumen: 'Tope indemnizatorio contractual y exclusión de lucro cesante y daños indirectos.',
    contenido: {
      parrafos: [
        'Ante cualquier evento fortuito, caída de conectividad de centros de datos en la nube o anomalía técnica, la responsabilidad económica máxima acumulada de Dental ArkFlow / Dental FC frente a la clínica contratante se limitará única y estrictamente al importe pagado en sus últimos tres (3) meses de suscripción.',
        'Queda expresamente excluida toda reclamación por concepto de lucro cesante, pérdida de clientela, daño emergente o sanciones impuestas a la clínica por negligencia en sus procesos asistenciales internos.',
      ],
      puntosClave: [
        'Tope indemnizatorio equivalente a 3 meses del plan contratado.',
        'Exclusión total de lucro cesante o pérdidas comerciales derivadas.',
        'Cláusula de indemnidad a favor del proveedor tecnológico.',
      ],
      normativa: 'Código Civil del Perú (Art. 1321 y siguientes sobre inejecución de obligaciones).',
    },
  },
  {
    id: 7,
    titulo: '7. Encargo de Tratamiento de Datos (DPA)',
    resumen: 'Delimitación de roles: Clínica u Odontólogo como Titular del Banco y SaaS como Encargado.',
    contenido: {
      parrafos: [
        'La clínica u odontólogo contratante declara y garantiza ser el Titular del Banco de Datos Personales de Pacientes ante la Autoridad Nacional de Protección de Datos Personales (ANPD / MINJUS), siendo de su entera incumbencia recabar las autorizaciones correspondientes de ley.',
        'Dental ArkFlow actúa bajo la condición jurídica exclusiva de Encargado del Tratamiento, limitándose a custodiar y procesar la información según los requerimientos operativos del contratante, sin adquirir derecho alguno sobre la misma.',
      ],
      puntosClave: [
        'La clínica o el odontólogo titular es responsable exclusivo del banco de datos de salud.',
        'El SaaS actúa únicamente como custodio y procesador tecnológico.',
        'Deslinde total frente a multas de la ANPD por falta de consentimiento físico del paciente.',
      ],
      normativa: 'Ley N° 29733 de Protección de Datos Personales y su Reglamento (D.S. 003-2013-JUS).',
    },
  },
  {
    id: 8,
    titulo: '8. Custodia de 15 Años y Exportabilidad',
    resumen: 'Periodo de gracia de 30 días para descarga íntegra de expedientes ante rescisión.',
    contenido: {
      parrafos: [
        'En conformidad con la Resolución Ministerial N° 214-2018/MINSA, los prestadores de salud están obligados a custodiar las historias clínicas por al menos 15 años. Ante la terminación voluntaria del servicio, la clínica dispondrá de un periodo de gracia de treinta (30) días calendario para exportar la totalidad de sus fichas, notas SOAP, odontogramas y recibos en PDF y Excel.',
        'Concluido dicho plazo sin solicitud expresa de prórroga, el sistema procederá a la depuración técnica segura de la base de datos de la sede, extinguiéndose toda responsabilidad de custodia para el proveedor SaaS.',
      ],
      puntosClave: [
        '30 días de gracia post-cancelación para descarga completa de expedientes.',
        'Exportación sin costo en formatos universales (PDF y Excel).',
        'Cumplimiento del deber legal de retención médica a cargo de la clínica.',
      ],
      normativa: 'Resolución Ministerial N° 214-2018/MINSA (NTS N° 139-MINSA/2018/DGIEM).',
    },
  },
  {
    id: 9,
    titulo: '9. Deslinde Tributario y Facturación Opcional',
    resumen: 'Responsabilidad tributaria exclusiva de la clínica u odontólogo en comprobantes fiscales.',
    contenido: {
      parrafos: [
        'Mientras el módulo de conexión electrónica SUNAT no se encuentre habilitado por el usuario contratante, la plataforma opera exclusivamente como registro interno administrativo de atención y pagos.',
        'En caso de habilitarse en el futuro la integración tributaria opcional o de emitir comprobantes externos, cada clínica u odontólogo independiente responde civil y tributariamente ante la SUNAT por la veracidad de sus operaciones y el pago oportuno de sus impuestos.',
      ],
      puntosClave: [
        'Operación administrativa interna sin requerir conexión SUNAT activa.',
        'Cada clínica u odontólogo responde al 100% por sus obligaciones tributarias externas.',
        'Custodia aislada y opcional para futuras credenciales PSE cuando se habiliten.',
      ],
      normativa: 'Texto Único Ordenado del Código Tributario.',
    },
  },
  {
    id: 10,
    titulo: '10. Propiedad Intelectual y Licenciamiento',
    resumen: 'Protección de código, esquemas y odontograma contra copia o ingeniería inversa.',
    contenido: {
      parrafos: [
        'La plataforma Dental ArkFlow / Dental FC, su arquitectura, componentes interactivos de odontograma, algoritmos y diseño gráfico son propiedad intelectual protegida por el Decreto Legislativo N° 822 (Ley sobre el Derecho de Autor) e Indecopi.',
        'La suscripción confiere una licencia temporal de uso como servicio web. Queda terminantemente prohibido descompilar, realizar ingeniería inversa, revender, alquilar o comercializar copias o derivaciones del software.',
      ],
      puntosClave: [
        'Licencia de uso SaaS (no transferencia ni venta de código fuente).',
        'Protección autoral sobre el Odontograma FDI y lógica de negocio.',
        'Prohibición expresa de copia, reventa o ingeniería inversa.',
      ],
      normativa: 'Decreto Legislativo N° 822 (Ley sobre el Derecho de Autor) - Indecopi.',
    },
  },
];

