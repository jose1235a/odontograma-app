---
name: dental-backend-generator
description: Genera automáticamente el flujo modular en Java 21 + Spring Boot 3 para Dental FJL (Controller ➔ Service ➔ Repository ➔ Entity/DTO) con aislamiento multi-tenant estricto por tenant_id, validaciones Jakarta y transacciones ACID. Úsalo cuando se requiera crear, refactorizar o implementar código backend para módulos como citas, pacientes, clinico, caja, inventario, reportes, buzon, auth o soporte.
---

# ☕ Dental Backend Generator (Java 21 + Spring Boot 3)

Skill especializado para crear la arquitectura backend modular del ERP Odontológico **Dental FJL**, siguiendo estrictamente las directivas de [arquitectura_dental_fjl.md](file:///c:/xampp/htdocs/Dental-FJL/arquitectura_dental_fjl.md) y [AGENTS.md](file:///c:/xampp/htdocs/Dental-FJL/AGENTS.md).

---

## 1. Pautas y Restricciones Obligatorias

1. **Stack Tecnológico:**
   * **Java 21 LTS** (uso de `record`, pattern matching y switch expressions).
   * **Spring Boot 3.x** (usar exclusivamente **`jakarta.*`**, estrictamente prohibido `javax.*`).
   * **Base de Datos:** MySQL 8.x InnoDB (`utf8mb4_unicode_ci`).
2. **Flujo Directo (Cero Sobreingeniería):**
   * `Controller ➔ Service ➔ Repository ➔ Entity/DTO`.
   * Prohibido crear interfaces intermedias para servicios o repositorios simples que solo tienen una implementación.
3. **Multi-Tenancy Obligatorio (`tenant_id`):**
   * Toda tabla, entidad y consulta JPA **debe exigir y filtrar por `tenant_id`**.
   * Ningún endpoint ni query puede consultar datos de otra clínica dental.
4. **Seguridad y Tipado:**
   * DTOs inmutables con Java `record`.
   * Validaciones declarativas con **Jakarta Bean Validation 3.0** (`@NotBlank`, `@NotNull`, `@Size`, `@Positive`).
   * Transacciones ACID con `@Transactional(readOnly = true)` a nivel clase y `@Transactional` para mutaciones.

---

## 2. Ejecución Automatizada vía CLI

Puedes ejecutar el generador integrado directamente desde tu terminal PowerShell en la raíz del proyecto `Dental-FJL`:

```powershell
# Sintaxis general:
node ".agents/skills/dental-backend-generator/scripts/scaffold.js" --module <modulo> --entity <Entidad> [--table <tabla>] [--endpoint <path>]
```

### Ejemplos por Módulo de Negocio:

```powershell
# 1. Módulo de Citas y Agenda Médica
node ".agents/skills/dental-backend-generator/scripts/scaffold.js" --module citas --entity Cita --table Citas --endpoint citas

# 2. Módulo de Expedientes de Pacientes
node ".agents/skills/dental-backend-generator/scripts/scaffold.js" --module pacientes --entity Paciente --table Pacientes --endpoint pacientes

# 3. Módulo de Catálogo de Tratamientos y Aranceles
node ".agents/skills/dental-backend-generator/scripts/scaffold.js" --module clinico --entity Tratamiento --table Tratamientos --endpoint tratamientos

# 4. Módulo de Comprobantes y Facturación en Caja
node ".agents/skills/dental-backend-generator/scripts/scaffold.js" --module caja --entity Comprobante --table Comprobantes --endpoint comprobantes

# 5. Módulo de Insumos y Control de Stock
node ".agents/skills/dental-backend-generator/scripts/scaffold.js" --module inventario --entity Insumo --table Insumos --endpoint insumos

# 6. Módulo de Buzón de Alertas de Sucursales
node ".agents/skills/dental-backend-generator/scripts/scaffold.js" --module buzon --entity AlertaTienda --table Alertas_sucursales --endpoint alertas
```

---

## 3. Estructura de Archivos Generados

Cada ejecución del generador crea automáticamente los 5 componentes dentro de `backend/src/main/java/com/dentalfjl/modules/<modulo>/`:

```
backend/src/main/java/com/dentalfjl/modules/<modulo>/
├── controller/
│   └── <Entidad>Controller.java    # REST API (/api/v1/<endpoint>) con tenant context
├── dto/
│   ├── <Entidad>RequestDTO.java    # Java record con Jakarta Validation (@NotBlank, etc.)
│   └── <Entidad>ResponseDTO.java   # Java record inmutable con método fromEntity()
├── entity/
│   └── <Entidad>.java             # JPA Entity con @Table, tenant_id e índices
├── repository/
│   └── <Entidad>Repository.java   # Spring Data JPA con filtrado por tenantId
└── service/
    └── <Entidad>Service.java      # Lógica de negocio transaccional con control de errores
```

---

## 4. Instrucciones para Asistentes de IA
Cuando el usuario pida *"crea el backend para el módulo X"* o *"genera los controladores y entidades de Y"*:
1. Lee la tabla correspondiente en [database_sync.sql](file:///c:/xampp/htdocs/Dental-FJL/database_sync.sql).
2. Ejecuta el generador `scaffold.js` para crear los 5 archivos base.
3. Ajusta los campos específicos de la entidad y del DTO según las columnas de la tabla SQL.
4. Verifica que no existan advertencias ni imports obsoletos de `javax.*`.

