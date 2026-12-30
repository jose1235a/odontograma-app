-- ==============================================================================
-- BASE DE DATOS DENTAL-FC
-- Motor de Base de Datos: MySQL / MariaDB (Entorno XAMPP)
-- Arquitectura Multi-tenant: Esquema Compartido con Aislamiento por Claves Compuestas
-- ==============================================================================
create database dental_fc ;
use dental_fc;
-- Desactivar temporalmente la comprobación de claves foráneas para permitir una importación limpia
SET FOREIGN_KEY_CHECKS = 0;

-- ==============================================================================
-- LIMPIEZA DE TABLAS EXISTENTES (Orden inverso para evitar conflictos)
-- ==============================================================================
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
-- 1. TABLAS MAESTRAS DEL SISTEMA (Multi-tenant)
-- ==============================================================================

-- Inquilinos (Clínicas dentales registradas)
CREATE TABLE `tenants` (
  `id` INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  `nombre` VARCHAR(150) NOT NULL,
  `ruc` VARCHAR(11) NULL UNIQUE,
  `correo` VARCHAR(100) NOT NULL UNIQUE,
  `telefono` VARCHAR(20) NULL,
  `direccion` TEXT NULL,
  `representante_nombre` VARCHAR(150) NULL,
  `representante_doc` VARCHAR(15) NULL,
  `estado` ENUM('activo', 'inactivo', 'suspendido') NOT NULL DEFAULT 'activo',
  `limite_sucursales` INT DEFAULT 1,
  `vista_predeterminada` ENUM('cards', 'tablas') NOT NULL DEFAULT 'cards',
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Planes de suscripción generales (Global)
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

-- Suscripciones activas de inquilinos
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

-- Roles a nivel del administrador global del sistema (Global)
CREATE TABLE `Rol_system` (
  `id` INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  `nombre` VARCHAR(50) NOT NULL UNIQUE,
  `descripcion` TEXT NULL,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Usuarios administradores globales del sistema (Global)
CREATE TABLE `system_user` (
  `id` INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  `rol_system_id` INT UNSIGNED NOT NULL,
  `nombre` VARCHAR(100) NOT NULL,
  `correo` VARCHAR(100) NOT NULL UNIQUE,
  `password` VARCHAR(255) NOT NULL,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT `fk_system_user_rol` FOREIGN KEY (`rol_system_id`) REFERENCES `Rol_system` (`id`) ON DELETE RESTRICT
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Recomendaciones o sugerencias enviadas por los inquilinos
CREATE TABLE `Recomendacion_mejora` (
  `id` INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  `tenant_id` INT UNSIGNED NOT NULL,
  `comentario` TEXT NOT NULL,
  `fecha` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT `fk_recomendacion_tenant` FOREIGN KEY (`tenant_id`) REFERENCES `tenants` (`id`) ON DELETE CASCADE,
  INDEX `idx_recomendaciones_tenant` (`tenant_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Términos y condiciones del servicio (Global)
CREATE TABLE `Terminos_condiciones` (
  `id` INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  `version` VARCHAR(10) NOT NULL,
  `contenido` TEXT NOT NULL,
  `activo` TINYINT(1) DEFAULT 1,
  `fecha_publicacion` TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Configuraciones específicas del inquilino (Moneda, formato fecha, etc.)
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
-- 2. TABLAS DE SEGURIDAD (Roles y Permisos de Usuarios de Clínica)
-- ==============================================================================

-- Roles asignables en cada inquilino (ej. Doctor, Secretaria, Administrador)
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

-- Usuarios de la clínica dental (pertenecientes a un tenant)
CREATE TABLE `users` (
  `id` INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  `tenant_id` INT UNSIGNED NOT NULL,
  `nombre` VARCHAR(100) NOT NULL,
  `correo` VARCHAR(100) NOT NULL,
  `password` VARCHAR(255) NOT NULL,
  `estado` ENUM('activo', 'inactivo') NOT NULL DEFAULT 'activo',
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT `fk_users_tenant` FOREIGN KEY (`tenant_id`) REFERENCES `tenants` (`id`) ON DELETE CASCADE,
  UNIQUE KEY `idx_tenant_correo` (`tenant_id`, `correo`),
  UNIQUE KEY `idx_users_tenant_id` (`tenant_id`, `id`),
  INDEX `idx_users_tenant_estado` (`tenant_id`, `estado`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Tabla intermedia: Roles asignados a los usuarios de la clínica (Protegido por clave compuesta de tenant)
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

-- Notificaciones internas enviadas a los usuarios (Protegido por clave compuesta de tenant)
CREATE TABLE `Notificaciones` (
  `id` INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  `tenant_id` INT UNSIGNED NOT NULL,
  `user_id` INT UNSIGNED NOT NULL,
  `titulo` VARCHAR(150) NOT NULL,
  `mensaje` TEXT NOT NULL,
  `leida` TINYINT(1) DEFAULT 0,
  `fecha` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT `fk_notificaciones_tenant` FOREIGN KEY (`tenant_id`) REFERENCES `tenants` (`id`) ON DELETE CASCADE,
  CONSTRAINT `fk_notificaciones_user` FOREIGN KEY (`tenant_id`, `user_id`) REFERENCES `users` (`tenant_id`, `id`) ON DELETE CASCADE,
  INDEX `idx_notificaciones_tenant_user_leida` (`tenant_id`, `user_id`, `leida`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Archivos o archivos multimedia asociados a la clínica o a usuarios (Protegido por clave compuesta de tenant)
CREATE TABLE `Archivos` (
  `id` INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  `tenant_id` INT UNSIGNED NOT NULL,
  `user_id` INT UNSIGNED NOT NULL,
  `nombre_archivo` VARCHAR(255) NOT NULL,
  `ruta` VARCHAR(255) NOT NULL,
  `tipo` VARCHAR(50) NOT NULL,
  `tamano` INT UNSIGNED NOT NULL,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT `fk_archivos_tenant` FOREIGN KEY (`tenant_id`) REFERENCES `tenants` (`id`) ON DELETE CASCADE,
  CONSTRAINT `fk_archivos_user` FOREIGN KEY (`tenant_id`, `user_id`) REFERENCES `users` (`tenant_id`, `id`) ON DELETE CASCADE,
  INDEX `idx_archivos_tenant_user` (`tenant_id`, `user_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Auditorías del sistema para rastrear cambios en tablas (Protegido por clave compuesta de tenant)
CREATE TABLE `Auditorias` (
  `id` INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  `tenant_id` INT UNSIGNED NOT NULL,
  `usuario_id` INT UNSIGNED NULL,
  `tabla` VARCHAR(50) NOT NULL,
  `accion` VARCHAR(20) NOT NULL,
  `valor_anterior` JSON NULL,
  `valor_nuevo` JSON NULL,
  `fecha` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT `fk_auditorias_tenant` FOREIGN KEY (`tenant_id`) REFERENCES `tenants` (`id`) ON DELETE CASCADE,
  CONSTRAINT `fk_auditorias_usuario` FOREIGN KEY (`usuario_id`) REFERENCES `users` (`id`) ON DELETE SET NULL,
  INDEX `idx_auditorias_tenant_tabla_fecha` (`tenant_id`, `tabla`, `fecha`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Logs internos del sistema
CREATE TABLE `Logs` (
  `id` INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  `tenant_id` INT UNSIGNED NOT NULL,
  `nivel` VARCHAR(15) NOT NULL,
  `mensaje` TEXT NOT NULL,
  `fecha` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT `fk_logs_tenant` FOREIGN KEY (`tenant_id`) REFERENCES `tenants` (`id`) ON DELETE CASCADE,
  INDEX `idx_logs_tenant_nivel_fecha` (`tenant_id`, `nivel`, `fecha`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Tareas de gestión interna asignadas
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
-- 3. ESTRUCTURA ORGANIZACIONAL (Sucursales, Empleados y Agendas)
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

-- Consultorios (boxes) físicos dentro de cada sucursal (Protegido por clave compuesta de tenant)
CREATE TABLE `Consultorios` (
  `id` INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  `tenant_id` INT UNSIGNED NOT NULL,
  `sucursal_id` INT UNSIGNED NOT NULL,
  `nombre` VARCHAR(50) NOT NULL,
  `descripcion` TEXT NULL,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT `fk_consultorios_tenant` FOREIGN KEY (`tenant_id`) REFERENCES `tenants` (`id`) ON DELETE CASCADE,
  CONSTRAINT `fk_consultorios_sucursal` FOREIGN KEY (`tenant_id`, `sucursal_id`) REFERENCES `Sucursales` (`tenant_id`, `id`) ON DELETE CASCADE,
  UNIQUE KEY `idx_consultorios_tenant_id` (`tenant_id`, `id`),
  INDEX `idx_consultorios_tenant_sucursal` (`tenant_id`, `sucursal_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Empleados registrados en la clínica (Protegido por clave compuesta de tenant)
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

-- Odontólogos especialistas (Protegido por clave compuesta de tenant)
CREATE TABLE `odontologos` (
  `id` INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  `tenant_id` INT UNSIGNED NOT NULL,
  `empleado_id` INT UNSIGNED NOT NULL,
  `cop` VARCHAR(15) NOT NULL UNIQUE,
  `porcentaje_comision` DECIMAL(5,2) NOT NULL DEFAULT 0.00,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT `fk_odontologos_tenant` FOREIGN KEY (`tenant_id`) REFERENCES `tenants` (`id`) ON DELETE CASCADE,
  CONSTRAINT `fk_odontologos_empleado` FOREIGN KEY (`tenant_id`, `empleado_id`) REFERENCES `Empleados` (`tenant_id`, `id`) ON DELETE CASCADE,
  UNIQUE KEY `idx_odontologos_tenant_id` (`tenant_id`, `id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Especialidades clínicas odontológicas (Global)
CREATE TABLE `Especialidades` (
  `id` INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  `nombre` VARCHAR(100) NOT NULL UNIQUE,
  `descripcion` TEXT NULL,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Especialidades de cada odontólogo (Protegido por clave compuesta de tenant)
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

-- Horarios de atención ordinaria de los odontólogos (Protegido por clave compuesta de tenant)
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

-- Fechas y horas bloqueadas para un odontólogo (Protegido por clave compuesta de tenant)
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

-- Agendas personales de usuarios del sistema (Protegido por clave compuesta de tenant)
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
-- 4. PACIENTES E HISTORIAL CLÍNICO
-- ==============================================================================

-- Ficha de datos principales del paciente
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
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT `fk_pacientes_tenant` FOREIGN KEY (`tenant_id`) REFERENCES `tenants` (`id`) ON DELETE CASCADE,
  UNIQUE KEY `idx_tenant_documento` (`tenant_id`, `documento_identidad`),
  UNIQUE KEY `idx_pacientes_tenant_id` (`tenant_id`, `id`),
  INDEX `idx_pacientes_tenant_estado` (`tenant_id`, `estado`),
  INDEX `idx_pacientes_tenant_nombre` (`tenant_id`, `apellido`, `nombre`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Documentación de consentimientos informados (Protegido por clave compuesta de tenant)
CREATE TABLE `Consentimientos` (
  `id` INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  `tenant_id` INT UNSIGNED NOT NULL,
  `paciente_id` INT UNSIGNED NOT NULL,
  `titulo` VARCHAR(150) NOT NULL,
  `descripcion` TEXT NULL,
  `archivo_path` VARCHAR(255) NOT NULL,
  `firmado` TINYINT(1) DEFAULT 0,
  `fecha_firma` DATETIME NULL,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT `fk_consentimientos_tenant` FOREIGN KEY (`tenant_id`) REFERENCES `tenants` (`id`) ON DELETE CASCADE,
  CONSTRAINT `fk_consentimientos_paciente` FOREIGN KEY (`tenant_id`, `paciente_id`) REFERENCES `Pacientes` (`tenant_id`, `id`) ON DELETE CASCADE,
  INDEX `idx_consentimientos_tenant_paciente` (`tenant_id`, `paciente_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Registro de antecedentes clínicos del paciente (Protegido por clave compuesta de tenant)
CREATE TABLE `Antecedentes_medicos` (
  `id` INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  `tenant_id` INT UNSIGNED NOT NULL,
  `paciente_id` INT UNSIGNED NOT NULL,
  `tipo_antecedente` ENUM('Alergia', 'Enfermedad', 'Cirugía', 'Medicamento', 'Otro') NOT NULL,
  `descripcion` TEXT NOT NULL,
  `fecha_registro` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT `fk_antecedentes_tenant` FOREIGN KEY (`tenant_id`) REFERENCES `tenants` (`id`) ON DELETE CASCADE,
  CONSTRAINT `fk_antecedentes_paciente` FOREIGN KEY (`tenant_id`, `paciente_id`) REFERENCES `Pacientes` (`tenant_id`, `id`) ON DELETE CASCADE,
  INDEX `idx_antecedentes_tenant_paciente` (`tenant_id`, `paciente_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Etiquetas de clasificación asignables a pacientes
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

-- Tabla intermedia de asociación entre Pacientes y Etiquetas (Protegido por clave compuesta de tenant)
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

-- Registro resumido del historial clínico cronológico general (Protegido por clave compuesta de tenant)
CREATE TABLE `Historial_clinico` (
  `id` INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  `tenant_id` INT UNSIGNED NOT NULL,
  `paciente_id` INT UNSIGNED NOT NULL,
  `empleado_id` INT UNSIGNED NOT NULL COMMENT 'Empleado que realiza la anotación',
  `motivo_consulta` TEXT NULL,
  `observaciones` TEXT NULL,
  `fecha_registro` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT `fk_historial_tenant` FOREIGN KEY (`tenant_id`) REFERENCES `tenants` (`id`) ON DELETE CASCADE,
  CONSTRAINT `fk_historial_paciente` FOREIGN KEY (`tenant_id`, `paciente_id`) REFERENCES `Pacientes` (`tenant_id`, `id`) ON DELETE CASCADE,
  CONSTRAINT `fk_historial_empleado` FOREIGN KEY (`tenant_id`, `empleado_id`) REFERENCES `Empleados` (`tenant_id`, `id`) ON DELETE RESTRICT,
  INDEX `idx_historial_tenant_paciente` (`tenant_id`, `paciente_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;


-- ==============================================================================
-- 5. CITAS Y CONSULTAS CLÍNICAS
-- ==============================================================================

-- Programación de citas odontológicas (Protegido por clave compuesta de tenant)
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

-- Consultas o atenciones reales ejecutadas (Protegido por clave compuesta de tenant)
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

-- Diagnósticos asociados a una consulta médica (Protegido por clave compuesta de tenant)
CREATE TABLE `Diagnosticos` (
  `id` INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  `tenant_id` INT UNSIGNED NOT NULL,
  `consulta_id` INT UNSIGNED NOT NULL,
  `descripcion` TEXT NOT NULL,
  `codigo_cie10` VARCHAR(10) NULL COMMENT 'Clasificación Internacional de Enfermedades',
  `fecha_diagnostico` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT `fk_diagnosticos_tenant` FOREIGN KEY (`tenant_id`) REFERENCES `tenants` (`id`) ON DELETE CASCADE,
  CONSTRAINT `fk_diagnosticos_consulta` FOREIGN KEY (`tenant_id`, `consulta_id`) REFERENCES `Consultas` (`tenant_id`, `id`) ON DELETE CASCADE,
  INDEX `idx_diagnosticos_tenant` (`tenant_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;


-- ==============================================================================
-- 6. TRATAMIENTOS Y ODONTOGRAMAS
-- ==============================================================================

-- Clasificación o tipos de tratamientos dentales (ej. Preventivos, Cirugías)
CREATE TABLE `Tipo_tratamiento` (
  `id` INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  `tenant_id` INT UNSIGNED NOT NULL,
  `nombre` VARCHAR(100) NOT NULL,
  `descripcion` TEXT NULL,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT `fk_tiptrata_tenant` FOREIGN KEY (`tenant_id`) REFERENCES `tenants` (`id`) ON DELETE CASCADE,
  UNIQUE KEY `idx_tenant_tiptrata` (`tenant_id`, `nombre`),
  UNIQUE KEY `idx_tiptrata_tenant_id` (`tenant_id`, `id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Catálogo de tratamientos dentales disponibles (Protegido por clave compuesta de tenant)
CREATE TABLE `Tratamientos` (
  `id` INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  `tenant_id` INT UNSIGNED NOT NULL,
  `tipo_tratamiento_id` INT UNSIGNED NOT NULL,
  `nombre` VARCHAR(150) NOT NULL,
  `descripcion` TEXT NULL,
  `costo` DECIMAL(10,2) NOT NULL COMMENT 'Costo base en Soles (S/.)',
  `duracion_minutos` INT UNSIGNED NOT NULL DEFAULT 30 COMMENT 'Duración estimada en sillón en minutos',
  `color_hex` VARCHAR(7) DEFAULT '#3B82F6' COMMENT 'Color identificador propio del tratamiento',
  `estado` TINYINT(1) DEFAULT 1,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT `fk_tratamientos_tenant` FOREIGN KEY (`tenant_id`) REFERENCES `tenants` (`id`) ON DELETE CASCADE,
  CONSTRAINT `fk_tratamientos_tipo` FOREIGN KEY (`tenant_id`, `tipo_tratamiento_id`) REFERENCES `Tipo_tratamiento` (`tenant_id`, `id`) ON DELETE RESTRICT,
  UNIQUE KEY `idx_tratamientos_tenant_id` (`tenant_id`, `id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Catálogo estático de las piezas dentales en nomenclatura internacional (Global)
CREATE TABLE `Piezas_dental` (
  `id` INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  `numero` INT NOT NULL UNIQUE COMMENT 'Numeración 11 al 48',
  `nombre` VARCHAR(50) NOT NULL,
  `tipo` ENUM('permanente', 'temporal') DEFAULT 'permanente'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Paleta de colores para gráficos (Global)
CREATE TABLE `Colores` (
  `id` INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  `nombre` VARCHAR(50) NOT NULL UNIQUE,
  `hex` VARCHAR(7) NOT NULL UNIQUE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Estados patológicos o de tratamiento dental (Global, ligado a Colores)
CREATE TABLE `Estado_dental` (
  `id` INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  `nombre` VARCHAR(100) NOT NULL UNIQUE,
  `color_id` INT UNSIGNED NOT NULL,
  CONSTRAINT `fk_estdental_color` FOREIGN KEY (`color_id`) REFERENCES `Colores` (`id`) ON DELETE RESTRICT
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Detalle de los tratamientos indicados o aplicados (Protegido por clave compuesta de tenant)
CREATE TABLE `Tratamientos_detalle` (
  `id` INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  `tenant_id` INT UNSIGNED NOT NULL,
  `consulta_id` INT UNSIGNED NOT NULL,
  `tratamiento_id` INT UNSIGNED NOT NULL,
  `pieza_dental_id` INT UNSIGNED NULL COMMENT 'Nulo si el tratamiento es general',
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

-- Sesiones agendadas de ejecución (Protegido por clave compuesta de tenant)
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

-- Registro de odontogramas del paciente (Protegido por clave compuesta de tenant)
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

-- Detalles anatómicos específicos de cada pieza del odontograma (Protegido por clave compuesta de tenant)
CREATE TABLE `Odontograma_detalles` (
  `id` INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  `tenant_id` INT UNSIGNED NOT NULL,
  `odontograma_id` INT UNSIGNED NOT NULL,
  `pieza_dental_id` INT UNSIGNED NOT NULL,
  `estado_dental_id` INT UNSIGNED NOT NULL,
  `observaciones` TEXT NULL,
  CONSTRAINT `fk_odontogdet_tenant` FOREIGN KEY (`tenant_id`) REFERENCES `tenants` (`id`) ON DELETE CASCADE,
  CONSTRAINT `fk_odontogdet_odontograma` FOREIGN KEY (`tenant_id`, `odontograma_id`) REFERENCES `Odontogramas` (`tenant_id`, `id`) ON DELETE CASCADE,
  CONSTRAINT `fk_odontogdet_pieza` FOREIGN KEY (`pieza_dental_id`) REFERENCES `Piezas_dental` (`id`) ON DELETE RESTRICT,
  CONSTRAINT `fk_odontogdet_estado` FOREIGN KEY (`estado_dental_id`) REFERENCES `Estado_dental` (`id`) ON DELETE RESTRICT,
  INDEX `idx_odontogdet_tenant` (`tenant_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;


-- ==============================================================================
-- 7. PRODUCTOS E INVENTARIO DE LA CLÍNICA
-- ==============================================================================

-- Productos o insumos disponibles
CREATE TABLE `Productos` (
  `id` INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  `tenant_id` INT UNSIGNED NOT NULL,
  `nombre` VARCHAR(150) NOT NULL,
  `descripcion` TEXT NULL,
  `precio_venta` DECIMAL(10,2) NULL COMMENT 'Precio si se vende al paciente directamente',
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT `fk_productos_tenant` FOREIGN KEY (`tenant_id`) REFERENCES `tenants` (`id`) ON DELETE CASCADE,
  UNIQUE KEY `idx_productos_tenant_id` (`tenant_id`, `id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Inventario o control de stock de productos (Protegido por clave compuesta de tenant)
CREATE TABLE `Inventario` (
  `id` INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  `tenant_id` INT UNSIGNED NOT NULL,
  `producto_id` INT UNSIGNED NOT NULL,
  `stock` DECIMAL(10,2) NOT NULL DEFAULT 0.00,
  `stock_minimo` DECIMAL(10,2) DEFAULT 0.00,
  `ubicacion` VARCHAR(100) NULL,
  CONSTRAINT `fk_inventario_tenant` FOREIGN KEY (`tenant_id`) REFERENCES `tenants` (`id`) ON DELETE CASCADE,
  CONSTRAINT `fk_inventario_producto` FOREIGN KEY (`tenant_id`, `producto_id`) REFERENCES `Productos` (`tenant_id`, `id`) ON DELETE CASCADE,
  UNIQUE KEY `idx_inventario_tenant_id` (`tenant_id`, `id`),
  INDEX `idx_inventario_tenant_producto` (`tenant_id`, `producto_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Transacciones o movimientos físicos en inventario (Protegido por clave compuesta de tenant)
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
-- 8. GESTIÓN FINANCIERA (Cajas y Cobros)
-- ==============================================================================

-- Apertura y cierres diarios de cajas (Protegido por clave compuesta de tenant)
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

-- Movimientos financieros específicos de la caja (Protegido por clave compuesta de tenant)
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

-- Pagos reales de tratamientos o consultas (Protegido por clave compuesta de tenant)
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

-- Comprobantes tributarios o internos emitidos por pago (Protegido por clave compuesta de tenant)
CREATE TABLE `Comprobante` (
  `id` INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  `tenant_id` INT UNSIGNED NOT NULL,
  `pago_id` INT UNSIGNED NOT NULL,
  `tipo` ENUM('boleta', 'factura', 'recibo') NOT NULL,
  `serie` VARCHAR(10) NOT NULL,
  `numero` VARCHAR(20) NOT NULL,
  `xml_path` VARCHAR(255) NULL COMMENT 'Ruta de archivo XML de facturación SUNAT',
  `pdf_path` VARCHAR(255) NULL COMMENT 'Ruta al PDF impreso',
  `fecha_emision` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT `fk_comprobante_tenant` FOREIGN KEY (`tenant_id`) REFERENCES `tenants` (`id`) ON DELETE CASCADE,
  CONSTRAINT `fk_comprobante_pago` FOREIGN KEY (`tenant_id`, `pago_id`) REFERENCES `Pagos` (`tenant_id`, `id`) ON DELETE RESTRICT,
  INDEX `idx_comprobante_tenant_fecha` (`tenant_id`, `fecha_emision`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;


-- ==============================================================================
-- INSERCIONES DE DATOS SEMILLA BÁSICOS (Catálogos Generales)
-- ==============================================================================

-- Clínica / Inquilino por defecto
INSERT INTO `tenants` (`id`, `nombre`, `correo`, `estado`) VALUES 
(1, 'Clínica Principal FC', 'contacto@clinicafc.com', 'activo');

-- Métodos de pago base
INSERT INTO `Metodos_pago` (`nombre`) VALUES 
('Efectivo'), 
('Yape'), 
('Plin'), 
('Tarjeta de Crédito'), 
('Tarjeta de Débito'), 
('Transferencia Bancaria');

-- Colores base para odontogramas
INSERT INTO `Colores` (`nombre`, `hex`) VALUES
('Rojo', '#EF4444'),
('Naranja', '#F97316'),
('Gris Oscuro', '#374151'),
('Azul', '#3B82F6'),
('Amarillo', '#FBBF24'),
('Verde', '#10B981');

-- Estados dentales estándar vinculados a colores
INSERT INTO `Estado_dental` (`nombre`, `color_id`) VALUES
('Caries', 1),       -- Rojo
('Fractura', 2),     -- Naranja
('Ausente', 3),      -- Gris Oscuro
('Sellante', 4),     -- Azul
('Corona', 5),       -- Amarillo
('Sano', 6);         -- Verde

-- Catálogo de piezas dentales (FDI World Dental Federation notation)
-- Arcada Superior Derecha (11-18)
INSERT INTO `Piezas_dental` (`numero`, `nombre`, `tipo`) VALUES 
(18, 'Tercer Molar Superior Derecho', 'permanente'),
(17, 'Segundo Molar Superior Derecho', 'permanente'),
(16, 'Primer Molar Superior Derecho', 'permanente'),
(15, 'Segundo Premolar Superior Derecho', 'permanente'),
(14, 'Primer Premolar Superior Derecho', 'permanente'),
(13, 'Canino Superior Derecho', 'permanente'),
(12, 'Incisivo Lateral Superior Derecho', 'permanente'),
(11, 'Incisivo Central Superior Derecho', 'permanente');

-- Arcada Superior Izquierda (21-28)
INSERT INTO `Piezas_dental` (`numero`, `nombre`, `tipo`) VALUES 
(21, 'Incisivo Central Superior Izquierdo', 'permanente'),
(22, 'Incisivo Lateral Superior Izquierdo', 'permanente'),
(23, 'Canino Superior Izquierdo', 'permanente'),
(24, 'Primer Premolar Superior Izquierdo', 'permanente'),
(25, 'Segundo Premolar Superior Izquierdo', 'permanente'),
(26, 'Primer Molar Superior Izquierdo', 'permanente'),
(27, 'Segundo Molar Superior Izquierdo', 'permanente'),
(28, 'Tercer Molar Superior Izquierdo', 'permanente');

-- Arcada Inferior Izquierda (31-38)
INSERT INTO `Piezas_dental` (`numero`, `nombre`, `tipo`) VALUES 
(31, 'Incisivo Central Inferior Izquierdo', 'permanente'),
(32, 'Incisivo Lateral Inferior Izquierdo', 'permanente'),
(33, 'Canino Inferior Izquierdo', 'permanente'),
(34, 'Primer Premolar Inferior Izquierdo', 'permanente'),
(35, 'Segundo Premolar Inferior Izquierdo', 'permanente'),
(36, 'Primer Molar Inferior Izquierdo', 'permanente'),
(37, 'Segundo Molar Inferior Izquierdo', 'permanente'),
(38, 'Tercer Molar Inferior Izquierdo', 'permanente');

-- Arcada Inferior Derecha (41-48)
INSERT INTO `Piezas_dental` (`numero`, `nombre`, `tipo`) VALUES 
(41, 'Incisivo Central Inferior Derecho', 'permanente'),
(42, 'Incisivo Lateral Inferior Derecho', 'permanente'),
(43, 'Canino Inferior Derecho', 'permanente'),
(44, 'Primer Premolar Inferior Derecho', 'permanente'),
(45, 'Segundo Premolar Inferior Derecho', 'permanente'),
(46, 'Primer Molar Inferior Derecho', 'permanente'),
(47, 'Segundo Molar Inferior Derecho', 'permanente'),
(48, 'Tercer Molar Inferior Derecho', 'permanente');

-- Especialidades por defecto
INSERT INTO `Especialidades` (`nombre`, `descripcion`) VALUES
('Odontología General', 'Atención básica, limpiezas y curaciones dentales'),
('Ortodoncia', 'Corrección de la posición de dientes y mandíbula mediante brackets'),
('Endodoncia', 'Tratamientos de conducto y pulpa dental'),
('Odontopediatría', 'Atención especializada para niños y bebés'),
('Rehabilitación Oral', 'Restauraciones estéticas, coronas e implantes complejos'),
('Cirugía Bucal', 'Extracciones complejas, muelas del juicio y patologías quirúrgicas');

-- Roles predefinidos del sistema global
INSERT INTO `Rol_system` (`nombre`, `descripcion`) VALUES
('SysAdmin', 'Administrador total de la plataforma multi-inquilino'),
('Soporte', 'Equipo de atención y soporte técnico');

-- Usuarios administradores globales del sistema por defecto (Contraseña: admin123)
INSERT INTO `system_user` (`rol_system_id`, `nombre`, `correo`, `password`) VALUES
(1, 'José', 'jose@system.com', '$2y$10$AyYtaGrCGrzUyrsrn4XcS.QnwnVJoPIBGzPQ2UNANbIya.WOF69au'),
(1, 'Misari', 'misari@system.com', '$2y$10$AyYtaGrCGrzUyrsrn4XcS.QnwnVJoPIBGzPQ2UNANbIya.WOF69au');

-- Habilitar nuevamente la comprobación de claves foráneas
SET FOREIGN_KEY_CHECKS = 1;
