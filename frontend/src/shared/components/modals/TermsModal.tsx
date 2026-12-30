import React from 'react';
import { Icon } from '../Icon';
import './TermsModal.css';

interface TermsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const TermsModal: React.FC<TermsModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="modal-overlay" role="dialog" aria-modal="true" aria-labelledby="terms-title">
      <div className="terms-modal-card">
        {/* Cabecera del Modal */}
        <div className="terms-modal-head">
          <div className="terms-head-title-wrap">
            <div className="terms-head-icon">
              <Icon name="shield" size="lg" />
            </div>
            <div>
              <h3 id="terms-title" className="terms-head-title">
                Términos y Condiciones de Uso del Sistema Dental ArkFlow
              </h3>
              <p className="terms-head-sub">
                Marco Legal, Privacidad Sanitaria y Contrato de Software Odontológico SaaS
              </p>
            </div>
          </div>
          <button className="icon-btn" onClick={onClose} aria-label="Cerrar modal" title="Cerrar ventana">
            <Icon name="x" size="sm" />
          </button>
        </div>

        {/* Barra de Estado Legal y Vigencia */}
        <div className="terms-status-bar">
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span className="pill">
              <Icon name="check" size="sm" />
              <span>Vigente 2026</span>
            </span>
            <span>Versión contractual: <b>v2.4 Enterprise</b></span>
          </div>
          <div>
            <span>Homologación: <b>MINSA / DIGEMID / Ley N° 29733</b></span>
          </div>
        </div>

        {/* Cuerpo con Cláusulas Legales y Médicas */}
        <div className="terms-modal-body">
          <div className="terms-notice-banner">
            <Icon name="shield" size="md" style={{ color: 'var(--primary)', flexShrink: 0, marginTop: '2px' }} />
            <div>
              <b>Aviso Legal Obligatorio:</b> El uso de la plataforma <b>Dental FC</b> implica la aceptación plena e incondicional de los términos y condiciones aquí dispuestos. Todo el personal clínico y administrativo debe observar el estricto cumplimiento del secreto médico y la protección de datos biomédicos.
            </div>
          </div>

          {/* Cláusula 1 */}
          <div className="terms-section">
            <h4>
              <span className="sec-num">01</span>
              <span>Naturaleza y Objeto del Servicio</span>
            </h4>
            <p>
              Dental ArkFLow es una solución integral de software como servicio (SaaS) multi-tenant diseñada para la administración clínica, gestión de fichas odontológicas, odontograma estandarizado FDI, programación de turnos, control de insumos y liquidación de caja para instituciones odontológicas.
            </p>
            <p>
              La licencia otorgada es de carácter institucional, revocable, no exclusiva e intransferible, condicionada a la vigencia del plan de suscripción contratado.
            </p>
          </div>

          {/* Cláusula 2 */}
          <div className="terms-section">
            <h4>
              <span className="sec-num">02</span>
              <span>Protección de Datos Personales y Datos Sensibles (Ley N° 29733)</span>
            </h4>
            <p>
              De conformidad con la Ley de Protección de Datos Personales (Ley N° 29733) y su reglamento, toda información clínica, biométrica, radiográfica y de salud bucal recopilada en Dental FC es clasificada como <b>Dato Sensible</b>.
            </p>
            <ul>
              <li>Los datos de los pacientes pertenecen exclusivamente a la clínica y al titular del dato.</li>
              <li>Dental FC no comercializa, transfiere ni utiliza registros médicos para fines ajenos al servicio.</li>
              <li>Los profesionales tratantes están legalmente obligados al secreto profesional médico (Ley General de Salud N° 26842).</li>
            </ul>
          </div>

          {/* Cláusula 3 */}
          <div className="terms-section">
            <h4>
              <span className="sec-num">03</span>
              <span>Responsabilidad Profesional y Autonomía Médica</span>
            </h4>
            <p>
              El software Dental FC actúa como un soporte tecnológico y de archivo documental. <b>El diagnóstico, la elaboración del plan de tratamiento, la prescripción farmacológica y la ejecución de actos operatorios o quirúrgicos son de exclusiva responsabilidad del Cirujano Dentista colegiado y habilitado</b>.
            </p>
            <p>
              Dental FC no sustituye el juicio clínico profesional ni asume responsabilidad por diagnósticos o prescripciones emitidas por los usuarios habilitados.
            </p>
          </div>

          {/* Cláusula 4 */}
          <div className="terms-section">
            <h4>
              <span className="sec-num">04</span>
              <span>Seguridad, Aislamiento Multi-Tenant y Copias de Seguridad</span>
            </h4>
            <p>
              Para garantizar la confidencialidad absoluta e integridad de la información clínica, la arquitectura de Dental FC implementa:
            </p>
            <ul>
              <li><b>Aislamiento Criptográfico por Tenant:</b> Cada organización o sede opera con estricto filtrado de acceso mediante columna <code style={{ color: 'var(--primary)', fontWeight: 600 }}>tenant_id</code> a nivel de base de datos.</li>
              <li><b>Cifrado de Alto Nivel:</b> Encriptación en tránsito mediante TLS 1.3 y en reposo mediante algoritmo AES-256 bits.</li>
              <li><b>Trazabilidad y Auditoría Forense:</b> Cada modificación en historias clínicas y odontogramas genera un registro inmutable con sello de tiempo, usuario y terminal.</li>
            </ul>
          </div>

          {/* Cláusula 5 */}
          <div className="terms-section">
            <h4>
              <span className="sec-num">05</span>
              <span>Obligaciones del Usuario y Custodia de Credenciales</span>
            </h4>
            <p>
              Cada usuario con acceso a la plataforma es custodio exclusivo de su nombre de usuario y contraseña. Está prohibido compartir credenciales personales entre odontólogos o asistentes. Cualquier acción realizada bajo una sesión activa será atribuida legalmente al titular de la cuenta correspondiente.
            </p>
          </div>

          {/* Cláusula 6 */}
          <div className="terms-section">
            <h4>
              <span className="sec-num">06</span>
              <span>Disponibilidad (SLA) y Mesa de Soporte</span>
            </h4>
            <p>
              Dental FC se compromete a mantener un nivel de servicio y disponibilidad operativa no menor al <b>99.8% mensual</b>, con ventanas de mantenimiento programadas fuera del horario asistencial de la clínica y asistencia técnica a través del módulo institucional de Soporte.
            </p>
          </div>

          {/* Cláusula 7 */}
          <div className="terms-section">
            <h4>
              <span className="sec-num">07</span>
              <span>Límite de Responsabilidad Económica e Indemnidad (Cap on Liability)</span>
            </h4>
            <p>
              Ante cualquier eventualidad, interrupción de servicios en la nube, fuerza mayor o incidencia técnica del software, <b>la responsabilidad económica máxima acumulada de Dental ArkFlow / Dental FC frente a la clínica contratante se limitará única y estrictamente al importe total efectivamente abonado por la clínica en sus últimos tres (3) meses de suscripción</b>.
            </p>
            <p>
              Queda expresamente excluida toda indemnización o reclamo por lucro cesante, pérdida de ingresos o clientela, daño emergente indirecto o multas de terceros impuestas a la clínica por negligencia en sus procesos operativos internos.
            </p>
          </div>

          {/* Cláusula 8 */}
          <div className="terms-section">
            <h4>
              <span className="sec-num">08</span>
              <span>Acuerdo de Encargo de Tratamiento de Datos (DPA B2B · Ley N° 29733)</span>
            </h4>
            <p>
              La clínica contratante declara y garantiza ser el <b>Titular del Banco de Datos Personales</b> ante la Autoridad Nacional de Protección de Datos Personales (ANPD / MINJUS) y contar con la debida autorización de sus pacientes y personal para el ingreso de su información al sistema.
            </p>
            <ul>
              <li>Dental ArkFlow interviene con la calidad exclusiva de <b>Encargado del Tratamiento</b>, limitándose a almacenar y procesar la información bajo instrucciones operativas de la clínica.</li>
              <li>El software no adquiere propiedad, titularidad ni derechos de explotación sobre los expedientes clínicos de los pacientes.</li>
              <li>La clínica mantiene indemne a Dental ArkFlow frente a cualquier sanción o reclamo administrativo derivado del incumplimiento en su deber de recabar consentimientos informados presenciales.</li>
            </ul>
          </div>

          {/* Cláusula 9 */}
          <div className="terms-section">
            <h4>
              <span className="sec-num">09</span>
              <span>Política de Rescisión, Exportabilidad y Custodia de 15 Años (NTS N° 139-MINSA)</span>
            </h4>
            <p>
              En estricta observancia de la Resolución Ministerial N° 214-2018/MINSA y la Norma Técnica de Salud para la Gestión de Historias Clínicas (que exige a los prestadores de salud custodiar los expedientes clínicos por un plazo mínimo de 15 años):
            </p>
            <ul>
              <li>Ante la rescisión voluntaria o falta de renovación del plan contratado, Dental ArkFlow habilitará un <b>periodo de gracia de treinta (30) días calendario</b> para que la clínica exporte y descargue la totalidad de sus historias clínicas, evoluciones SOAP, odontogramas y arqueos contables en formatos estándar (PDF consolidado y hojas de cálculo Excel .csv/.xlsx).</li>
              <li>Finalizado dicho periodo de resguardo sin solicitud expresa de prórroga, el sistema quedará facultado para la depuración y baja técnica de la instancia, extinguiéndose la obligación de almacenamiento en la nube sin responsabilidad ulterior para el proveedor tecnológico.</li>
            </ul>
          </div>

          {/* Cláusula 10 */}
          <div className="terms-section">
            <h4>
              <span className="sec-num">10</span>
              <span>Deslinde de Responsabilidad Tributaria y Facturación (SUNAT)</span>
            </h4>
            <p>
              La emisión de comprobantes de pago electrónicos (Boletas de Venta, Facturas Electrónicas y Notas de Crédito) a través de la plataforma se efectúa bajo el RUC, certificado digital y clave SOL exclusiva de la clínica contratante.
            </p>
            <p>
              <b>La clínica es la única obligada tributaria ante la SUNAT</b> por la veracidad de los importes, el cobro correcto de tributos (IGV y pagos a cuenta de Renta) y el cumplimiento de los plazos de emisión y comunicación de baja, deslindando al software de cualquier contingencia, sanción tributaria o auditoría fiscal.
            </p>
          </div>

          {/* Cláusula 11 */}
          <div className="terms-section">
            <h4>
              <span className="sec-num">11</span>
              <span>Propiedad Intelectual y Licenciamiento SaaS (D.L. N° 822 · Indecopi)</span>
            </h4>
            <p>
              Todos los componentes que conforman Dental ArkFlow / Dental FC —incluyendo el código fuente, la arquitectura multi-tenant, los esquemas de bases de datos, los gráficos vectoriales del Odontograma interactivo FDI, el diseño de interfaces y los algoritmos clínicos— son propiedad intelectual protegida por el Decreto Legislativo N° 822 (Ley sobre el Derecho de Autor) y tratados internacionales de la OMPI.
            </p>
            <p>
              La contratación del servicio confiere una licencia de uso temporal, limitada, intransferible y no exclusiva. Queda expresamente prohibido realizar ingeniería inversa, descompilar, duplicar, alquilar, sublicenciar o comercializar derivaciones de la plataforma.
            </p>
          </div>
        </div>

        {/* Pie del Modal */}
        <div className="terms-modal-foot">
          <div className="terms-foot-legal">
            <Icon name="tooth" size="sm" style={{ color: 'var(--primary)' }} />
            <span>Dental ArkFlow ERP Odontológico SaaS · Registros Clínicos Seguros</span>
          </div>
          <div className="terms-foot-actions">
            <button
              type="button"
              className="btn btn-secondary"
              onClick={handlePrint}
              title="Descargar términos legales en PDF"
            >
              <Icon name="download" size="sm" />
              <span>Descargar PDF</span>
            </button>
            <button className="btn btn-primary" onClick={onClose}>
              <Icon name="check" size="sm" />
              <span>Entendido y Aceptar</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
