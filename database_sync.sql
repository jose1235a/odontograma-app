-- ==============================================================================
-- DENTAL-FC / NEXORA DENTAL - ESQUEMA DE BASE DE DATOS SINCRONIZADO 100%
-- Motor de Base de Datos: MySQL 8.x / MariaDB (Entorno XAMPP)
-- Arquitectura: Multi-tenant (Esquema Compartido con Aislamiento por tenant_id)
-- Documento de Referencia: COMPARATIVA_BD_VS_SISTEMA.md
-- Versión: 2.0 (Completamente Sincronizado con UI y Lógica ERP)
-- ==============================================================================

CREATE DATABASE IF NOT EXISTS `dental_fc` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE `dental_fc`;

-- Desactivar temporalmente la comprobación de claves foráneas para permitir una importación limpia
SET FOREIGN_KEY_CHECKS = 0;

-- ==============================================================================
-- LIMPIEZA DE TABLAS EXISTENTES (Orden inverso para evitar conflictos)
-- ==============================================================================
DROP TABLE IF EXISTS `Terminos_aceptados`;
DROP TABLE IF EXISTS `Caja_arqueo_detalle`;
DROP TABLE IF EXISTS `Plantillas_whatsapp`;
DROP TABLE IF EXISTS `Importaciones_lote`;
DROP TABLE IF EXISTS `Tickets_soporte`;
DROP TABLE IF EXISTS `Comprobante`;
DROP TABLE IF EXISTS `Pagos`;
DROP TABLE IF EXISTS `Metodos_pago`;
DROP TABLE IF EXISTS `Movimiento_de_caja`;
DROP TABLE IF EXISTS `caja`;
DROP TABLE IF EXISTS `Movimiento_inventario`;
DROP TABLE IF EXISTS `Inventario`;
DROP TABLE IF EXISTS `Productos`;
DROP TABLE IF EXISTS `Odontograma_detalles`;
DROP TABLE IF EXISTS `Odontogramas`;
DROP TABLE IF EXISTS `Sesiones`;
DROP TABLE IF EXISTS `Tratamientos_detalle`;
DROP TABLE IF EXISTS `Estado_dental`;
DROP TABLE IF EXISTS `Colores`;
DROP TABLE IF EXISTS `Piezas_dental`;
DROP TABLE IF EXISTS `Tratamientos`;
DROP TABLE IF EXISTS `Tipo_tratamiento`;
DROP TABLE IF EXISTS `Diagnosticos`;
DROP TABLE IF EXISTS `Consultas`;
DROP TABLE IF EXISTS `Citas`;
DROP TABLE IF EXISTS `Historial_clinico`;
DROP TABLE IF EXISTS `Paciente_etiquetas`;
DROP TABLE IF EXISTS `Etiquetas`;
DROP TABLE IF EXISTS `Antecedentes_medicos`;
DROP TABLE IF EXISTS `Consentimientos`;
DROP TABLE IF EXISTS `Pacientes`;
DROP TABLE IF EXISTS `agendas_personales`;
DROP TABLE IF EXISTS `Bloqueos`;
DROP TABLE IF EXISTS `Horarios`;
DROP TABLE IF EXISTS `Odon_especialidades`;
DROP TABLE IF EXISTS `Especialidades`;
DROP TABLE IF EXISTS `odontologos`;
DROP TABLE IF EXISTS `Empleados`;
DROP TABLE IF EXISTS `Consultorios`;
DROP TABLE IF EXISTS `Sucursales`;
DROP TABLE IF EXISTS `Tareas`;
DROP TABLE IF EXISTS `Logs`;
DROP TABLE IF EXISTS `Auditorias`;
DROP TABLE IF EXISTS `Archivos`;
DROP TABLE IF EXISTS `Notificaciones`;
DROP TABLE IF EXISTS `user_roles`;
DROP TABLE IF EXISTS `users`;
DROP TABLE IF EXISTS `Rol_permisos`;
DROP TABLE IF EXISTS `Permisos`;
DROP TABLE IF EXISTS `roles`;
DROP TABLE IF EXISTS `Configuraciones`;
DROP TABLE IF EXISTS `Terminos_condiciones`;
DROP TABLE IF EXISTS `Recomendacion_mejora`;
DROP TABLE IF EXISTS `system_user`;
DROP TABLE IF EXISTS `Rol_system`;
DROP TABLE IF EXISTS `Suscripciones`;
DROP TABLE IF EXISTS `Planes`;
DROP TABLE IF EXISTS `tenants`;

-- ==============================================================================
-- 1. TABLAS MAESTRAS DEL SISTEMA (Multi-tenant B2B)
-- ==============================================================================

-- Inquilinos (Clínicas dentales clientes de nuestro software SaaS)
CREATE TABLE `tenants` (
  `id` INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  `nombre` VARCHAR(150) NOT NULL,
  `ruc` VARCHAR(11) NULL UNIQUE,
  `correo` VARCHAR(100) NOT NULL UNIQUE,
  `telefono` VARCHAR(20) NULL,
  `direccion` TEXT NULL,
  `representante_nombre` VARCHAR(150) NULL,
  `representante_doc` VARCHAR(15) NULL,
  `tipo` ENUM('master', 'subordinado', 'franquicia', 'piloto') NOT NULL DEFAULT 'subordinado',
  `estado` ENUM('activo', 'inactivo', 'suspendido') NOT NULL DEFAULT 'activo',
  `limite_sucursales` INT DEFAULT 1,
  `limite_usuarios` INT DEFAULT 10,
  `limite_pacientes` INT DEFAULT 5000,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Planes de suscripción SaaS que comercializamos a las clínicas (Global)
CREATE TABLE `Planes` (
  `id` INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  `nombre` VARCHAR(100) NOT NULL,
  `descripcion` TEXT NULL,
  `precio` DECIMAL(10,2) NOT NULL,
  `es_oferta` TINYINT(1) DEFAULT 0,
  `precio_oferta` DECIMAL(10,2) NULL,
  `limite_usuarios` INT DEFAULT 5,
  `limite_pacientes` INT DEFAULT 1000,
  `duracion_meses` INT DEFAULT 12,
  `estado` TINYINT(1) DEFAULT 1,
  `destacado` TINYINT(1) DEFAULT 0,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Suscripciones activas de inquilinos a un plan determinado
CREATE TABLE `Suscripciones` (
  `id` INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  `tenant_id` INT UNSIGNED NOT NULL,
  `plan_id` INT UNSIGNED NOT NULL,
  `fecha_inicio` DATE NOT NULL,
  `fecha_fin` DATE NOT NULL,
  `estado` ENUM('activa', 'vencida', 'cancelada') NOT NULL DEFAULT 'activa',
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT `fk_suscripciones_tenant` FOREIGN KEY (`tenant_id`) REFERENCES `tenants` (`id`) ON DELETE CASCADE,
  CONSTRAINT `fk_suscripciones_plan` FOREIGN KEY (`plan_id`) REFERENCES `Planes` (`id`) ON DELETE RESTRICT,
  INDEX `idx_suscripciones_tenant` (`tenant_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Roles del equipo de administración de la plataforma SaaS (Global)
CREATE TABLE `Rol_system` (
  `id` INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  `nombre` VARCHAR(50) NOT NULL UNIQUE,
  `descripcion` TEXT NULL,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Usuarios administradores globales de la plataforma SaaS (Nosotros)
CREATE TABLE `system_user` (
  `id` INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  `rol_system_id` INT UNSIGNED NOT NULL,
  `nombre` VARCHAR(100) NOT NULL,
  `correo` VARCHAR(100) NOT NULL UNIQUE,
  `password` VARCHAR(255) NOT NULL,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT `fk_system_user_rol` FOREIGN KEY (`rol_system_id`) REFERENCES `Rol_system` (`id`) ON DELETE RESTRICT
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Sugerencias y recomendaciones enviadas por las clínicas
CREATE TABLE `Recomendacion_mejora` (
  `id` INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  `tenant_id` INT UNSIGNED NOT NULL,
  `comentario` TEXT NOT NULL,
  `fecha` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT `fk_recomendacion_tenant` FOREIGN KEY (`tenant_id`) REFERENCES `tenants` (`id`) ON DELETE CASCADE,
  INDEX `idx_recomendaciones_tenant` (`tenant_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Términos y condiciones del servicio legal (Global)
CREATE TABLE `Terminos_condiciones` (
  `id` INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  `version` VARCHAR(10) NOT NULL,
  `contenido` TEXT NOT NULL,
  `activo` TINYINT(1) DEFAULT 1,
  `fecha_publicacion` TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- NUEVA: Auditoría legal de aceptación de Términos por usuario del sistema
CREATE TABLE `Terminos_aceptados` (
  `id` INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  `tenant_id` INT UNSIGNED NOT NULL,
  `user_id` INT UNSIGNED NOT NULL,
  `terminos_id` INT UNSIGNED NOT NULL,
  `ip_address` VARCHAR(45) NULL,
  `user_agent` TEXT NULL,
  `fecha_aceptacion` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT `fk_term_tenant` FOREIGN KEY (`tenant_id`) REFERENCES `tenants` (`id`) ON DELETE CASCADE,
  CONSTRAINT `fk_term_user` FOREIGN KEY (`tenant_id`, `user_id`) REFERENCES `users` (`tenant_id`, `id`) ON DELETE CASCADE,
  CONSTRAINT `fk_term_doc` FOREIGN KEY (`terminos_id`) REFERENCES `Terminos_condiciones` (`id`) ON DELETE RESTRICT,
  INDEX `idx_term_tenant_user` (`tenant_id`, `user_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Configuraciones operativas específicas del inquilino (Moneda, formato fecha, WhatsApp, etc.)
CREATE TABLE `Configuraciones` (
  `id` INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  `tenant_id` INT UNSIGNED NOT NULL,
  `clave` VARCHAR(50) NOT NULL,
  `valor` TEXT NULL,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT `fk_configuracion_tenant` FOREIGN KEY (`tenant_id`) REFERENCES `tenants` (`id`) ON DELETE CASCADE,
  UNIQUE KEY `idx_tenant_clave` (`tenant_id`, `clave`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;


-- ==============================================================================
-- 2. TABLAS DE SEGURIDAD (Roles y Permisos de Usuarios de la Clínica)
-- ==============================================================================

-- Roles asignables en cada clínica (ej. Director Médico, Doctor, Secretaria, Cajero)
CREATE TABLE `roles` (
  `id` INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  `tenant_id` INT UNSIGNED NOT NULL,
  `nombre` VARCHAR(50) NOT NULL,
  `descripcion` TEXT NULL,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT `fk_roles_tenant` FOREIGN KEY (`tenant_id`) REFERENCES `tenants` (`id`) ON DELETE CASCADE,
  UNIQUE KEY `idx_roles_tenant_id` (`tenant_id`, `id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Catálogo de permisos individuales del sistema (Global)
CREATE TABLE `Permisos` (
  `id` INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  `nombre` VARCHAR(100) NOT NULL UNIQUE,
  `descripcion` TEXT NULL,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Tabla intermedia: Permisos asociados a un rol
CREATE TABLE `Rol_permisos` (
  `id` INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  `rol_id` INT UNSIGNED NOT NULL,
  `permiso_id` INT UNSIGNED NOT NULL,
  CONSTRAINT `fk_rol_permisos_rol` FOREIGN KEY (`rol_id`) REFERENCES `roles` (`id`) ON DELETE CASCADE,
  CONSTRAINT `fk_rol_permisos_permiso` FOREIGN KEY (`permiso_id`) REFERENCES `Permisos` (`id`) ON DELETE CASCADE,
  UNIQUE KEY `idx_rol_permiso` (`rol_id`, `permiso_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Usuarios de la clínica dental (empleados con acceso al sistema)
CREATE TABLE `users` (
  `id` INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  `tenant_id` INT UNSIGNED NOT NULL,
  `nombre` VARCHAR(100) NOT NULL,
  `correo` VARCHAR(100) NOT NULL,
  `password` VARCHAR(255) NOT NULL,
  `estado` ENUM('activo', 'inactivo', 'bloqueado') NOT NULL DEFAULT 'activo',
  `avatar_color` VARCHAR(30) DEFAULT 'avatar-blue',
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT `fk_users_tenant` FOREIGN KEY (`tenant_id`) REFERENCES `tenants` (`id`) ON DELETE CASCADE,
  UNIQUE KEY `idx_tenant_correo` (`tenant_id`, `correo`),
  UNIQUE KEY `idx_users_tenant_id` (`tenant_id`, `id`),
  INDEX `idx_users_tenant_estado` (`tenant_id`, `estado`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Tabla intermedia: Roles asignados a los usuarios de la clínica
CREATE TABLE `user_roles` (
  `id` INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  `tenant_id` INT UNSIGNED NOT NULL,
  `user_id` INT UNSIGNED NOT NULL,
  `rol_id` INT UNSIGNED NOT NULL,
  CONSTRAINT `fk_user_roles_tenant` FOREIGN KEY (`tenant_id`) REFERENCES `tenants` (`id`) ON DELETE CASCADE,
  CONSTRAINT `fk_user_roles_user` FOREIGN KEY (`tenant_id`, `user_id`) REFERENCES `users` (`tenant_id`, `id`) ON DELETE CASCADE,
  CONSTRAINT `fk_user_roles_rol` FOREIGN KEY (`tenant_id`, `rol_id`) REFERENCES `roles` (`tenant_id`, `id`) ON DELETE CASCADE,
  UNIQUE KEY `idx_user_rol` (`user_id`, `rol_id`),
  INDEX `idx_user_roles_tenant` (`tenant_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Notificaciones internas del personal (Protegido por clave compuesta de tenant)
CREATE TABLE `Notificaciones` (
  `id` INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  `tenant_id` INT UNSIGNED NOT NULL,
  `user_id` INT UNSIGNED NOT NULL,
  `titulo` VARCHAR(150) NOT NULL,
  `mensaje` TEXT NOT NULL,
  `tipo` ENUM('info', 'alerta', 'exito', 'urgencia') DEFAULT 'info',
  `leida` TINYINT(1) DEFAULT 0,
  `fecha` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT `fk_notificaciones_tenant` FOREIGN KEY (`tenant_id`) REFERENCES `tenants` (`id`) ON DELETE CASCADE,
  CONSTRAINT `fk_notificaciones_user` FOREIGN KEY (`tenant_id`, `user_id`) REFERENCES `users` (`tenant_id`, `id`) ON DELETE CASCADE,
  INDEX `idx_notificaciones_tenant_user_leida` (`tenant_id`, `user_id`, `leida`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Archivos multimedia y radiografías subidos (Protegido por clave compuesta de tenant)
CREATE TABLE `Archivos` (
  `id` INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  `tenant_id` INT UNSIGNED NOT NULL,
  `user_id` INT UNSIGNED NOT NULL,
  `paciente_id` INT UNSIGNED NULL COMMENT 'Asociado al paciente si es radiografía o foto clínica',
  `nombre_archivo` VARCHAR(255) NOT NULL,
  `ruta` VARCHAR(255) NOT NULL,
  `tipo` VARCHAR(50) NOT NULL,
  `tamano` INT UNSIGNED NOT NULL,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT `fk_archivos_tenant` FOREIGN KEY (`tenant_id`) REFERENCES `tenants` (`id`) ON DELETE CASCADE,
  CONSTRAINT `fk_archivos_user` FOREIGN KEY (`tenant_id`, `user_id`) REFERENCES `users` (`tenant_id`, `id`) ON DELETE CASCADE,
  INDEX `idx_archivos_tenant_paciente` (`tenant_id`, `paciente_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Auditorías de negocio inmutables (Protegido por clave compuesta de tenant)
CREATE TABLE `Auditorias` (
  `id` INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  `tenant_id` INT UNSIGNED NOT NULL,
  `usuario_id` INT UNSIGNED NULL,
  `tabla` VARCHAR(50) NOT NULL,
  `accion` VARCHAR(20) NOT NULL,
  `descripcion` VARCHAR(255) NULL,
  `valor_anterior` JSON NULL,
  `valor_nuevo` JSON NULL,
  `fecha` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT `fk_auditorias_tenant` FOREIGN KEY (`tenant_id`) REFERENCES `tenants` (`id`) ON DELETE CASCADE,
  CONSTRAINT `fk_auditorias_usuario` FOREIGN KEY (`usuario_id`) REFERENCES `users` (`id`) ON DELETE SET NULL,
  INDEX `idx_auditorias_tenant_tabla_fecha` (`tenant_id`, `tabla`, `fecha`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Logs técnicos de sistema y errores
CREATE TABLE `Logs` (
  `id` INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  `tenant_id` INT UNSIGNED NOT NULL,
  `nivel` VARCHAR(15) NOT NULL COMMENT 'INFO, WARN, ERROR, DEBUG',
  `mensaje` TEXT NOT NULL,
  `fecha` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT `fk_logs_tenant` FOREIGN KEY (`tenant_id`) REFERENCES `tenants` (`id`) ON DELETE CASCADE,
  INDEX `idx_logs_tenant_nivel_fecha` (`tenant_id`, `nivel`, `fecha`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Tareas de gestión interna del personal de la clínica
CREATE TABLE `Tareas` (
  `id` INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  `tenant_id` INT UNSIGNED NOT NULL,
  `titulo` VARCHAR(150) NOT NULL,
  `descripcion` TEXT NULL,
  `fecha_limite` DATETIME NULL,
  `estado` ENUM('pendiente', 'en_progreso', 'completada', 'vencida') DEFAULT 'pendiente',
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT `fk_tareas_tenant` FOREIGN KEY (`tenant_id`) REFERENCES `tenants` (`id`) ON DELETE CASCADE,
  INDEX `idx_tareas_tenant_estado_limite` (`tenant_id`, `estado`, `fecha_limite`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;


-- ==============================================================================
-- 3. ESTRUCTURA ORGANIZACIONAL (Sucursales, Boxes, Odontólogos y Agendas)
-- ==============================================================================

-- Sucursales físicas de la clínica dental
CREATE TABLE `Sucursales` (
  `id` INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  `tenant_id` INT UNSIGNED NOT NULL,
  `nombre` VARCHAR(100) NOT NULL,
  `direccion` TEXT NOT NULL,
  `telefono` VARCHAR(20) NULL,
  `correo` VARCHAR(100) NULL,
  `estado` ENUM('activo', 'inactivo') NOT NULL DEFAULT 'activo',
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT `fk_sucursales_tenant` FOREIGN KEY (`tenant_id`) REFERENCES `tenants` (`id`) ON DELETE CASCADE,
  UNIQUE KEY `idx_sucursales_tenant_id` (`tenant_id`, `id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Consultorios y sillones dentales físicos (Boxes de atención)
CREATE TABLE `Consultorios` (
  `id` INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  `tenant_id` INT UNSIGNED NOT NULL,
  `sucursal_id` INT UNSIGNED NOT NULL,
  `nombre` VARCHAR(50) NOT NULL COMMENT 'Ej: Box 01 (Principal), Box 04 (Ortodoncia)',
  `descripcion` TEXT NULL,
  `color_identificador` VARCHAR(7) DEFAULT '#3B82F6',
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT `fk_consultorios_tenant` FOREIGN KEY (`tenant_id`) REFERENCES `tenants` (`id`) ON DELETE CASCADE,
  CONSTRAINT `fk_consultorios_sucursal` FOREIGN KEY (`tenant_id`, `sucursal_id`) REFERENCES `Sucursales` (`tenant_id`, `id`) ON DELETE CASCADE,
  UNIQUE KEY `idx_consultorios_tenant_id` (`tenant_id`, `id`),
  INDEX `idx_consultorios_tenant_sucursal` (`tenant_id`, `sucursal_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Empleados registrados en la clínica (Médicos, recepcionistas, asistentes, enfermeros)
CREATE TABLE `Empleados` (
  `id` INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  `tenant_id` INT UNSIGNED NOT NULL,
  `sucursal_id` INT UNSIGNED NOT NULL,
  `user_id` INT UNSIGNED NULL,
  `nombre` VARCHAR(100) NOT NULL,
  `documento_identidad` VARCHAR(15) NOT NULL,
  `tipo_documento` ENUM('DNI', 'CEX', 'PAS') NOT NULL DEFAULT 'DNI',
  `cargo` VARCHAR(50) NOT NULL,
  `telefono` VARCHAR(20) NULL,
  `correo` VARCHAR(100) NULL,
  `fecha_nacimiento` DATE NULL,
  `sexo` ENUM('M', 'F', 'Otro') NULL,
  `direccion` VARCHAR(255) NULL,
  `fecha_ingreso` DATE NULL,
  `estado` ENUM('activo', 'inactivo') NOT NULL DEFAULT 'activo',
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT `fk_empleados_tenant` FOREIGN KEY (`tenant_id`) REFERENCES `tenants` (`id`) ON DELETE CASCADE,
  CONSTRAINT `fk_empleados_sucursal` FOREIGN KEY (`tenant_id`, `sucursal_id`) REFERENCES `Sucursales` (`tenant_id`, `id`) ON DELETE RESTRICT,
  CONSTRAINT `fk_empleados_user` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE SET NULL,
  UNIQUE KEY `idx_empleados_tenant_id` (`tenant_id`, `id`),
  INDEX `idx_empleados_tenant_estado` (`tenant_id`, `estado`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Odontólogos especialistas (SINCRONIZADO CON EQUIPOMODULE: Estado en vivo, rating, reviews, turno)
CREATE TABLE `odontologos` (
  `id` INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  `tenant_id` INT UNSIGNED NOT NULL,
  `empleado_id` INT UNSIGNED NOT NULL,
  `cop` VARCHAR(15) NOT NULL UNIQUE COMMENT 'Colegio Odontológico del Perú',
  `porcentaje_comision` DECIMAL(5,2) NOT NULL DEFAULT 0.00,
  `estado_actual` ENUM('Disponible', 'En Consulta', 'En Cirugía', 'En Pausa') NOT NULL DEFAULT 'Disponible',
  `turno` VARCHAR(50) DEFAULT '08:00 - 14:00',
  `consultorio_habitual_id` INT UNSIGNED NULL,
  `rating` DECIMAL(2,1) NOT NULL DEFAULT 5.0,
  `total_reviews` INT UNSIGNED NOT NULL DEFAULT 0,
  `anios_experiencia` INT UNSIGNED NOT NULL DEFAULT 1,
  `avatar_color` VARCHAR(50) DEFAULT 'grad-blue',
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT `fk_odontologos_tenant` FOREIGN KEY (`tenant_id`) REFERENCES `tenants` (`id`) ON DELETE CASCADE,
  CONSTRAINT `fk_odontologos_empleado` FOREIGN KEY (`tenant_id`, `empleado_id`) REFERENCES `Empleados` (`tenant_id`, `id`) ON DELETE CASCADE,
  CONSTRAINT `fk_odontologos_box` FOREIGN KEY (`tenant_id`, `consultorio_habitual_id`) REFERENCES `Consultorios` (`tenant_id`, `id`) ON DELETE SET NULL,
  UNIQUE KEY `idx_odontologos_tenant_id` (`tenant_id`, `id`),
  INDEX `idx_odontologos_tenant_estado` (`tenant_id`, `estado_actual`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Especialidades clínicas odontológicas (Global)
CREATE TABLE `Especialidades` (
  `id` INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  `nombre` VARCHAR(100) NOT NULL UNIQUE,
  `descripcion` TEXT NULL,
  `color_badge` VARCHAR(7) DEFAULT '#8B5CF6',
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Especialidades asignadas a cada odontólogo
CREATE TABLE `Odon_especialidades` (
  `id` INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  `tenant_id` INT UNSIGNED NOT NULL,
  `odontologo_id` INT UNSIGNED NOT NULL,
  `especialidad_id` INT UNSIGNED NOT NULL,
  CONSTRAINT `fk_odonesp_tenant` FOREIGN KEY (`tenant_id`) REFERENCES `tenants` (`id`) ON DELETE CASCADE,
  CONSTRAINT `fk_odonesp_odontologo` FOREIGN KEY (`tenant_id`, `odontologo_id`) REFERENCES `odontologos` (`tenant_id`, `id`) ON DELETE CASCADE,
  CONSTRAINT `fk_odonesp_especialidad` FOREIGN KEY (`especialidad_id`) REFERENCES `Especialidades` (`id`) ON DELETE CASCADE,
  UNIQUE KEY `idx_odontologo_especialidad` (`odontologo_id`, `especialidad_id`),
  INDEX `idx_odonesp_tenant` (`tenant_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Horarios de atención ordinaria de los odontólogos
CREATE TABLE `Horarios` (
  `id` INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  `tenant_id` INT UNSIGNED NOT NULL,
  `odontologo_id` INT UNSIGNED NOT NULL,
  `dia_semana` TINYINT NOT NULL COMMENT '1 = Lunes, 7 = Domingo',
  `hora_entrada` TIME NOT NULL,
  `hora_salida` TIME NOT NULL,
  CONSTRAINT `fk_horarios_tenant` FOREIGN KEY (`tenant_id`) REFERENCES `tenants` (`id`) ON DELETE CASCADE,
  CONSTRAINT `fk_horarios_odontologo` FOREIGN KEY (`tenant_id`, `odontologo_id`) REFERENCES `odontologos` (`tenant_id`, `id`) ON DELETE CASCADE,
  INDEX `idx_horarios_tenant_dia` (`tenant_id`, `dia_semana`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Fechas y horas bloqueadas para un odontólogo (Vacaciones, cirugías privadas, permisos)
CREATE TABLE `Bloqueos` (
  `id` INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  `tenant_id` INT UNSIGNED NOT NULL,
  `odontologo_id` INT UNSIGNED NOT NULL,
  `fecha` DATE NOT NULL,
  `hora_inicio` TIME NOT NULL,
  `hora_fin` TIME NOT NULL,
  `motivo` VARCHAR(255) NULL,
  CONSTRAINT `fk_bloqueos_tenant` FOREIGN KEY (`tenant_id`) REFERENCES `tenants` (`id`) ON DELETE CASCADE,
  CONSTRAINT `fk_bloqueos_odontologo` FOREIGN KEY (`tenant_id`, `odontologo_id`) REFERENCES `odontologos` (`tenant_id`, `id`) ON DELETE CASCADE,
  INDEX `idx_bloqueos_tenant_fecha` (`tenant_id`, `fecha`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Agendas personales de usuarios (Reuniones administrativas, capacitaciones)
CREATE TABLE `agendas_personales` (
  `id` INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  `tenant_id` INT UNSIGNED NOT NULL,
  `user_id` INT UNSIGNED NOT NULL,
  `titulo` VARCHAR(150) NOT NULL,
  `descripcion` TEXT NULL,
  `fecha_inicio` DATETIME NOT NULL,
  `fecha_fin` DATETIME NOT NULL,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT `fk_agendas_tenant` FOREIGN KEY (`tenant_id`) REFERENCES `tenants` (`id`) ON DELETE CASCADE,
  CONSTRAINT `fk_agendas_user` FOREIGN KEY (`tenant_id`, `user_id`) REFERENCES `users` (`tenant_id`, `id`) ON DELETE CASCADE,
  INDEX `idx_agendas_tenant_fechas` (`tenant_id`, `fecha_inicio`, `fecha_fin`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;


-- ==============================================================================
-- 4. PACIENTES E HISTORIAL CLÍNICO (Sincronizado con PacientesModule y Ficha)
-- ==============================================================================

-- Ficha de datos principales del paciente (SINCRONIZADO: campo es_favorito para filtrado VIP)
CREATE TABLE `Pacientes` (
  `id` INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  `tenant_id` INT UNSIGNED NOT NULL,
  `nombre` VARCHAR(100) NOT NULL,
  `apellido` VARCHAR(100) NOT NULL,
  `tipo_documento` ENUM('DNI', 'CEX', 'PAS') NOT NULL DEFAULT 'DNI',
  `documento_identidad` VARCHAR(15) NOT NULL,
  `fecha_nacimiento` DATE NOT NULL,
  `sexo` ENUM('M', 'F', 'Otro') NOT NULL,
  `telefono` VARCHAR(20) NULL,
  `correo` VARCHAR(100) NULL,
  `direccion` TEXT NULL,
  `contacto_emergencia_nombre` VARCHAR(100) NULL,
  `contacto_emergencia_telefono` VARCHAR(20) NULL,
  `contacto_emergencia_parentesco` VARCHAR(50) NULL,
  `alergias` TEXT NULL,
  `enfermedades` TEXT NULL,
  `medicamentos` TEXT NULL,
  `aseguradora` VARCHAR(100) NULL,
  `poliza_seguro` VARCHAR(50) NULL,
  `apoderado_nombre` VARCHAR(100) NULL,
  `apoderado_documento` VARCHAR(15) NULL,
  `apoderado_telefono` VARCHAR(20) NULL,
  `motivo_consulta` TEXT NULL,
  `estado` ENUM('activo', 'inactivo', 'moroso') NOT NULL DEFAULT 'activo',
  `es_favorito` TINYINT(1) NOT NULL DEFAULT 0 COMMENT 'Filtro VIP instantáneo en UI',
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT `fk_pacientes_tenant` FOREIGN KEY (`tenant_id`) REFERENCES `tenants` (`id`) ON DELETE CASCADE,
  UNIQUE KEY `idx_tenant_documento` (`tenant_id`, `documento_identidad`),
  UNIQUE KEY `idx_pacientes_tenant_id` (`tenant_id`, `id`),
  INDEX `idx_pacientes_tenant_estado` (`tenant_id`, `estado`),
  INDEX `idx_pacientes_tenant_fav` (`tenant_id`, `es_favorito`),
  INDEX `idx_pacientes_tenant_nombre` (`tenant_id`, `apellido`, `nombre`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Documentación de consentimientos informados con soporte para firma digital
CREATE TABLE `Consentimientos` (
  `id` INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  `tenant_id` INT UNSIGNED NOT NULL,
  `paciente_id` INT UNSIGNED NOT NULL,
  `titulo` VARCHAR(150) NOT NULL,
  `descripcion` TEXT NULL,
  `archivo_path` VARCHAR(255) NULL,
  `firmado` TINYINT(1) DEFAULT 0,
  `firma_digital_path` VARCHAR(255) NULL,
  `fecha_firma` DATETIME NULL,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT `fk_consentimientos_tenant` FOREIGN KEY (`tenant_id`) REFERENCES `tenants` (`id`) ON DELETE CASCADE,
  CONSTRAINT `fk_consentimientos_paciente` FOREIGN KEY (`tenant_id`, `paciente_id`) REFERENCES `Pacientes` (`tenant_id`, `id`) ON DELETE CASCADE,
  INDEX `idx_consentimientos_tenant_paciente` (`tenant_id`, `paciente_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Antecedentes médicos y estomatológicos del paciente
CREATE TABLE `Antecedentes_medicos` (
  `id` INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  `tenant_id` INT UNSIGNED NOT NULL,
  `paciente_id` INT UNSIGNED NOT NULL,
  `pregunta` VARCHAR(255) NOT NULL,
  `respuesta` TEXT NOT NULL,
  `fecha_registro` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT `fk_antecedentes_tenant` FOREIGN KEY (`tenant_id`) REFERENCES `tenants` (`id`) ON DELETE CASCADE,
  CONSTRAINT `fk_antecedentes_paciente` FOREIGN KEY (`tenant_id`, `paciente_id`) REFERENCES `Pacientes` (`tenant_id`, `id`) ON DELETE CASCADE,
  INDEX `idx_antecedentes_tenant_paciente` (`tenant_id`, `paciente_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Catálogo de etiquetas personalizables por la clínica (VIP, Ortodoncia, Sensibilidad, etc.)
CREATE TABLE `Etiquetas` (
  `id` INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  `tenant_id` INT UNSIGNED NOT NULL,
  `nombre` VARCHAR(50) NOT NULL,
  `color_hex` VARCHAR(7) DEFAULT '#6B7280',
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT `fk_etiquetas_tenant` FOREIGN KEY (`tenant_id`) REFERENCES `tenants` (`id`) ON DELETE CASCADE,
  UNIQUE KEY `idx_tenant_etiqueta` (`tenant_id`, `nombre`),
  UNIQUE KEY `idx_etiquetas_tenant_id` (`tenant_id`, `id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Tabla intermedia: Asignación de etiquetas a pacientes (N:M)
CREATE TABLE `Paciente_etiquetas` (
  `id` INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  `tenant_id` INT UNSIGNED NOT NULL,
  `paciente_id` INT UNSIGNED NOT NULL,
  `etiqueta_id` INT UNSIGNED NOT NULL,
  CONSTRAINT `fk_pacetiquetas_tenant` FOREIGN KEY (`tenant_id`) REFERENCES `tenants` (`id`) ON DELETE CASCADE,
  CONSTRAINT `fk_pacetiquetas_paciente` FOREIGN KEY (`tenant_id`, `paciente_id`) REFERENCES `Pacientes` (`tenant_id`, `id`) ON DELETE CASCADE,
  CONSTRAINT `fk_pacetiquetas_etiqueta` FOREIGN KEY (`tenant_id`, `etiqueta_id`) REFERENCES `Etiquetas` (`tenant_id`, `id`) ON DELETE CASCADE,
  UNIQUE KEY `idx_paciente_etiqueta` (`paciente_id`, `etiqueta_id`),
  INDEX `idx_pacetiquetas_tenant` (`tenant_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Historial clínico cronológico general
CREATE TABLE `Historial_clinico` (
  `id` INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  `tenant_id` INT UNSIGNED NOT NULL,
  `paciente_id` INT UNSIGNED NOT NULL,
  `empleado_id` INT UNSIGNED NOT NULL COMMENT 'Doctor que registra la anotación',
  `motivo_consulta` TEXT NULL,
  `observaciones` TEXT NULL,
  `fecha_registro` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT `fk_historial_tenant` FOREIGN KEY (`tenant_id`) REFERENCES `tenants` (`id`) ON DELETE CASCADE,
  CONSTRAINT `fk_historial_paciente` FOREIGN KEY (`tenant_id`, `paciente_id`) REFERENCES `Pacientes` (`tenant_id`, `id`) ON DELETE CASCADE,
  CONSTRAINT `fk_historial_empleado` FOREIGN KEY (`tenant_id`, `empleado_id`) REFERENCES `Empleados` (`tenant_id`, `id`) ON DELETE RESTRICT,
  INDEX `idx_historial_tenant_paciente` (`tenant_id`, `paciente_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;


-- ==============================================================================
-- 5. CITAS Y CONSULTAS CLÍNICAS (Sincronizado con AgendaModule)
-- ==============================================================================

-- Programación de citas odontológicas en los boxes
CREATE TABLE `Citas` (
  `id` INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  `tenant_id` INT UNSIGNED NOT NULL,
  `paciente_id` INT UNSIGNED NOT NULL,
  `odontologo_id` INT UNSIGNED NOT NULL,
  `consultorio_id` INT UNSIGNED NOT NULL,
  `fecha_hora_inicio` DATETIME NOT NULL,
  `fecha_hora_fin` DATETIME NOT NULL,
  `motivo` VARCHAR(255) NULL,
  `estado` ENUM('pendiente', 'confirmada', 'en_espera', 'atendido', 'cancelada', 'no_asistio') DEFAULT 'pendiente',
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT `fk_citas_tenant` FOREIGN KEY (`tenant_id`) REFERENCES `tenants` (`id`) ON DELETE CASCADE,
  CONSTRAINT `fk_citas_paciente` FOREIGN KEY (`tenant_id`, `paciente_id`) REFERENCES `Pacientes` (`tenant_id`, `id`) ON DELETE CASCADE,
  CONSTRAINT `fk_citas_odontologo` FOREIGN KEY (`tenant_id`, `odontologo_id`) REFERENCES `odontologos` (`tenant_id`, `id`) ON DELETE RESTRICT,
  CONSTRAINT `fk_citas_consultorio` FOREIGN KEY (`tenant_id`, `consultorio_id`) REFERENCES `Consultorios` (`tenant_id`, `id`) ON DELETE RESTRICT,
  UNIQUE KEY `idx_citas_tenant_id` (`tenant_id`, `id`),
  INDEX `idx_citas_tenant_fecha` (`tenant_id`, `fecha_hora_inicio`, `estado`),
  INDEX `idx_citas_tenant_odontologo` (`tenant_id`, `odontologo_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Consultas o actos médicos reales ejecutados en el sillón dental
CREATE TABLE `Consultas` (
  `id` INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  `tenant_id` INT UNSIGNED NOT NULL,
  `paciente_id` INT UNSIGNED NOT NULL,
  `odontologo_id` INT UNSIGNED NOT NULL,
  `cita_id` INT UNSIGNED NULL,
  `fecha` DATE NOT NULL,
  `observaciones` TEXT NULL,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT `fk_consultas_tenant` FOREIGN KEY (`tenant_id`) REFERENCES `tenants` (`id`) ON DELETE CASCADE,
  CONSTRAINT `fk_consultas_paciente` FOREIGN KEY (`tenant_id`, `paciente_id`) REFERENCES `Pacientes` (`tenant_id`, `id`) ON DELETE CASCADE,
  CONSTRAINT `fk_consultas_odontologo` FOREIGN KEY (`tenant_id`, `odontologo_id`) REFERENCES `odontologos` (`tenant_id`, `id`) ON DELETE RESTRICT,
  CONSTRAINT `fk_consultas_cita` FOREIGN KEY (`cita_id`) REFERENCES `Citas` (`id`) ON DELETE SET NULL,
  UNIQUE KEY `idx_consultas_tenant_id` (`tenant_id`, `id`),
  INDEX `idx_consultas_tenant_fecha` (`tenant_id`, `fecha`),
  INDEX `idx_consultas_tenant_paciente` (`tenant_id`, `paciente_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Diagnósticos asociados a una consulta médica (Código CIE-10)
CREATE TABLE `Diagnosticos` (
  `id` INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  `tenant_id` INT UNSIGNED NOT NULL,
  `consulta_id` INT UNSIGNED NOT NULL,
  `descripcion` TEXT NOT NULL,
  `codigo_cie10` VARCHAR(10) NULL COMMENT 'Clasificación Internacional de Enfermedades (ej. K02.1 Caries)',
  `fecha_diagnostico` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT `fk_diagnosticos_tenant` FOREIGN KEY (`tenant_id`) REFERENCES `tenants` (`id`) ON DELETE CASCADE,
  CONSTRAINT `fk_diagnosticos_consulta` FOREIGN KEY (`tenant_id`, `consulta_id`) REFERENCES `Consultas` (`tenant_id`, `id`) ON DELETE CASCADE,
  INDEX `idx_diagnosticos_tenant` (`tenant_id`),
  INDEX `idx_diagnosticos_cie10` (`tenant_id`, `codigo_cie10`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;


-- ==============================================================================
-- 6. TRATAMIENTOS Y ODONTOGRAMA (Sincronizado con TratamientosModule y Odontograma FDI)
-- ==============================================================================

-- Clasificación de tratamientos dentales (Preventiva, Restauradora, Cirugía, etc.)
CREATE TABLE `Tipo_tratamiento` (
  `id` INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  `tenant_id` INT UNSIGNED NOT NULL,
  `nombre` VARCHAR(100) NOT NULL,
  `descripcion` TEXT NULL,
  `color_hex` VARCHAR(7) DEFAULT '#3B82F6',
  `icono` VARCHAR(30) DEFAULT 'sparkles',
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT `fk_tiptrata_tenant` FOREIGN KEY (`tenant_id`) REFERENCES `tenants` (`id`) ON DELETE CASCADE,
  UNIQUE KEY `idx_tenant_tiptrata` (`tenant_id`, `nombre`),
  UNIQUE KEY `idx_tiptrata_tenant_id` (`tenant_id`, `id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Catálogo de tratamientos (SINCRONIZADO: campo duracion_minutos y color_hex para la agenda)
CREATE TABLE `Tratamientos` (
  `id` INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  `codigo_arancel` VARCHAR(20) NULL COMMENT 'Ej: T-001, T-005',
  `tenant_id` INT UNSIGNED NOT NULL,
  `tipo_tratamiento_id` INT UNSIGNED NOT NULL,
  `nombre` VARCHAR(150) NOT NULL,
  `descripcion` TEXT NULL,
  `costo` DECIMAL(10,2) NOT NULL COMMENT 'Costo base en Soles (S/.)',
  `duracion_minutos` INT UNSIGNED NOT NULL DEFAULT 30 COMMENT 'Duración estimada en sillón (15, 30, 45, 60, 90 min)',
  `color_hex` VARCHAR(7) DEFAULT '#3B82F6' COMMENT 'Color identificador propio del tratamiento',
  `estado` TINYINT(1) DEFAULT 1,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT `fk_tratamientos_tenant` FOREIGN KEY (`tenant_id`) REFERENCES `tenants` (`id`) ON DELETE CASCADE,
  CONSTRAINT `fk_tratamientos_tipo` FOREIGN KEY (`tenant_id`, `tipo_tratamiento_id`) REFERENCES `Tipo_tratamiento` (`tenant_id`, `id`) ON DELETE RESTRICT,
  UNIQUE KEY `idx_tratamientos_tenant_id` (`tenant_id`, `id`),
  INDEX `idx_tratamientos_tenant_tipo` (`tenant_id`, `tipo_tratamiento_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Catálogo de las 32 piezas dentales en notación FDI (Global)
CREATE TABLE `Piezas_dental` (
  `id` INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  `numero` INT NOT NULL UNIQUE COMMENT 'Numeración FDI 11 al 48 permanente y 51-85 temporal',
  `nombre` VARCHAR(50) NOT NULL,
  `tipo` ENUM('permanente', 'temporal') DEFAULT 'permanente'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Paleta de colores para gráficos del Odontograma (Global)
CREATE TABLE `Colores` (
  `id` INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  `nombre` VARCHAR(50) NOT NULL UNIQUE,
  `hex` VARCHAR(7) NOT NULL UNIQUE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Estados patológicos o de restauración dental (Caries, Fractura, Ausente, Corona, etc.)
CREATE TABLE `Estado_dental` (
  `id` INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  `nombre` VARCHAR(100) NOT NULL UNIQUE,
  `color_id` INT UNSIGNED NOT NULL,
  CONSTRAINT `fk_estdental_color` FOREIGN KEY (`color_id`) REFERENCES `Colores` (`id`) ON DELETE RESTRICT
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Detalle de tratamientos planificados o aplicados en un paciente
CREATE TABLE `Tratamientos_detalle` (
  `id` INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  `tenant_id` INT UNSIGNED NOT NULL,
  `consulta_id` INT UNSIGNED NOT NULL,
  `tratamiento_id` INT UNSIGNED NOT NULL,
  `pieza_dental_id` INT UNSIGNED NULL COMMENT 'Null si el tratamiento es general',
  `cantidad` INT DEFAULT 1,
  `costo_aplicado` DECIMAL(10,2) NOT NULL,
  `estado` ENUM('presupuestado', 'en_proceso', 'completado', 'cancelado') DEFAULT 'presupuestado',
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT `fk_trtdet_tenant` FOREIGN KEY (`tenant_id`) REFERENCES `tenants` (`id`) ON DELETE CASCADE,
  CONSTRAINT `fk_trtdet_consulta` FOREIGN KEY (`tenant_id`, `consulta_id`) REFERENCES `Consultas` (`tenant_id`, `id`) ON DELETE CASCADE,
  CONSTRAINT `fk_trtdet_tratamiento` FOREIGN KEY (`tenant_id`, `tratamiento_id`) REFERENCES `Tratamientos` (`tenant_id`, `id`) ON DELETE RESTRICT,
  CONSTRAINT `fk_trtdet_pieza` FOREIGN KEY (`pieza_dental_id`) REFERENCES `Piezas_dental` (`id`) ON DELETE RESTRICT,
  UNIQUE KEY `idx_trtdet_tenant_id` (`tenant_id`, `id`),
  INDEX `idx_trtdet_tenant_estado` (`tenant_id`, `estado`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Sesiones agendadas de ejecución para tratamientos complejos (Endodoncias multisesión, implantes)
CREATE TABLE `Sesiones` (
  `id` INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  `tenant_id` INT UNSIGNED NOT NULL,
  `tratamiento_detalle_id` INT UNSIGNED NOT NULL,
  `fecha` DATE NOT NULL,
  `observaciones` TEXT NULL,
  `estado` ENUM('pendiente', 'realizada', 'cancelada') DEFAULT 'pendiente',
  CONSTRAINT `fk_sesiones_tenant` FOREIGN KEY (`tenant_id`) REFERENCES `tenants` (`id`) ON DELETE CASCADE,
  CONSTRAINT `fk_sesiones_trtdet` FOREIGN KEY (`tenant_id`, `tratamiento_detalle_id`) REFERENCES `Tratamientos_detalle` (`tenant_id`, `id`) ON DELETE CASCADE,
  INDEX `idx_sesiones_tenant` (`tenant_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Ficha de Odontogramas del paciente (Inicial y de Evolución)
CREATE TABLE `Odontogramas` (
  `id` INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  `tenant_id` INT UNSIGNED NOT NULL,
  `paciente_id` INT UNSIGNED NOT NULL,
  `tipo` ENUM('inicial', 'evolucion') DEFAULT 'evolucion',
  `fecha` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `observacion` TEXT NULL,
  CONSTRAINT `fk_odontogramas_tenant` FOREIGN KEY (`tenant_id`) REFERENCES `tenants` (`id`) ON DELETE CASCADE,
  CONSTRAINT `fk_odontogramas_paciente` FOREIGN KEY (`tenant_id`, `paciente_id`) REFERENCES `Pacientes` (`tenant_id`, `id`) ON DELETE CASCADE,
  UNIQUE KEY `idx_odontogramas_tenant_id` (`tenant_id`, `id`),
  INDEX `idx_odontogramas_tenant_paciente` (`tenant_id`, `paciente_id`, `fecha`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Detalles anatómicos específicos (SINCRONIZADO: campo cara_dental para modelar V, P, L, M, D, O)
CREATE TABLE `Odontograma_detalles` (
  `id` INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  `tenant_id` INT UNSIGNED NOT NULL,
  `odontograma_id` INT UNSIGNED NOT NULL,
  `pieza_dental_id` INT UNSIGNED NOT NULL,
  `cara_dental` ENUM('V', 'P', 'L', 'M', 'D', 'O', 'COMPLETA') NOT NULL DEFAULT 'COMPLETA' COMMENT 'V: Vestibular, P: Palatino, L: Lingual, M: Mesial, D: Distal, O: Oclusal, COMPLETA: Toda la pieza',
  `estado_dental_id` INT UNSIGNED NOT NULL,
  `observaciones` TEXT NULL,
  CONSTRAINT `fk_odontogdet_tenant` FOREIGN KEY (`tenant_id`) REFERENCES `tenants` (`id`) ON DELETE CASCADE,
  CONSTRAINT `fk_odontogdet_odontograma` FOREIGN KEY (`tenant_id`, `odontograma_id`) REFERENCES `Odontogramas` (`tenant_id`, `id`) ON DELETE CASCADE,
  CONSTRAINT `fk_odontogdet_pieza` FOREIGN KEY (`pieza_dental_id`) REFERENCES `Piezas_dental` (`id`) ON DELETE RESTRICT,
  CONSTRAINT `fk_odontogdet_estado` FOREIGN KEY (`estado_dental_id`) REFERENCES `Estado_dental` (`id`) ON DELETE RESTRICT,
  INDEX `idx_odontogdet_tenant_cara` (`tenant_id`, `odontograma_id`, `pieza_dental_id`, `cara_dental`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;


-- ==============================================================================
-- 7. PRODUCTOS E INVENTARIO (Sincronizado con InventarioModule)
-- ==============================================================================

-- Insumos y materiales clínicos (Anestesia, resinas, guantes, agujas, ácido grabador)
CREATE TABLE `Productos` (
  `id` INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  `codigo_insumo` VARCHAR(20) NULL COMMENT 'Ej: INS-01, INS-02',
  `tenant_id` INT UNSIGNED NOT NULL,
  `nombre` VARCHAR(150) NOT NULL,
  `categoria` VARCHAR(50) NOT NULL COMMENT 'Anestésicos, Restauración, Bioseguridad, Inyectables',
  `unidad_medida` VARCHAR(30) DEFAULT 'unidades' COMMENT 'tubos, jeringa, cajas, frascos',
  `descripcion` TEXT NULL,
  `precio_venta` DECIMAL(10,2) NULL COMMENT 'Precio si se vende al paciente directamente',
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT `fk_productos_tenant` FOREIGN KEY (`tenant_id`) REFERENCES `tenants` (`id`) ON DELETE CASCADE,
  UNIQUE KEY `idx_productos_tenant_id` (`tenant_id`, `id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Control de stock y niveles de alerta por sucursal
CREATE TABLE `Inventario` (
  `id` INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  `tenant_id` INT UNSIGNED NOT NULL,
  `producto_id` INT UNSIGNED NOT NULL,
  `stock` DECIMAL(10,2) NOT NULL DEFAULT 0.00,
  `stock_minimo` DECIMAL(10,2) DEFAULT 0.00,
  `ubicacion` VARCHAR(100) NULL COMMENT 'Box 1, Almacén Central, Estante B',
  CONSTRAINT `fk_inventario_tenant` FOREIGN KEY (`tenant_id`) REFERENCES `tenants` (`id`) ON DELETE CASCADE,
  CONSTRAINT `fk_inventario_producto` FOREIGN KEY (`tenant_id`, `producto_id`) REFERENCES `Productos` (`tenant_id`, `id`) ON DELETE CASCADE,
  UNIQUE KEY `idx_inventario_tenant_id` (`tenant_id`, `id`),
  INDEX `idx_inventario_tenant_producto` (`tenant_id`, `producto_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Kardex de movimientos de inventario (Entradas, salidas, mermas, consumos clínicos)
CREATE TABLE `Movimiento_inventario` (
  `id` INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  `tenant_id` INT UNSIGNED NOT NULL,
  `inventario_id` INT UNSIGNED NOT NULL,
  `tipo` ENUM('entrada', 'salida', 'merma', 'ajuste') NOT NULL,
  `cantidad` DECIMAL(10,2) NOT NULL,
  `motivo` VARCHAR(255) NULL,
  `fecha` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT `fk_movinv_tenant` FOREIGN KEY (`tenant_id`) REFERENCES `tenants` (`id`) ON DELETE CASCADE,
  CONSTRAINT `fk_movinv_inventario` FOREIGN KEY (`tenant_id`, `inventario_id`) REFERENCES `Inventario` (`tenant_id`, `id`) ON DELETE CASCADE,
  INDEX `idx_movinv_tenant_tipo_fecha` (`tenant_id`, `tipo`, `fecha`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;


-- ==============================================================================
-- 8. GESTIÓN FINANCIERA Y CAJA (Sincronizado con CajaModule y SUNAT)
-- ==============================================================================

-- Apertura y cierres diarios de cajas
CREATE TABLE `caja` (
  `id` INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  `tenant_id` INT UNSIGNED NOT NULL,
  `empleado_id` INT UNSIGNED NOT NULL COMMENT 'Usuario cajero responsable',
  `fecha_apertura` DATETIME NOT NULL,
  `fecha_cierre` DATETIME NULL,
  `saldo_inicial` DECIMAL(10,2) NOT NULL DEFAULT 0.00,
  `saldo_final` DECIMAL(10,2) NULL,
  `estado` ENUM('abierta', 'cerrada') DEFAULT 'abierta',
  CONSTRAINT `fk_caja_tenant` FOREIGN KEY (`tenant_id`) REFERENCES `tenants` (`id`) ON DELETE CASCADE,
  CONSTRAINT `fk_caja_empleado` FOREIGN KEY (`tenant_id`, `empleado_id`) REFERENCES `Empleados` (`tenant_id`, `id`) ON DELETE RESTRICT,
  UNIQUE KEY `idx_caja_tenant_id` (`tenant_id`, `id`),
  INDEX `idx_caja_tenant_estado` (`tenant_id`, `estado`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- NUEVA: Detalle de Arqueo Físico de Caja por Método de Pago (Efectivo, POS, Yape, Transferencia)
CREATE TABLE `Caja_arqueo_detalle` (
  `id` INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  `tenant_id` INT UNSIGNED NOT NULL,
  `caja_id` INT UNSIGNED NOT NULL,
  `metodo_pago_id` INT UNSIGNED NOT NULL,
  `monto_sistema` DECIMAL(10,2) NOT NULL DEFAULT 0.00,
  `monto_real_declarado` DECIMAL(10,2) NOT NULL DEFAULT 0.00,
  `diferencia` DECIMAL(10,2) NOT NULL DEFAULT 0.00,
  `observaciones` TEXT NULL,
  CONSTRAINT `fk_arqueo_tenant` FOREIGN KEY (`tenant_id`) REFERENCES `tenants` (`id`) ON DELETE CASCADE,
  CONSTRAINT `fk_arqueo_caja` FOREIGN KEY (`tenant_id`, `caja_id`) REFERENCES `caja` (`tenant_id`, `id`) ON DELETE CASCADE,
  CONSTRAINT `fk_arqueo_metodo` FOREIGN KEY (`metodo_pago_id`) REFERENCES `Metodos_pago` (`id`) ON DELETE RESTRICT,
  INDEX `idx_arqueo_tenant_caja` (`tenant_id`, `caja_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Movimientos directos de efectivo en caja (Gastos menores, pagos a proveedores, retiros)
CREATE TABLE `Movimiento_de_caja` (
  `id` INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  `tenant_id` INT UNSIGNED NOT NULL,
  `caja_id` INT UNSIGNED NOT NULL,
  `tipo` ENUM('ingreso', 'egreso') NOT NULL,
  `monto` DECIMAL(10,2) NOT NULL,
  `concepto` VARCHAR(255) NOT NULL,
  `fecha` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT `fk_movcaja_tenant` FOREIGN KEY (`tenant_id`) REFERENCES `tenants` (`id`) ON DELETE CASCADE,
  CONSTRAINT `fk_movcaja_caja` FOREIGN KEY (`tenant_id`, `caja_id`) REFERENCES `caja` (`tenant_id`, `id`) ON DELETE CASCADE,
  INDEX `idx_movcaja_tenant_tipo_fecha` (`tenant_id`, `tipo`, `fecha`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Catálogo de métodos de pago (Global)
CREATE TABLE `Metodos_pago` (
  `id` INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  `nombre` VARCHAR(50) NOT NULL UNIQUE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Pagos reales de tratamientos abonados por el paciente/cliente
CREATE TABLE `Pagos` (
  `id` INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  `tenant_id` INT UNSIGNED NOT NULL,
  `paciente_id` INT UNSIGNED NOT NULL,
  `metodo_pago_id` INT UNSIGNED NOT NULL,
  `caja_id` INT UNSIGNED NOT NULL,
  `monto` DECIMAL(10,2) NOT NULL,
  `fecha_pago` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  `referencia_operacion` VARCHAR(100) NULL COMMENT 'Código de operación en Yape, Plin o POS',
  `estado` ENUM('pagado', 'anulado') DEFAULT 'pagado',
  CONSTRAINT `fk_pagos_tenant` FOREIGN KEY (`tenant_id`) REFERENCES `tenants` (`id`) ON DELETE CASCADE,
  CONSTRAINT `fk_pagos_paciente` FOREIGN KEY (`tenant_id`, `paciente_id`) REFERENCES `Pacientes` (`tenant_id`, `id`) ON DELETE RESTRICT,
  CONSTRAINT `fk_pagos_metodo` FOREIGN KEY (`metodo_pago_id`) REFERENCES `Metodos_pago` (`id`) ON DELETE RESTRICT,
  CONSTRAINT `fk_pagos_caja` FOREIGN KEY (`tenant_id`, `caja_id`) REFERENCES `caja` (`tenant_id`, `id`) ON DELETE RESTRICT,
  UNIQUE KEY `idx_pagos_tenant_id` (`tenant_id`, `id`),
  INDEX `idx_pagos_tenant_fecha` (`tenant_id`, `fecha_pago`, `estado`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Comprobantes tributarios electrónicos (SINCRONIZADO: soporte SUNAT UBL 2.1 con XML, CDR y Hash)
CREATE TABLE `Comprobante` (
  `id` INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  `tenant_id` INT UNSIGNED NOT NULL,
  `pago_id` INT UNSIGNED NOT NULL,
  `tipo` ENUM('boleta', 'factura', 'recibo') NOT NULL,
  `serie` VARCHAR(10) NOT NULL COMMENT 'Ej: B001, F001, R-001',
  `numero` VARCHAR(20) NOT NULL,
  `hash_cpe` VARCHAR(100) NULL COMMENT 'Resumen Hash digital SUNAT',
  `estado_sunat` ENUM('pendiente', 'enviado', 'aceptado', 'rechazado', 'anulado') DEFAULT 'aceptado',
  `xml_path` VARCHAR(255) NULL COMMENT 'Ruta del archivo XML UBL 2.1 firmado',
  `cdr_path` VARCHAR(255) NULL COMMENT 'Ruta de la Constancia de Recepción (CDR SUNAT)',
  `pdf_path` VARCHAR(255) NULL COMMENT 'Ruta al PDF impreso',
  `fecha_emision` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT `fk_comprobante_tenant` FOREIGN KEY (`tenant_id`) REFERENCES `tenants` (`id`) ON DELETE CASCADE,
  CONSTRAINT `fk_comprobante_pago` FOREIGN KEY (`tenant_id`, `pago_id`) REFERENCES `Pagos` (`tenant_id`, `id`) ON DELETE RESTRICT,
  INDEX `idx_comprobante_tenant_fecha` (`tenant_id`, `fecha_emision`),
  INDEX `idx_comprobante_tenant_sunat` (`tenant_id`, `estado_sunat`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;


-- ==============================================================================
-- 9. SOPORTE CLÍNICO, TICKETS E INCIDENCIAS (Sincronizado con SoporteModule)
-- ==============================================================================

-- NUEVA: Sistema de Tickets y Reportes Clínicos (Soporte TI de clínica + Modo Paciente en vivo)
CREATE TABLE `Tickets_soporte` (
  `id` INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  `codigo` VARCHAR(20) NOT NULL COMMENT 'Ej: TCK-1082 o PAC-301',
  `tenant_id` INT UNSIGNED NOT NULL,
  `paciente_id` INT UNSIGNED NULL COMMENT 'Null si es ticket interno de TI de la clínica',
  `user_id` INT UNSIGNED NULL COMMENT 'Usuario interno que solicitó soporte TI',
  `origen` ENUM('paciente', 'clinica') NOT NULL DEFAULT 'clinica',
  `categoria` VARCHAR(100) NOT NULL COMMENT 'SUNAT, Agenda, Odontograma, Hardware / Impresoras, Acceso y Cuentas, Urgencia Dental, Duda de Cita, Pagos',
  `prioridad` ENUM('Baja', 'Media', 'Alta', 'Crítica', 'Urgente / Dolor Agudo') DEFAULT 'Media',
  `asunto` VARCHAR(200) NOT NULL,
  `detalle` TEXT NOT NULL,
  `estado` ENUM('Abierto', 'En Proceso', 'En Atención', 'Resuelto', 'Cerrado') DEFAULT 'Abierto',
  `respuesta` TEXT NULL,
  `atendido_por` VARCHAR(150) NULL,
  `fecha_respuesta` DATETIME NULL,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  `resolved_at` DATETIME NULL,
  CONSTRAINT `fk_tickets_tenant` FOREIGN KEY (`tenant_id`) REFERENCES `tenants` (`id`) ON DELETE CASCADE,
  CONSTRAINT `fk_tickets_paciente` FOREIGN KEY (`tenant_id`, `paciente_id`) REFERENCES `Pacientes` (`tenant_id`, `id`) ON DELETE SET NULL,
  CONSTRAINT `fk_tickets_user` FOREIGN KEY (`tenant_id`, `user_id`) REFERENCES `users` (`tenant_id`, `id`) ON DELETE SET NULL,
  INDEX `idx_tickets_tenant_estado` (`tenant_id`, `estado`),
  INDEX `idx_tickets_tenant_origen` (`tenant_id`, `origen`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;


-- ==============================================================================
-- 10. AUTOMATIZACIONES Y MIGRACIÓN EXCEL (Sincronizado con ExcelImport y WhatsApp)
-- ==============================================================================

-- NUEVA: Plantillas de mensajería automatizada por WhatsApp
CREATE TABLE `Plantillas_whatsapp` (
  `id` INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  `tenant_id` INT UNSIGNED NOT NULL,
  `nombre` VARCHAR(100) NOT NULL,
  `tipo_evento` ENUM('recordatorio_cita', 'confirmacion_cita', 'bienvenida_paciente', 'post_operatorio', 'cobro_pendiente') NOT NULL,
  `mensaje_template` TEXT NOT NULL COMMENT 'Texto con etiquetas {paciente}, {fecha}, {hora}, {doctor}',
  `activo` TINYINT(1) NOT NULL DEFAULT 1,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT `fk_plantillas_tenant` FOREIGN KEY (`tenant_id`) REFERENCES `tenants` (`id`) ON DELETE CASCADE,
  INDEX `idx_plantillas_tenant_evento` (`tenant_id`, `tipo_evento`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- NUEVA: Auditoría de importaciones masivas de datos vía Excel (.xlsx)
CREATE TABLE `Importaciones_lote` (
  `id` INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  `tenant_id` INT UNSIGNED NOT NULL,
  `user_id` INT UNSIGNED NOT NULL,
  `archivo_nombre` VARCHAR(255) NOT NULL,
  `tipo_entidad` ENUM('pacientes', 'tratamientos', 'insumos', 'pagos', 'citas') NOT NULL,
  `total_filas` INT UNSIGNED NOT NULL DEFAULT 0,
  `filas_exitosas` INT UNSIGNED NOT NULL DEFAULT 0,
  `filas_fallidas` INT UNSIGNED NOT NULL DEFAULT 0,
  `detalles_error` JSON NULL,
  `estado` ENUM('procesando', 'completado', 'fallido') DEFAULT 'completado',
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT `fk_importaciones_tenant` FOREIGN KEY (`tenant_id`) REFERENCES `tenants` (`id`) ON DELETE CASCADE,
  CONSTRAINT `fk_importaciones_user` FOREIGN KEY (`tenant_id`, `user_id`) REFERENCES `users` (`tenant_id`, `id`) ON DELETE CASCADE,
  INDEX `idx_importaciones_tenant` (`tenant_id`, `tipo_entidad`, `created_at`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;


-- ==============================================================================
-- 11. SISTEMA DUAL DE BUZONES (Alertas a Tiendas/Sedes y Comunicados SaaS de Desarrolladores)
-- ==============================================================================

-- BUZÓN 1: Alertas y comunicados operativos que el Tenant emite hacia todas o parte de sus tiendas/sucursales
CREATE TABLE `Alertas_sucursales` (
  `id` INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  `tenant_id` INT UNSIGNED NOT NULL,
  `sucursal_id` INT UNSIGNED NULL COMMENT 'NULL indica difusión a TODAS las sucursales del tenant',
  `user_id` INT UNSIGNED NOT NULL COMMENT 'Usuario emisor (administrador / director médico)',
  `titulo` VARCHAR(150) NOT NULL,
  `mensaje` TEXT NOT NULL,
  `categoria` ENUM('operativa', 'caja', 'inventario', 'mantenimiento', 'protocolo', 'urgencia') NOT NULL DEFAULT 'operativa',
  `prioridad` ENUM('baja', 'media', 'alta', 'critica') NOT NULL DEFAULT 'media',
  `requiere_confirmacion` TINYINT(1) DEFAULT 0,
  `fecha_vencimiento` DATETIME NULL,
  `estado` ENUM('activa', 'archivada') DEFAULT 'activa',
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT `fk_alertassuc_tenant` FOREIGN KEY (`tenant_id`) REFERENCES `tenants` (`id`) ON DELETE CASCADE,
  CONSTRAINT `fk_alertassuc_sucursal` FOREIGN KEY (`tenant_id`, `sucursal_id`) REFERENCES `Sucursales` (`tenant_id`, `id`) ON DELETE CASCADE,
  CONSTRAINT `fk_alertassuc_user` FOREIGN KEY (`tenant_id`, `user_id`) REFERENCES `users` (`tenant_id`, `id`) ON DELETE CASCADE,
  INDEX `idx_alertassuc_tenant_estado` (`tenant_id`, `estado`, `prioridad`),
  INDEX `idx_alertassuc_tenant_sucursal` (`tenant_id`, `sucursal_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Confirmación y tracking de lecturas de alertas de tiendas
CREATE TABLE `Lecturas_alertas_sucursales` (
  `id` INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  `tenant_id` INT UNSIGNED NOT NULL,
  `alerta_id` INT UNSIGNED NOT NULL,
  `sucursal_id` INT UNSIGNED NOT NULL,
  `user_id` INT UNSIGNED NOT NULL COMMENT 'Empleado de la tienda que confirma recepción',
  `fecha_lectura` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT `fk_lecturasuc_tenant` FOREIGN KEY (`tenant_id`) REFERENCES `tenants` (`id`) ON DELETE CASCADE,
  CONSTRAINT `fk_lecturasuc_alerta` FOREIGN KEY (`alerta_id`) REFERENCES `Alertas_sucursales` (`id`) ON DELETE CASCADE,
  CONSTRAINT `fk_lecturasuc_user` FOREIGN KEY (`tenant_id`, `user_id`) REFERENCES `users` (`tenant_id`, `id`) ON DELETE CASCADE,
  UNIQUE KEY `idx_lectura_alerta_user` (`alerta_id`, `user_id`),
  INDEX `idx_lecturasuc_tenant` (`tenant_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- BUZÓN 2: Comunicados, modificaciones y parches que los Programadores / SaaS lanzan a los Clientes/Tenants
CREATE TABLE `Plataforma_comunicados` (
  `id` INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  `tipo` ENUM('release', 'mantenimiento', 'sunat', 'seguridad', 'anuncio') NOT NULL DEFAULT 'release',
  `version_software` VARCHAR(20) NULL COMMENT 'Ej: v2.4.0',
  `titulo` VARCHAR(200) NOT NULL,
  `resumen` VARCHAR(300) NOT NULL,
  `contenido_detallado` TEXT NOT NULL,
  `prioridad` ENUM('informativa', 'importante', 'urgente') DEFAULT 'informativa',
  `autor_desarrollador` VARCHAR(100) NOT NULL DEFAULT 'Equipo Core Dental FJL',
  `enlace_documentacion` VARCHAR(255) NULL,
  `es_global` TINYINT(1) NOT NULL DEFAULT 1 COMMENT '1 = visible para todas las clínicas cliente, 0 = dirigido',
  `tenant_id_especifico` INT UNSIGNED NULL COMMENT 'Si es_global = 0, ID del tenant receptor',
  `fecha_publicacion` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT `fk_platcomun_tenant` FOREIGN KEY (`tenant_id_especifico`) REFERENCES `tenants` (`id`) ON DELETE SET NULL,
  INDEX `idx_platcomun_tipo_fecha` (`tipo`, `fecha_publicacion`),
  INDEX `idx_platcomun_global` (`es_global`, `tenant_id_especifico`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Registro de lectura de comunicados de la plataforma por cada tenant
CREATE TABLE `Plataforma_lecturas_tenant` (
  `id` INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  `comunicado_id` INT UNSIGNED NOT NULL,
  `tenant_id` INT UNSIGNED NOT NULL,
  `user_id` INT UNSIGNED NOT NULL COMMENT 'Usuario del cliente que marcó como leído',
  `fecha_lectura` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT `fk_platlect_comunicado` FOREIGN KEY (`comunicado_id`) REFERENCES `Plataforma_comunicados` (`id`) ON DELETE CASCADE,
  CONSTRAINT `fk_platlect_tenant` FOREIGN KEY (`tenant_id`) REFERENCES `tenants` (`id`) ON DELETE CASCADE,
  CONSTRAINT `fk_platlect_user` FOREIGN KEY (`tenant_id`, `user_id`) REFERENCES `users` (`tenant_id`, `id`) ON DELETE CASCADE,
  UNIQUE KEY `idx_platlect_comun_tenant` (`comunicado_id`, `tenant_id`),
  INDEX `idx_platlect_tenant` (`tenant_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;


-- ==============================================================================
-- INSERCIÓN DE DATOS SEMILLA (100% Sincronizado con MockData y Frontend ERP)
-- ==============================================================================

-- 1. Inquilinos / Clínicas Dentales de Prueba
INSERT INTO `tenants` (`id`, `nombre`, `ruc`, `correo`, `telefono`, `direccion`, `tipo`, `estado`) VALUES
(1, 'Dental FC — Sede Matriz Surco', '20601234567', 'contacto@dentalfc.pe', '987 234 567', 'Av. Primavera 1234, Oficina 501, Santiago de Surco, Lima', 'master', 'activo'),
(2, 'Dental FC — Sede Miraflores', '20601234568', 'miraflores@dentalfc.pe', '981 345 678', 'Av. José Larco 456, Piso 2, Miraflores, Lima', 'subordinado', 'activo');

-- 2. Planes SaaS
INSERT INTO `Planes` (`id`, `nombre`, `descripcion`, `precio`, `es_oferta`, `precio_oferta`, `limite_usuarios`, `limite_pacientes`, `destacado`) VALUES
(1, 'Plan Esencial', 'Para consultorios individuales o dentistas independientes', 149.00, 0, NULL, 3, 500, 0),
(2, 'Plan Pro Multisede', 'Para clínicas consolidadas con hasta 2 sedes y odontograma interactivo', 289.00, 1, 249.00, 10, 3000, 1),
(3, 'Enterprise Titanium Core', 'Capacidad ilimitada, SUNAT multi-RUC y soporte técnico 24/7', 599.00, 0, NULL, 50, 20000, 0);

-- 3. Suscripción de la clínica principal
INSERT INTO `Suscripciones` (`tenant_id`, `plan_id`, `fecha_inicio`, `fecha_fin`, `estado`) VALUES
(1, 3, '2026-01-01', '2026-12-31', 'activa');

-- 4. Métodos de Pago
INSERT INTO `Metodos_pago` (`id`, `nombre`) VALUES
(1, 'Efectivo'),
(2, 'Tarjeta de Débito'),
(3, 'Tarjeta de Crédito'),
(4, 'Yape / Plin'),
(5, 'Transferencia Bancaria');

-- 5. Paleta de Colores Odontograma
INSERT INTO `Colores` (`id`, `nombre`, `hex`) VALUES
(1, 'Rojo Caries', '#EF4444'),
(2, 'Naranja Fractura', '#F97316'),
(3, 'Gris Ausente', '#374151'),
(4, 'Azul Sellante', '#3B82F6'),
(5, 'Amarillo Corona', '#FBBF24'),
(6, 'Verde Sano', '#10B981');

-- 6. Estados Dentales Estándar
INSERT INTO `Estado_dental` (`id`, `nombre`, `color_id`) VALUES
(1, 'Caries', 1),
(2, 'Fractura', 2),
(3, 'Ausente', 3),
(4, 'Sellante', 4),
(5, 'Corona', 5),
(6, 'Sano', 6);

-- 7. Piezas Dentales FDI (32 dientes permanentes)
INSERT INTO `Piezas_dental` (`numero`, `nombre`, `tipo`) VALUES 
(18, 'Tercer Molar Superior Derecho', 'permanente'), (17, 'Segundo Molar Superior Derecho', 'permanente'), (16, 'Primer Molar Superior Derecho', 'permanente'), (15, 'Segundo Premolar Superior Derecho', 'permanente'), (14, 'Primer Premolar Superior Derecho', 'permanente'), (13, 'Canino Superior Derecho', 'permanente'), (12, 'Incisivo Lateral Superior Derecho', 'permanente'), (11, 'Incisivo Central Superior Derecho', 'permanente'),
(21, 'Incisivo Central Superior Izquierdo', 'permanente'), (22, 'Incisivo Lateral Superior Izquierdo', 'permanente'), (23, 'Canino Superior Izquierdo', 'permanente'), (24, 'Primer Premolar Superior Izquierdo', 'permanente'), (25, 'Segundo Premolar Superior Izquierdo', 'permanente'), (26, 'Primer Molar Superior Izquierdo', 'permanente'), (27, 'Segundo Molar Superior Izquierdo', 'permanente'), (28, 'Tercer Molar Superior Izquierdo', 'permanente'),
(31, 'Incisivo Central Inferior Izquierdo', 'permanente'), (32, 'Incisivo Lateral Inferior Izquierdo', 'permanente'), (33, 'Canino Inferior Izquierdo', 'permanente'), (34, 'Primer Premolar Inferior Izquierdo', 'permanente'), (35, 'Segundo Premolar Inferior Izquierdo', 'permanente'), (36, 'Primer Molar Inferior Izquierdo', 'permanente'), (37, 'Segundo Molar Inferior Izquierdo', 'permanente'), (38, 'Tercer Molar Inferior Izquierdo', 'permanente'),
(41, 'Incisivo Central Inferior Derecho', 'permanente'), (42, 'Incisivo Lateral Inferior Derecho', 'permanente'), (43, 'Canino Inferior Derecho', 'permanente'), (44, 'Primer Premolar Inferior Derecho', 'permanente'), (45, 'Segundo Premolar Inferior Derecho', 'permanente'), (46, 'Primer Molar Inferior Derecho', 'permanente'), (47, 'Segundo Molar Inferior Derecho', 'permanente'), (48, 'Tercer Molar Inferior Derecho', 'permanente');

-- 8. Sucursal y Consultorios (Boxes)
INSERT INTO `Sucursales` (`id`, `tenant_id`, `nombre`, `direccion`, `telefono`) VALUES
(1, 1, 'Sede Matriz Surco', 'Av. Primavera 1234, Surco', '01-4458921');

INSERT INTO `Consultorios` (`id`, `tenant_id`, `sucursal_id`, `nombre`, `color_identificador`) VALUES
(1, 1, 1, 'Box 01 (Principal)', '#3B82F6'),
(2, 1, 1, 'Box 02', '#10B981'),
(3, 1, 1, 'Box 03', '#6366F1'),
(4, 1, 1, 'Box 04 (Ortodoncia)', '#8B5CF6'),
(5, 1, 1, 'Box Quirúrgico 1', '#F59E0B'),
(6, 1, 1, 'Box Pediátrico', '#EC4899'),
(7, 1, 1, 'Box Quirúrgico 2', '#06B6D4');

-- 9. Especialidades Odontológicas
INSERT INTO `Especialidades` (`id`, `nombre`, `color_badge`) VALUES
(1, 'Odontología General', '#10B981'),
(2, 'Preventiva', '#3B82F6'),
(3, 'Restauradora', '#6366F1'),
(4, 'Endodoncia', '#8B5CF6'),
(5, 'Periodoncia', '#EC4899'),
(6, 'Cirugía Bucal', '#EF4444'),
(7, 'Ortodoncia', '#F59E0B'),
(8, 'Implantología', '#14B8A6'),
(9, 'Rehabilitación Oral', '#06B6D4'),
(10, 'Odontopediatría', '#F43F5E'),
(11, 'Estética Dental', '#D946EF');

-- 10. Tipos de Tratamiento (Áreas clínicas del Tarifario)
INSERT INTO `Tipo_tratamiento` (`id`, `tenant_id`, `nombre`, `color_hex`, `icono`) VALUES
(1, 1, 'Preventiva', '#3B82F6', 'shield'),
(2, 1, 'Restauradora', '#6366F1', 'sparkles'),
(3, 1, 'Endodoncia', '#8B5CF6', 'activity'),
(4, 1, 'Periodoncia', '#EC4899', 'heart'),
(5, 1, 'Cirugía', '#EF4444', 'crosshair'),
(6, 1, 'Ortodoncia', '#F59E0B', 'smile'),
(7, 1, 'Implantología', '#14B8A6', 'anchor'),
(8, 1, 'Rehabilitación', '#06B6D4', 'layers'),
(9, 1, 'Estética', '#D946EF', 'award');

-- 11. Catálogo Completo de Tratamientos con Duración en Minutos y Color Identificador
INSERT INTO `Tratamientos` (`codigo_arancel`, `tenant_id`, `tipo_tratamiento_id`, `nombre`, `costo`, `duracion_minutos`, `color_hex`) VALUES
('T-001', 1, 1, 'Consulta y diagnóstico', 60.00, 30, '#3B82F6'),
('T-002', 1, 1, 'Profilaxis y destartraje', 120.00, 45, '#3B82F6'),
('T-003', 1, 1, 'Aplicación de flúor', 70.00, 20, '#0EA5E9'),
('T-004', 1, 1, 'Sellante de fosas y fisuras', 80.00, 25, '#10B981'),
('T-005', 1, 2, 'Obturación con resina simple', 150.00, 40, '#6366F1'),
('T-006', 1, 2, 'Obturación con resina compuesta', 220.00, 60, '#4F46E5'),
('T-007', 1, 2, 'Reconstrucción con poste de fibra', 260.00, 60, '#4338CA'),
('T-008', 1, 3, 'Endodoncia unirradicular', 380.00, 60, '#8B5CF6'),
('T-009', 1, 3, 'Endodoncia multirradicular', 620.00, 90, '#7C3AED'),
('T-010', 1, 3, 'Retratamiento endodóntico', 750.00, 90, '#6D28D9'),
('T-011', 1, 4, 'Raspado y alisado radicular', 300.00, 60, '#EC4899'),
('T-012', 1, 4, 'Cirugía periodontal', 900.00, 90, '#DB2777'),
('T-013', 1, 5, 'Exodoncia simple', 130.00, 30, '#EF4444'),
('T-014', 1, 5, 'Exodoncia de tercer molar', 480.00, 60, '#DC2626'),
('T-016', 1, 6, 'Brackets metálicos (instalación)', 1800.00, 90, '#F59E0B'),
('T-017', 1, 6, 'Control mensual de ortodoncia', 120.00, 30, '#D97706'),
('T-019', 1, 7, 'Implante dental unitario', 2600.00, 90, '#14B8A6'),
('T-021', 1, 8, 'Corona de porcelana sobre metal', 750.00, 60, '#06B6D4'),
('T-022', 1, 8, 'Corona de zirconio', 1100.00, 60, '#0891B2'),
('T-024', 1, 9, 'Blanqueamiento dental en consultorio', 450.00, 75, '#D946EF');

-- 12. Etiquetas de Clasificación de Pacientes
INSERT INTO `Etiquetas` (`id`, `tenant_id`, `nombre`, `color_hex`) VALUES
(1, 1, 'VIP', '#8B5CF6'),
(2, 1, 'Ortodoncia', '#3B82F6'),
(3, 1, 'Sensibilidad', '#EC4899'),
(4, 1, 'Implante', '#F59E0B'),
(5, 1, 'Periodoncia', '#10B981'),
(6, 1, 'Control', '#6B7280'),
(7, 1, 'Hipertenso', '#EF4444');

-- 13. Usuarios del Sistema y Empleados (Equipo Odontológico)
-- Contraseña general cifrada con bcrypt: admin123
INSERT INTO `users` (`id`, `tenant_id`, `nombre`, `correo`, `password`, `estado`) VALUES
(1, 1, 'Dr. Diego Mendoza', 'diego.mendoza@dentalfc.pe', '$2y$10$AyYtaGrCGrzUyrsrn4XcS.QnwnVJoPIBGzPQ2UNANbIya.WOF69au', 'activo'),
(2, 1, 'Dra. Camila Torres', 'camila.torres@dentalfc.pe', '$2y$10$AyYtaGrCGrzUyrsrn4XcS.QnwnVJoPIBGzPQ2UNANbIya.WOF69au', 'activo'),
(3, 1, 'Dr. Andrés Salazar', 'andres.salazar@dentalfc.pe', '$2y$10$AyYtaGrCGrzUyrsrn4XcS.QnwnVJoPIBGzPQ2UNANbIya.WOF69au', 'activo'),
(4, 1, 'Dra. Valeria Ríos', 'valeria.rios@dentalfc.pe', '$2y$10$AyYtaGrCGrzUyrsrn4XcS.QnwnVJoPIBGzPQ2UNANbIya.WOF69au', 'activo'),
(5, 1, 'Dr. Mateo Paredes', 'mateo.paredes@dentalfc.pe', '$2y$10$AyYtaGrCGrzUyrsrn4XcS.QnwnVJoPIBGzPQ2UNANbIya.WOF69au', 'activo'),
(6, 1, 'Dra. Lucía Quiroz', 'lucia.quiroz@dentalfc.pe', '$2y$10$AyYtaGrCGrzUyrsrn4XcS.QnwnVJoPIBGzPQ2UNANbIya.WOF69au', 'activo'),
(7, 1, 'Dr. Sebastián Cano', 'sebastian.cano@dentalfc.pe', '$2y$10$AyYtaGrCGrzUyrsrn4XcS.QnwnVJoPIBGzPQ2UNANbIya.WOF69au', 'activo'),
(8, 1, 'Dra. Renata Vidal', 'renata.vidal@dentalfc.pe', '$2y$10$AyYtaGrCGrzUyrsrn4XcS.QnwnVJoPIBGzPQ2UNANbIya.WOF69au', 'activo');

INSERT INTO `Empleados` (`id`, `tenant_id`, `sucursal_id`, `user_id`, `nombre`, `documento_identidad`, `tipo_documento`, `cargo`, `telefono`, `correo`, `fecha_ingreso`) VALUES
(1, 1, 1, 1, 'Diego Mendoza', '41235678', 'DNI', 'Odontólogo Especialista', '987 234 567', 'diego.mendoza@dentalfc.pe', '2014-03-01'),
(2, 1, 1, 2, 'Camila Torres', '42345679', 'DNI', 'Odontóloga General', '981 345 678', 'camila.torres@dentalfc.pe', '2018-05-15'),
(3, 1, 1, 3, 'Andrés Salazar', '43456780', 'DNI', 'Endodoncista', '982 456 789', 'andres.salazar@dentalfc.pe', '2016-08-20'),
(4, 1, 1, 4, 'Valeria Ríos', '44567891', 'DNI', 'Ortodoncista', '983 567 890', 'valeria.rios@dentalfc.pe', '2019-01-10'),
(5, 1, 1, 5, 'Mateo Paredes', '45678902', 'DNI', 'Implantólogo y Cirujano', '984 678 901', 'mateo.paredes@dentalfc.pe', '2011-09-01'),
(6, 1, 1, 6, 'Lucía Quiroz', '46789013', 'DNI', 'Odontopediatra', '985 789 012', 'lucia.quiroz@dentalfc.pe', '2020-04-12'),
(7, 1, 1, 7, 'Sebastián Cano', '47890124', 'DNI', 'Cirujano Maxilofacial', '986 890 123', 'sebastian.cano@dentalfc.pe', '2008-02-18'),
(8, 1, 1, 8, 'Renata Vidal', '48901235', 'DNI', 'Periodoncista', '987 901 234', 'renata.vidal@dentalfc.pe', '2017-06-25');

-- 14. Registro de Odontólogos con Métricas Bento y Estado en Vivo
INSERT INTO `odontologos` (`id`, `tenant_id`, `empleado_id`, `cop`, `porcentaje_comision`, `estado_actual`, `turno`, `consultorio_habitual_id`, `rating`, `total_reviews`, `anios_experiencia`, `avatar_color`) VALUES
(1, 1, 1, 'COP 24510', 45.00, 'Disponible', '08:00 - 14:00', 1, 4.9, 124, 12, 'grad-blue'),
(2, 1, 2, 'COP 31877', 40.00, 'En Consulta', '09:00 - 16:00', 2, 4.8, 98, 8, 'grad-teal'),
(3, 1, 3, 'COP 28104', 50.00, 'Disponible', '14:00 - 20:00', 3, 5.0, 76, 10, 'grad-indigo'),
(4, 1, 4, 'COP 33620', 45.00, 'En Consulta', '08:30 - 15:30', 4, 4.9, 142, 7, 'grad-purple'),
(5, 1, 5, 'COP 22941', 50.00, 'En Cirugía', '08:00 - 13:00', 5, 5.0, 110, 15, 'grad-amber'),
(6, 1, 6, 'COP 35012', 40.00, 'Disponible', '10:00 - 18:00', 6, 4.9, 88, 6, 'grad-rose'),
(7, 1, 7, 'COP 20388', 55.00, 'En Pausa', '14:00 - 19:00', 7, 5.0, 65, 18, 'grad-cyan'),
(8, 1, 8, 'COP 30275', 45.00, 'Disponible', '15:00 - 20:00', 2, 4.8, 71, 9, 'grad-emerald');

-- 15. Pacientes (6 Pacientes reales de INITIAL_PACIENTES)
INSERT INTO `Pacientes` (`id`, `tenant_id`, `nombre`, `apellido`, `tipo_documento`, `documento_identidad`, `fecha_nacimiento`, `sexo`, `telefono`, `correo`, `direccion`, `estado`, `es_favorito`) VALUES
(1, 1, 'Ana María', 'Quispe Rojas', 'DNI', '72345678', '1992-04-15', 'F', '987 654 321', 'ana.quispe@gmail.com', 'Av. Larco 456, Apt. 201, Miraflores', 'activo', 1),
(2, 1, 'Rosa', 'Huamán Díaz', 'DNI', '71234567', '1986-09-22', 'F', '912 345 678', 'rosa.huaman@hotmail.com', 'Calle Los Jazmines 789, San Isidro', 'activo', 0),
(3, 1, 'Carlos', 'Ruiz Huamán', 'CEX', '00456789', '1970-11-12', 'M', '945 678 123', 'carlos.ruiz.h@gmail.com', 'Av. Arequipa 3210, Dpto. 402, San Isidro', 'moroso', 0),
(4, 1, 'Juan', 'Pérez López', 'DNI', '73567890', '1992-01-30', 'M', '956 789 012', 'juan.perez@dentalfc.com', 'Jr. Puno 543, Magdalena del Mar', 'activo', 1),
(5, 1, 'Lucía', 'Fernández Ramos', 'PAS', 'AA890123', '1999-07-08', 'F', '967 890 123', 'lucia.f.ramos@outlook.com', 'Calle Tacna 120, Barranco', 'inactivo', 0),
(6, 1, 'Pedro', 'Sánchez Flores', 'DNI', '75789012', '1979-05-14', 'M', '978 901 234', 'pedro.sanchez@yahoo.com', 'Av. Javier Prado Este 4500, Surco', 'moroso', 0);

-- 16. Asociación de Etiquetas a Pacientes
INSERT INTO `Paciente_etiquetas` (`tenant_id`, `paciente_id`, `etiqueta_id`) VALUES
(1, 1, 1), -- Ana: VIP
(1, 1, 2), -- Ana: Ortodoncia
(1, 2, 3), -- Rosa: Sensibilidad
(1, 3, 4), -- Carlos: Implante
(1, 4, 1), -- Juan: VIP
(1, 4, 5), -- Juan: Periodoncia
(1, 5, 6), -- Lucía: Control
(1, 6, 4); -- Pedro: Implante

-- 17. Insumos y Productos de la Clínica (INITIAL_INSUMOS)
INSERT INTO `Productos` (`id`, `codigo_insumo`, `tenant_id`, `nombre`, `categoria`, `unidad_medida`, `precio_venta`) VALUES
(1, 'INS-01', 1, 'Anestesia Lidocaína 2% c/ Epinefrina', 'Anestésicos', 'tubos', 15.00),
(2, 'INS-02', 1, 'Resina Compuesta Filtek Z250 (A2)', 'Restauración', 'jeringa', 120.00),
(3, 'INS-03', 1, 'Guantes de Nitrilo Quirúrgico (M)', 'Bioseguridad', 'cajas', 45.00),
(4, 'INS-04', 1, 'Agujas Desechables 30G Cortas', 'Inyectables', 'cajas', 35.00),
(5, 'INS-05', 1, 'Ácido Grabador Ortofosfórico 37%', 'Restauración', 'jeringas', 25.00),
(6, 'INS-06', 1, 'Baberos Desechables Impermeables', 'Bioseguridad', 'unidades', 0.50);

INSERT INTO `Inventario` (`tenant_id`, `producto_id`, `stock`, `stock_minimo`, `ubicacion`) VALUES
(1, 1, 6.00, 30.00, 'Almacén Central'),
(1, 2, 1.00, 5.00, 'Box 01 y 02'),
(1, 3, 2.00, 8.00, 'Almacén Central'),
(1, 4, 1.00, 4.00, 'Almacén Central'),
(1, 5, 4.00, 6.00, 'Box 01'),
(1, 6, 350.00, 500.00, 'Almacén Central');

-- 18. Tickets e Incidencias en Vivo (INITIAL_TICKETS y INITIAL_INCIDENCIAS_PACIENTES)
INSERT INTO `Tickets_soporte` (`codigo`, `tenant_id`, `paciente_id`, `user_id`, `origen`, `categoria`, `prioridad`, `asunto`, `detalle`, `estado`, `respuesta`, `atendido_por`, `fecha_respuesta`) VALUES
('TCK-1082', 1, NULL, 1, 'clinica', 'SUNAT', 'Alta', 'Sincronización de token OSE / SUNAT para comprobantes electrónicos', 'Al emitir boletas B001 en caja sale advertencia de latencia en la pasarela SUNAT.', 'En Proceso', 'Ingeniería actualizó el endpoint secundario de contingencia. Pruebas exitosas.', 'Soporte TI Nexora', '2026-10-24 14:45:00'),
('TCK-1079', 1, NULL, 2, 'clinica', 'Hardware / Impresoras', 'Media', 'Configuración de impresora térmica para tickets de cita en Box 3', 'La impresora EPSON TM-T20 no cortaba automáticamente el papel al finalizar turno.', 'Resuelto', 'Driver ESC/POS recalibrado por control remoto.', 'Soporte TI Nexora', '2026-10-23 11:30:00'),
('PAC-301', 1, 1, NULL, 'paciente', 'Dolor / Urgencia Post-Tratamiento', 'Urgente / Dolor Agudo', 'Molestia punzante post-extracción de molar en Box 2', 'Ayer me realizaron la extracción de la tercera molar en Box 2 y tengo molestia punzante al masticar e inflamación. ¿Qué analgésico de refuerzo puedo tomar?', 'En Atención', 'Dra. Patricia Lima: Estimada paciente, te recomendamos mantener compresas frías en la zona externa por 15 min. Te enviamos la orden de Ketorolaco 10mg sublingual vía WhatsApp.', 'Dra. Patricia Lima', '2026-10-24 16:10:00'),
('PAC-302', 1, 2, NULL, 'paciente', 'Duda o Cambio de Cita', 'Baja', 'Reprogramación de cita de profilaxis para el martes', 'Buenas tardes, tengo cita programada para profilaxis este sábado a las 10:00 AM pero debo viajar por trabajo. ¿Será posible reprogramarla para el martes en la tarde?', 'Abierto', NULL, NULL, NULL),
('PAC-303', 1, 5, NULL, 'paciente', 'Consulta de Pago o Presupuesto', 'Media', 'Validación de abono por transferencia de cuota ortodoncia', 'Realicé el pago de la cuota 1 de ortodoncia por transferencia bancaria el jueves. Quería confirmar si ya tienen validado el abono y mi boleta electrónica.', 'Resuelto', 'Caja Dental FC: Hola Lucía, tu abono fue conciliado correctamente. Te enviamos la boleta electrónica B001-000428 a tu correo registrado.', 'Jorge Linares (Caja)', '2026-10-23 18:45:00');

-- 19. Plantillas de WhatsApp Automatizadas
INSERT INTO `Plantillas_whatsapp` (`tenant_id`, `nombre`, `tipo_evento`, `mensaje_template`, `activo`) VALUES
(1, 'Recordatorio de Cita 24 Horas', 'recordatorio_cita', 'Hola {paciente}, te recordamos que tienes una cita en Dental FC mañana {fecha} a las {hora} con el {doctor}. Por favor confirma respondiendo SI.', 1),
(1, 'Confirmación Inmediata de Reserva', 'confirmacion_cita', 'Estimado(a) {paciente}, tu cita en Dental FC ha sido reservada con éxito para el {fecha} a las {hora}. ¡Te esperamos!', 1),
(1, 'Indicaciones Post-Operatorias', 'post_operatorio', 'Hola {paciente}, para una recuperación óptima tras tu procedimiento: evita alimentos calientes o duros hoy, no uses sorbete y toma la medicación indicada.', 1);

-- 20. Términos y Condiciones vigentes
INSERT INTO `Terminos_condiciones` (`id`, `version`, `contenido`, `activo`) VALUES
(1, 'v2.4', 'Términos de servicio de Nexora Dental ERP: Cumplimiento estricto de la Ley de Protección de Datos Personales (Ley N° 29733 del Perú) y resguardo inmutable de historias clínicas electrónicas bajo estándares MINSA.', 1);

-- 21. Usuarios Administradores Globales por defecto (Contraseña: admin123)
INSERT INTO `Rol_system` (`id`, `nombre`, `descripcion`) VALUES
(1, 'SysAdmin', 'Administrador total de la plataforma SaaS'),
(2, 'Soporte', 'Ingeniero de soporte y mesa de ayuda');

INSERT INTO `system_user` (`rol_system_id`, `nombre`, `correo`, `password`) VALUES
(1, 'José', 'jose@system.com', '$2y$10$AyYtaGrCGrzUyrsrn4XcS.QnwnVJoPIBGzPQ2UNANbIya.WOF69au'),
(1, 'Misari', 'misari@system.com', '$2y$10$AyYtaGrCGrzUyrsrn4XcS.QnwnVJoPIBGzPQ2UNANbIya.WOF69au');

-- 22. BUZÓN 1: Alertas y Comunicados a Tiendas / Sedes (Tenant ➔ Sucursales)
INSERT INTO `Alertas_sucursales` (`id`, `tenant_id`, `sucursal_id`, `user_id`, `titulo`, `mensaje`, `categoria`, `prioridad`, `requiere_confirmacion`, `fecha_vencimiento`, `estado`) VALUES
(1, 1, NULL, 1, 'Arqueo diario y corte de caja obligatorio a las 20:00 hrs', 'Estimados administradores y cajeros de todas las sedes: recuerden conciliar el efectivo físico con el reporte de POS y billeteras móviles antes de cerrar el turno para evitar descuadres en tesorería.', 'caja', 'alta', 1, '2026-10-31 23:59:59', 'activa'),
(2, 1, 1, 1, 'Mantenimiento preventivo de sillón y compresora en Box 02', 'Este sábado a partir de las 14:00 hrs se realizará la calibración y cambio de filtros del compresor central de Sede Surco. No agendar cirugías complejas en esa franja.', 'mantenimiento', 'media', 1, '2026-10-26 18:00:00', 'activa'),
(3, 1, NULL, 1, 'Reposición urgente de Anestesia Lidocaína 2% al 20% de stock', 'El stock general de anestésicos en farmacia central ha entrado en nivel crítico. Los pedidos extraordinarios de insumos deben emitirse antes del mediodía.', 'inventario', 'critica', 1, '2026-10-25 12:00:00', 'activa'),
(4, 1, NULL, 1, 'Nuevo protocolo de desinfección de instrumental rotatorio (MINSA)', 'Se ha publicado la guía obligatoria de esterilización para turbinas y micromotores. Todo el personal asistente debe cumplir los tiempos de autoclave a 134°C.', 'protocolo', 'alta', 1, '2026-11-15 23:59:59', 'activa'),
(5, 1, 2, 1, 'Capacitación del nuevo escáner intraoral en Sede Miraflores', 'El jueves a las 08:30 hrs tendremos la inducción presencial para doctores y rehabilitadores sobre el software CAD/CAM.', 'operativa', 'baja', 0, '2026-10-29 10:00:00', 'activa');

-- 23. BUZÓN 2: Comunicados de Programadores & Plataforma SaaS (Desarrolladores ➔ Clientes / Tenants)
INSERT INTO `Plataforma_comunicados` (`id`, `tipo`, `version_software`, `titulo`, `resumen`, `contenido_detallado`, `prioridad`, `autor_desarrollador`, `enlace_documentacion`, `es_global`) VALUES
(1, 'release', 'v2.4.0', 'Lanzamiento de Dental FJL v2.4: Fichas clínicas integrales y Odontograma 3D', 'Hemos desplegado la actualización mayor v2.4.0 que incluye consentimientos informados digitales con firma en tableta, diagnósticos CIE-10 y auditoría de arqueo físico por método de pago.', 'Estimados doctores y administradores: Esta versión incluye:\n1. Módulo interactivo de Consentimientos Informados con firma digital.\n2. Catálogo de diagnósticos odontológicos CIE-10 (K02, K04, K05, K07).\n3. Arqueo físico de caja comparativo (Sistema vs. Físico declarado) para auditoría fiscal.\n4. Soporte multi-box y sincronización de horarios en sillón.\nNo se requiere ninguna acción técnica por parte de su clínica; la actualización se encuentra activa en su nube.', 'importante', 'Equipo de Ingeniería Dental FJL', 'https://docs.dentalfjl.pe/releases/v2.4.0', 1),
(2, 'mantenimiento', NULL, 'Mantenimiento Preventivo de Servidores MySQL: Domingo de 02:00 a 03:00 AM', 'Ventana programada de optimización de índices y balanceo de carga en servidores de base de datos para garantizar máxima velocidad.', 'Informamos que este domingo 26 de octubre, entre las 02:00 hrs y las 03:00 hrs (hora Perú), se llevará a cabo una optimización programada en la infraestructura de bases de datos de alta disponibilidad.\n- Impacto previsto: El sistema podría experimentar breves interrupciones de 10 a 15 minutos.\n- Recomendación: No realizar cierres de caja ni emisiones masivas durante dicha ventana nocturna.', 'urgente', 'DevOps & Cloud Dental FJL', NULL, 1),
(3, 'sunat', NULL, 'Actualización de Endpoint SUNAT OSE para Facturación Electrónica UBL 2.1', 'Adecuación a las nuevas directivas de validación tributaria y actualización de certificados digitales SHA-256 en línea.', 'La plataforma ha actualizado con éxito los certificados de firma digital y las rutas de conexión con OSE / SUNAT. Todas las boletas y facturas emitidas desde el módulo de Caja continúan recibiendo su CDR automático con validación en tiempo real.', 'informativa', 'Área Tributaria y Sistemas Dental FJL', 'https://docs.dentalfjl.pe/sunat-ubl21', 1),
(4, 'seguridad', 'Patch 2.4.1', 'Refuerzo de Seguridad: Doble factor de autenticación y trazabilidad IP', 'Implementación de nuevas capas de protección contra accesos no autorizados y registro forense de direcciones IP en cada movimiento.', 'Para cumplir rigurosamente con la Ley de Protección de Datos Personales N° 29733, hemos reforzado los tokens de sesión JWT y el sellado de tiempo de auditoría. Si detecta inicios de sesión desconocidos en su equipo, verifique la pestaña Auditoría del Sistema.', 'importante', 'Equipo de Seguridad de la Información', NULL, 1);

-- Habilitar nuevamente la comprobación de claves foráneas
SET FOREIGN_KEY_CHECKS = 1;

