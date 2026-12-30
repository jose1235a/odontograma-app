# 📊 Comparativa Integral: Base de Datos (`database.sql`) vs. Sistema (Frontend & Lógica ERP)
**Proyecto:** Dental FJL / Nexora Dental  
**Fecha de Auditoría:** 29 de Octubre de 2026  
**Documento:** Gap Analysis & Matriz de Correspondencia Bidireccional  

---

## 🎯 Resumen Ejecutivo

Este documento detalla la auditoría técnica bidireccional entre:
1. **La Base de Datos Relacional (`database.sql`):** 54 tablas normalizadas en MySQL 8.x con arquitectura Multi-Tenant (`tenant_id`), restricciones de integridad referencial, catálogos estáticos y estructura transaccional clínica y financiera.
2. **El Sistema ERP Operativo (Frontend React + TS):** 18 módulos funcionales, tipos TypeScript (`dental.types.ts`), interfaces interactivas (Odontograma FDI, Matriz de Agenda de Boxes, Ficha del Paciente, Caja, Equipo, Soporte, Importador Excel).

---

## 🗺️ Mapa General de Dominios y Cobertura

| Dominio Funcional | Tablas en `database.sql` | Módulos en Frontend / UI | Estado de Alineación |
| :--- | :--- | :--- | :--- |
| **SaaS & Multi-Tenancy** | `tenants`, `Planes`, `Suscripciones`, `Rol_system`, `system_user` | `TenantsModule`, `PlanesModule` | 🟢 Alto (90%) |
| **Seguridad & Accesos** | `roles`, `Permisos`, `Rol_permisos`, `users`, `user_roles`, `Auditorias` | `RolesModule`, `AuditoriaModule` | 🟢 Alto (85%) |
| **Organización Clínica** | `Sucursales`, `Consultorios`, `Empleados`, `odontologos`, `Especialidades`, `Horarios`, `Bloqueos` | `EquipoModule`, `ConfiguracionModule` | 🟡 Medio (70%) |
| **Gestión de Pacientes** | `Pacientes`, `Consentimientos`, `Antecedentes_medicos`, `Etiquetas`, `Paciente_etiquetas` | `PacientesModule`, `FichaPacientePage` | 🟢 Alto (80%) |
| **Agenda y Citas** | `Citas`, `agendas_personales`, `Consultas` | `AgendaModule` | 🟢 Alto (85%) |
| **Clínica & Odontograma** | `Historial_clinico`, `Diagnosticos`, `Piezas_dental`, `Estado_dental`, `Odontogramas`, `Odontograma_detalles` | `HistoriaModule`, `OdontogramaModule`, `FichaPacientePage` | 🟡 Medio (65%) |
| **Tratamientos & Tarifario** | `Tipo_tratamiento`, `Tratamientos`, `Tratamientos_detalle`, `Sesiones` | `TratamientosModule` | 🟡 Medio (75%) |
| **Inventario & Stock** | `Productos`, `Inventario`, `Movimiento_inventario` | `InventarioModule` | 🟢 Alto (85%) |
| **Caja & Finanzas** | `caja`, `Movimiento_de_caja`, `Metodos_pago`, `Pagos`, `Comprobante` | `CajaModule`, `ReportesModule` | 🟢 Alto (80%) |
| **Soporte & Tickets** | `Recomendacion_mejora` | `SoporteModule` (Modo Paciente + Clínica) | 🔴 Discrepancia Alta (30%) |
| **Migración de Datos** | *Sin tablas en BD* | `ExcelImportModule` | 🔴 Solo en Frontend |

---

## 📌 PARTE 1: Lo que tiene la Base de Datos (`database.sql`) y NO está reflejado en el Sistema

A continuación se listan las entidades, columnas y modelos definidos a nivel relacional en SQL que actualmente no tienen pantalla, componente o visualización completa en el Frontend:

### 1. Gestión de Consultas y Diagnósticos CIE-10
* **Tablas en BD:** `Consultas` y `Diagnosticos`.
* **Lo que tiene la BD:**
  * Separación formal entre **Cita** (reserva de horario en la agenda) y **Consulta** (el acto médico real).
  * Código oficial **CIE-10** (`codigo_cie10` VARCHAR(10)) para catalogación internacional de patologías bucales y diagnósticos estandarizados.
* **Estado en el Sistema:**
  * El sistema registra citas y tratamientos completados en la ficha del paciente, pero no dispone de un catálogo de diagnósticos con búsqueda por código CIE-10 ni formulario de registro de consulta formal independiente de la cita.

### 2. Múltiples Sesiones de Tratamiento (`Sesiones`)
* **Tabla en BD:** `Sesiones`.
* **Lo que tiene la BD:**
  * Control granular de tratamientos en múltiples etapas (`tratamiento_detalle_id`, `fecha`, `observaciones`, `estado`: 'pendiente', 'realizada', 'cancelada'). Permite modelar tratamientos complejos (ej. Endodoncia en 3 sesiones o rehabilitación oral escalonada).
* **Estado en el Sistema:**
  * En la Ficha del Paciente, un tratamiento solo tiene un estado simple global (*'Realizado'*, *'En curso'*, *'Pendiente'*), sin desglose de calendario de sesiones ni control de asistencia por sesión.

### 3. Consentimientos Informados Digitales (`Consentimientos`)
* **Tabla en BD:** `Consentimientos`.
* **Lo que tiene la BD:**
  * Almacenamiento de documentos legales (`titulo`, `archivo_path`), indicador de firma (`firmado` TINYINT(1)), y fecha exacta de suscripción digital (`fecha_firma`).
* **Estado en el Sistema:**
  * La Ficha del Paciente cuenta con un visor de "Archivos & Fotos", pero no existe una interfaz para seleccionar plantillas de consentimientos (quirúrgico, anestésico, ortodóntico) ni captura de firma digital.

### 4. Tareas Internas del Personal (`Tareas`)
* **Tabla en BD:** `Tareas`.
* **Lo que tiene la BD:**
  * Flujo de tareas internas asignadas a empleados de la clínica (`titulo`, `descripcion`, `fecha_limite`, `estado`: 'pendiente', 'en_progreso', 'completada', 'vencida').
* **Estado en el Sistema:**
  * No existe vista de Tareas, tablero Kanban ni lista de pendientes internos en el dashboard o menú lateral.

### 5. Agendas Personales de Usuarios (`agendas_personales`)
* **Tabla en BD:** `agendas_personales`.
* **Lo que tiene la BD:**
  * Registro de compromisos, reuniones administrativas o recordatorios privados de los usuarios (`user_id`, `fecha_inicio`, `fecha_fin`).
* **Estado en el Sistema:**
  * La agenda actual (`AgendaModule`) es 100% clínica (centrada en sillones/boxes, pacientes y doctores), sin soporte para calendarios personales o administrativos.

### 6. Sistema de Logs Técnicos por Nivel (`Logs`)
* **Tabla en BD:** `Logs`.
* **Lo que tiene la BD:**
  * Almacenamiento de logs de servidor/sistema (`nivel`: INFO, WARN, ERROR, `mensaje`, `fecha`).
* **Estado en el Sistema:**
  * Existe el módulo de `AuditoriaModule`, pero este solo muestra auditoría de negocio para usuarios (ej. *"Dr. Pérez modificó paciente"*), careciendo de una consola de logs técnicos de infraestructura.

### 7. Facturación Electrónica SUNAT Completa (`Comprobante`)
* **Tabla en BD:** `Comprobante`.
* **Lo que tiene la BD:**
  * Almacenamiento de `xml_path` (archivo XML con firma digital del emisor) y `pdf_path`, serie y correlativo formal de comprobantes tributarios.
* **Estado en el Sistema:**
  * La interfaz de cobros emite recibos y boletas simuladas, pero no cuenta con descarga de XML UBL 2.1, display de hash de firma, ni trazabilidad del estado del CDR (Constancia de Recepción SUNAT).

### 8. Comisiones y Contratos de Empleados
* **Tablas en BD:** `Empleados`, `odontologos`.
* **Lo que tiene la BD:**
  * `porcentaje_comision` en `odontologos`.
  * `fecha_ingreso`, `cargo`, `documento_identidad` en `Empleados`.
* **Estado en el Sistema:**
  * La vista de equipo muestra tarjetas de especialistas y turnos, pero no tiene calculadora de liquidación de comisiones asistenciales ni gestión de contratos de empleados.

---

## 📌 PARTE 2: Lo que tiene el Sistema y NO está en la Base de Datos (`database.sql`)

A continuación se listan las funcionalidades, variables y modelos que están implementados en el Frontend pero que carecen de soporte estructural en el schema SQL:

### 1. Sistema de Soporte Técnico y Modo Paciente
* **En el Sistema:**
  * `SoporteModule` cuenta con:
    * Switch de roles: **Modo Paciente** vs **Modo Clínica**.
    * Registro de incidentes con tipificación (`problema_tecnico`, `duda_facturacion`, `sugerencia`, `urgencia_medica`).
    * Bandeja de entrada de la clínica en tiempo real con estados (`Abierto`, `En Revisión`, `Resuelto`).
    * Chat directo por WhatsApp al número de soporte.
* **En la BD:**
  * La base de datos solo posee la tabla `Recomendacion_mejora` (que únicamente almacena un texto libre `comentario`).
  * ❌ **Falta tabla:** `Tickets_soporte` (con campos: `paciente_id`, `tenant_id`, `origen`, `categoria`, `prioridad`, `estado`, `mensaje`, `fecha_resolucion`, `usuario_asignado_id`).

### 2. Caras Anatómicas en el Odontograma FDI
* **En el Sistema:**
  * El Odontograma permite pintar patologías en caras específicas de cada diente: **Vestibular (V)**, **Palatino/Lingual (P/L)**, **Mesial (M)**, **Distal (D)** y **Oclusal/Incisal (O)**, más condiciones de pieza completa (*ausente, corona, implante, endodoncia*).
* **En la BD:**
  * La tabla `Odontograma_detalles` solo relaciona `odontograma_id`, `pieza_dental_id` y `estado_dental_id`.
  * ❌ **Falta columna:** `cara_dental` (`ENUM('V', 'P', 'L', 'M', 'D', 'O', 'COMPLETA')`). Sin esta columna, no se puede persistir qué cara específica tiene resina o caries en una restauración compuesta.

### 3. Duración en Sillón en el Tarifario de Tratamientos
* **En el Sistema:**
  * `TratamientosModule` y `AgendaModule` manejan el campo `d` (`duracion_minutos`, ej. 15, 30, 45, 60, 90 min) para calcular la ocupación visual de los bloques horarios de los consultorios.
* **En la BD:**
  * La tabla `Tratamientos` tiene `costo`, pero ❌ **no tiene** `duracion_estimada_minutos`.

### 4. Importador Masivo de Excel a Base de Datos
* **En el Sistema:**
  * Módulo dedicado `ExcelImportModule` que permite cargar archivos `.xlsx` de Pacientes, Citas, Insumos, Tratamientos y Doctores, con mapeador de columnas, previsualización de errores y dry-run.
* **En la BD:**
  * ❌ **No existen tablas de auditoría de importación:** Falta tabla `Importaciones_lote` (`archivo_nombre`, `modulo_destino`, `filas_importadas`, `filas_erroneas`, `user_id`, `fecha`).

### 5. Estado de Atención en Vivo y Rating del Especialista
* **En el Sistema:**
  * `EquipoModule` maneja estados operativos en vivo: `Disponible`, `En Consulta`, `En Cirugía`, `En Pausa` (con animación de pulsación visual) y métricas de reputación (`rating: 4.9`, `reviews: 142`, `años_experiencia`).
* **En la BD:**
  * La tabla `odontologos` no cuenta con campos para `rating`, `total_reviews`, ni `estado_atencion_actual`.

### 6. Plantillas y Automatización de Mensajes de WhatsApp
* **En el Sistema:**
  * `ConfiguracionModule` tiene configuración de recordatorios de citas automatizados por WhatsApp y plantillas de texto dinámicas con tags (ej. `{paciente}`, `{fecha}`, `{hora}`).
* **En la BD:**
  * Solo existe la tabla genérica `Notificaciones` (alertas internas), pero no existe tabla para guardar `Plantillas_whatsapp` o integraciones con API de WhatsApp Cloud / Twilio.

### 7. Paciente Favorito / VIP
* **En el Sistema:**
  * `Paciente` tiene un flag `fav: boolean` que permite filtrar en un clic a los pacientes VIP o prioritarios en `PacientesModule`.
* **En la BD:**
  * La tabla `Pacientes` no tiene la columna `es_favorito` o `prioritario`.

### 8. Desglose Físico de Arqueo de Caja
* **En el Sistema:**
  * `CajaModule` gestiona el cierre con discriminación por medio (Efectivo físico, POS Visa/Mastercard, Yape/Plin, Transferencias BCP/BBVA).
* **En la BD:**
  * La tabla `caja` solo almacena `saldo_inicial` y `saldo_final` escalares, sin tabla detalle de corte por denominación o por pasarela de pago.

### 9. Historial de Aceptación de Términos Legales
* **En el Sistema:**
  * Modal `TermsModal` que bloquea la sesión hasta que el usuario acepte la versión vigente de Términos y Condiciones y Privacidad.
* **En la BD:**
  * Existe `Terminos_condiciones` (el texto de la ley), pero falta la tabla intermedia de auditoría de aceptación (`Terminos_usuarios`: `user_id`, `termino_id`, `ip_address`, `fecha_aceptacion`).

---

## 🛠️ Plan de Acción Recomendado (Migraciones SQL Sugeridas)

Para sincronizar al 100% la base de datos con las capacidades actuales del frontend, se recomiendan los siguientes scripts de migración:

```sql
-- 1. Soporte a Caras Anatómicas en el Odontograma
ALTER TABLE `Odontograma_detalles`
ADD COLUMN `cara_dental` ENUM('V', 'P', 'L', 'M', 'D', 'O', 'COMPLETA') NOT NULL DEFAULT 'COMPLETA' AFTER `pieza_dental_id`;

-- 2. Duración estimada en catálogo de tratamientos (Crucial para Agenda)
ALTER TABLE `Tratamientos`
ADD COLUMN `duracion_minutos` INT UNSIGNED NOT NULL DEFAULT 30 AFTER `costo`;

-- 3. Métricas y Estado en Vivo de Odontólogos
ALTER TABLE `odontologos`
ADD COLUMN `estado_actual` ENUM('Disponible', 'En Consulta', 'En Cirugía', 'En Pausa') NOT NULL DEFAULT 'Disponible',
ADD COLUMN `rating` DECIMAL(2,1) DEFAULT 5.0,
ADD COLUMN `total_reviews` INT UNSIGNED DEFAULT 0;

-- 4. Marcador de Paciente VIP / Favorito
ALTER TABLE `Pacientes`
ADD COLUMN `es_favorito` TINYINT(1) NOT NULL DEFAULT 0 AFTER `estado`;

-- 5. Nueva Tabla de Tickets de Soporte Clínico
CREATE TABLE `Tickets_soporte` (
  `id` INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  `tenant_id` INT UNSIGNED NOT NULL,
  `paciente_id` INT UNSIGNED NULL,
  `user_id` INT UNSIGNED NULL,
  `origen` ENUM('paciente', 'clinica') NOT NULL DEFAULT 'clinica',
  `categoria` VARCHAR(50) NOT NULL,
  `asunto` VARCHAR(150) NOT NULL,
  `descripcion` TEXT NOT NULL,
  `prioridad` ENUM('baja', 'media', 'alta', 'urgente') DEFAULT 'media',
  `estado` ENUM('Abierto', 'En Revisión', 'Resuelto', 'Cancelado') DEFAULT 'Abierto',
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  `resolved_at` TIMESTAMP NULL,
  CONSTRAINT `fk_tickets_tenant` FOREIGN KEY (`tenant_id`) REFERENCES `tenants` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 6. Auditoría de Aceptación de Términos
CREATE TABLE `Terminos_aceptados` (
  `id` INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  `tenant_id` INT UNSIGNED NOT NULL,
  `user_id` INT UNSIGNED NOT NULL,
  `terminos_id` INT UNSIGNED NOT NULL,
  `ip_address` VARCHAR(45) NULL,
  `fecha_aceptacion` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT `fk_term_tenant` FOREIGN KEY (`tenant_id`) REFERENCES `tenants` (`id`) ON DELETE CASCADE,
  CONSTRAINT `fk_term_user` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE,
  CONSTRAINT `fk_term_doc` FOREIGN KEY (`terminos_id`) REFERENCES `Terminos_condiciones` (`id`) ON DELETE RESTRICT
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
```

