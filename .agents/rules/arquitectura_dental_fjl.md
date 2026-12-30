# Reglas de Arquitectura y Desarrollo: Dental FJL
<!-- Scope: c:\xampp\htdocs\Dental-FJL -->

## 1. Stack Tecnológico Obligatorio
* **Base de Datos:** PostgreSQL 16+ (Docker o Cloud, soporte nativo JSONB, RLS multi-tenant y codificación UTF-8). Alternativa legacy: MySQL 8.x.
* **Backend:** Java 21 LTS + Spring Boot 3 (Ecosistema `jakarta.*`, Virtual Threads activados, Spring Data JPA, Spring Security con JWT).
* **Frontend:** React + Vite + TypeScript (SPA modular, cliente HTTP seguro con `fetch()` nativo tipado en TypeScript, cero dependencias vulnerables tipo Axios, sistema de Tokens CSS nativos para Modo Oscuro/Claro).

---

## 2. Estilo de Arquitectura: Monolito Modular Pragmático
* El backend se organiza como un **Monolito Modular** por módulos de negocio (Bounded Contexts):
  `auth`, `citas`, `pacientes`, `clinico` (odontograma), `caja`, `inventario`, `reportes`.
* **Cero sobreingeniería:** No crear capas vacías innecesarias para tablas simples.
  * Módulos transaccionales estándar: Flujo directo `Controller ➔ Service ➔ JpaRepository ➔ Entity/DTO`.
  * Módulos con alta lógica de negocio (Odontograma y Caja): Aislar la lógica de dominio y cálculos matemáticos.
* **Aislamiento entre módulos:** Ningún módulo puede acceder directamente a los repositorios o entidades internas de otro módulo; la interacción se realiza a través de servicios públicos o eventos de aplicación en memoria.

---

## 3. Convenciones del Backend (Spring Boot 3 + Java 21)
* **Paquete base:** `com.dentalfjl`
* **Estructura por módulo:**
  ```
  com.dentalfjl.modules.<modulo>/
  ├── controller/       # Endpoints REST (@RestController, @RequestMapping)
  ├── service/          # Lógica de negocio y casos de uso (@Service)
  ├── repository/       # Interfaces Spring Data JPA (@Repository)
  ├── entity/           # Entidades JPA (@Entity, @Table)
  └── dto/              # Java Records para transferir datos inmutables
  ```
* **Imports modernos:** Usar exclusivamente paquetes `jakarta.*` (`jakarta.persistence.*`, `jakarta.validation.*`). Queda prohibido el uso de `javax.*`.
* **Multi-Tenancy:**
  * Toda tabla principal debe incluir la columna `tenant_id VARCHAR(50) NOT NULL` con índice.
  * Todas las consultas deben filtrar por el `tenant_id` activo resuelto desde el token JWT a través de `TenantContext`.

---

## 4. Convenciones del Frontend (React + Vite + TypeScript)
* **Estructura basada en características (*Feature-Based*):**
  ```
  src/modules/<modulo>/
  ├── components/       # Componentes de interfaz JSX pura
  ├── hooks/            # Custom Hooks con la lógica de estado y peticiones (useCitas, usePacientes)
  └── types/            # Interfaces y tipos de TypeScript alineados 1:1 con los DTOs del backend
  ```
* **Separación estricta:** Los componentes JSX solo se encargan del renderizado y eventos; las llamadas a la API y el manejo de datos deben encapsularse en Custom Hooks.
* **Cliente HTTP:** Utilizar siempre el cliente centralizado `api` con `fetch()` nativo, que inyecta automáticamente el token `Bearer` en las cabeceras y gestiona errores HTTP 401 sin dependencias vulnerables de terceros.
* **Diseño visual:** Utilizar el sistema de Tokens CSS definidos en `tokens.css` y `index.css`. No agregar librerías pesadas de CSS sin necesidad; mantener el soporte de Modo Oscuro/Claro mediante el atributo `data-theme`.
* **Funcionalidades en Standby / Ocultas (WhatsApp y SUNAT):**
  * Todo elemento visual, botón de acción, pestaña o configuración asociada a **WhatsApp** y **SUNAT** debe permanecer estrictamente **oculto** en la UI hasta que el usuario decida activarlo.
* **Modelo B2B y Soporte Técnico:**
  * Dental FJL es un ERP SaaS B2B. El cliente es la empresa contratante (clínica dental o profesional titular), nunca el paciente final.
  * El soporte técnico es exclusivamente de la clínica hacia nosotros (Dental FJL) para reportar incidencias del software, infraestructura y bases de datos. Queda estrictamente prohibido incluir soporte a pacientes o perspectivas 'Modo Paciente' en el módulo de Soporte.

---

## 5. Principios de Código e Interacción
* Código directo, legible y enfocado en la rentabilidad y estabilidad del producto SaaS.
* No fragmentar el código en microservicios ni en boilerplate burocrático.
* Priorizar la seguridad en cada endpoint: validar entradas con `@Valid` y asegurar permisos por roles (RBAC).
* **Alcance de "¿Qué agregaste?":** Al responder a consultas sobre qué se agregó o modificó, referirse exclusivamente a la acción inmediata previa, sin recapitular todo el proyecto.
* **Sin pruebas automáticas ni ejecución de build:** Respetar la directiva `"no pruebes nada tu"`; no ejecutar `npm run build`, únicamente avisar al usuario para que él mismo lo ejecute cuando sea necesario.
