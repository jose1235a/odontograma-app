# Dental FJL - Directivas del Repositorio (AGENTS.md)

Este repositorio contiene el código del sistema **Dental FJL** (ERP Odontológico SaaS).
Todos los agentes y asistentes deben seguir estrictamente las directivas de arquitectura y desarrollo establecidas.

## 1. Documentos de Referencia Oficiales
* [arquitectura_dental_fjl.md](file:///c:/xampp/htdocs/Dental-FJL/arquitectura_dental_fjl.md): Blueprint de arquitectura directa.
* [.agents/rules/arquitectura_dental_fjl.md](file:///c:/xampp/htdocs/Dental-FJL/.agents/rules/arquitectura_dental_fjl.md): Regla de desarrollo activa.
* [nexora-maqueta.html](file:///c:/xampp/htdocs/Dental-FJL/nexora-maqueta.html): Maqueta interactiva del sistema.
* [database.sql](file:///c:/xampp/htdocs/Dental-FJL/database.sql): Esquema de base de datos MySQL multi-tenant.
* [database_postgres.sql](file:///c:/xampp/htdocs/Dental-FJL/database_postgres.sql): Esquema oficial para PostgreSQL (JSONB, RLS, Identity).

## 2. Pautas Obligatorias de Código
1. **Stack:**
   * Base de Datos: **PostgreSQL 16+ (Docker o Cloud, soporte nativo JSONB y RLS)** / MySQL 8.x legacy
   * Backend: **Java 21 LTS + Spring Boot 3** (usar `jakarta.*`, jamás `javax.*`)
   * Frontend: **React + Vite + TypeScript** (Cliente HTTP: `fetch()` nativo 100% tipado en TypeScript con genéricos `<T>`, prohibido Axios por seguridad).
2. **Arquitectura:**
   * **Monolito Modular:** Organización por carpetas de módulos de negocio (`citas`, `pacientes`, `clinico`, `caja`, `inventario`, `reportes`, `auth`).
   * **Cero sobreingeniería:** No crear capas vacías artificiales para entidades simples. Flujo directo: `Controller ➔ Service ➔ Repository ➔ Entity/DTO`.
   * **Multi-Tenancy:** Toda tabla y consulta debe manejar la columna `tenant_id` para garantizar el aislamiento entre clínicas.
3. **Frontend:**
   * Estructura *Feature-Based* (`src/modules/<modulo>/`).
   * Desacoplar la lógica en Custom Hooks y dejar las vistas como componentes de presentación limpios.
   * Usar el sistema de Tokens CSS nativos para mantener el soporte de Modo Oscuro/Claro instantáneo.
   * Consumo de APIs centralizado en `src/shared/api/apiClient.ts` usando `fetch()` nativo con inyección automática de JWT.
4. **Funcionalidades en Standby / Ocultas (WhatsApp y SUNAT):**
   * Por directiva estricta del usuario, **todo elemento, botón, pestaña, enlace o configuración relacionada a WhatsApp y a SUNAT debe permanecer oculto** en la interfaz de usuario en todo el frontend hasta nuevo aviso, ya que no se utilizarán por el momento.
5. **Alcance B2B del Software y Soporte Técnico:**
   * **Dental FJL es una plataforma SaaS B2B:** Nuestro cliente es la **empresa contratante / clínica dental / odontólogo titular (tenant)**, jamás el paciente final.
   * Los pacientes son atendidos directamente por la clínica. Nosotros no manejamos ni damos soporte a pacientes.
   * **El módulo de Soporte Técnico es exclusivamente de la empresa contratante hacia nosotros (Dental FJL):** Incidencias de software, bugs de la plataforma, bases de datos, copias de seguridad, roles y seguridad. Queda terminantemente prohibido incluir soporte a pacientes, 'Modos Paciente' o recepción de quejas médicas de pacientes en el módulo de Soporte.

## 3. Reglas de Interacción con el Usuario
1. **Alcance de consultas tipo "¿Qué agregaste?":** Cuando el usuario pregunte *"¿qué agregaste?"*, *"¿qué hiciste?"* o *"¿qué modificaste?"*, la respuesta debe limitarse **estricta y exclusivamente a la acción inmediata realizada en el turno anterior a esa orden**, sin resumir todo el historial previo ni el proyecto en general.
2. **Verificación y pruebas bajo control del usuario:** El usuario realiza las pruebas de UI y ejecuta la compilación (`npm run build`) de forma directa y manual. El asistente **no debe ejecutar** `npm run build`; únicamente debe notificarle al usuario para que él mismo lo ejecute cuando los cambios estén listos. No levantar subagentes de navegador, Playwright ni tests automáticos (`"no pruebes nada tu"`).
