# Documento de Arquitectura de Software
## Sistema de Gestión Odontológica (ERP Clínico Dental)

---

## 1. Ficha Técnica del Stack Tecnológico

| Capa | Tecnología Seleccionada | Justificación y Rol en el Sistema |
| :--- | :--- | :--- |
| **Base de Datos** | **MySQL 8.x** | Motor relacional robusto, soporte transaccional ACID estricto (InnoDB), manejo nativo de campos JSON para odontograma y auditoría, soporte multi-tenant mediante aislamiento por `tenant_id`. |
| **Backend** | **Java 21 LTS + Spring Boot 3.3+** | Entorno empresarial de alto rendimiento. Virtual Threads (Project Loom) para concurrencia masiva con bajo consumo de RAM, ecosistema Jakarta EE 10, Spring Security 6 con JWT y Spring Data JPA. |
| **Frontend** | **React 18/19 + Vite + TypeScript** | SPA ultra rápida. Tipado estricto de extremo a extremo, transpilación instantánea con Vite, separación por componentes desacoplados y consumo eficiente de APIs REST. |
| **Estilo Arquitectónico** | **Monolito Modular + Arquitectura Hexagonal** | Organización del sistema en módulos funcionales de negocio (Bounded Contexts) bien delimitados, donde cada módulo implementa internamente el patrón de **Puertos y Adaptadores (Hexagonal)**. |

---

## 2. Visión Arquitectónica General

```
+---------------------------------------------------------------------------------------------------+
|                                  CLIENTE (SPA / NAVEGADOR)                                       |
|                       React + TypeScript + Vite (Tailwind / Vanilla CSS)                         |
+---------------------------------------------------------------------------------------------------+
                                                  │
                                                  │ HTTPS / JSON / JWT (Bearer Token)
                                                  ▼
+---------------------------------------------------------------------------------------------------+
|                          BACKEND: SPRING BOOT 3 (MONOLITO MODULAR)                                 |
|                                                                                                   |
|  [Filtro de Seguridad / Tenant Interceptor] ──> Resuelve TenantContext (ThreadLocal)               |
|                                                                                                   |
|  ┌─────────────────────┐   ┌─────────────────────┐   ┌─────────────────────┐   ┌───────────────┐  |
|  │   MÓDULO CITAS      │   │  MÓDULO PACIENTES   │   │   MÓDULO CLÍNICO    │   │ MÓDULO CAJA   │  |
|  │ (Hexagonal Interno) │   │ (Hexagonal Interno) │   │ (Odontograma/Trat.) │   │   Y PAGOS     │  |
|  └──────────┬──────────┘   └──────────┬──────────┘   └──────────┬──────────┘   └───────┬───────┘  |
|             │                         │                         │                      │          |
|             └─────────────────────────┼─────────────────────────┼──────────────────────┘          |
|                                       ▼                         ▼                                 |
|                             [Spring Application Events (In-Memory Bus)]                           |
|                                       │                                                           |
|                                       ▼ (HikariCP Connection Pool)                                |
+---------------------------------------------------------------------------------------------------+
|                                  BASE DE DATOS RELACIONAL                                         |
|                                    MySQL 8.x (InnoDB)                                             |
+---------------------------------------------------------------------------------------------------+
```

---

## 3. ¿Por qué Monolito Modular?

El **Monolito Modular** combina lo mejor de dos mundos:
1. **La simplicidad operativa del monolito:**
   * Se compila, testea y despliega como un único artefacto ejecutable (`.jar`).
   * No requiere Kubernetes complejo, service meshes ni infraestructura distribuida costosa.
   * Cero latencia de red entre módulos (las llamadas son en memoria JVM).
   * Una sola transacción de base de datos puede abarcar operaciones críticas si se requiere.
2. **La disciplina y aislamiento de los microservicios:**
   * El código está estrictamente dividido en **módulos independientes** de acuerdo con el diseño guiado por el dominio (DDD).
   * Ningún módulo puede tocar directamente las tablas o entidades JPA internas de otro módulo.
   * Si en el futuro la clínica crece a 50 sucursales y se necesita separar el módulo de Facturación o el de Notificaciones a un microservicio independiente, la separación toma horas, no meses, porque las dependencias ya están desacopladas mediante interfaces.

---

## 4. Módulos del Sistema (Bounded Contexts)

El monolito se divide en los siguientes módulos funcionales:

```
com.dentalfc.app/
├── security/           # Autenticación, JWT, roles, resolución de TenantContext
├── shared/             # Value Objects globales, DTOs compartidos, excepciones base
│
├── modulo-pacientes/   # Fichas clínicas, datos personales, antecedentes, consentimientos
├── modulo-citas/       # Agenda, asignación de sillones, control de asistencia, cancelaciones
├── modulo-clinico/     # Odontograma, diagnósticos, procedimientos realizados, evolución
├── modulo-caja/        # Pagos, arqueo de caja, cobranzas, comprobantes (Boletas/Facturas)
├── modulo-inventario/  # Insumos dentales, stock mínimo, alertas de reposición, kardex
├── modulo-reportes/    # Consolidado de métricas, exportación a Excel (.xlsx) y PDF
└── modulo-tenant/      # Gestión de clínicas en SaaS, planes de suscripción y límites
```

### Reglas Estrictas entre Módulos:
1. **Aislamiento de Persistencia:** El `modulo-citas` jamás inyecta el `PacienteJpaRepository` del `modulo-pacientes`. Si citas necesita validar a un paciente, consume la interfaz de servicio público `PacienteQueryApi` expuesta por el módulo de pacientes.
2. **Comunicación Asíncrona desacoplada:** Cuando en el `modulo-clinico` el doctor marca un tratamiento como «Realizado», no llama directamente a caja; en su lugar publica un evento de dominio `TratamientoRealizadoEvent`. El `modulo-caja` escucha este evento y genera automáticamente la cuenta por cobrar en la ficha financiera del paciente.

---

## 5. Arquitectura Hexagonal dentro de Cada Módulo

Cada módulo se organiza internamente en tres capas concéntricas: **Dominio**, **Aplicación** e **Infraestructura** (Puertos y Adaptadores).

```
                      INFRAESTRUCTURA (ADAPTADORES DE ENTRADA)
                                  [ REST Controller ]
                                           │
                                           ▼ (DTO de petición)
                           APLICACIÓN (PUERTOS DE ENTRADA)
                                 [ <<Use Case Interface>> ]
                                           │
                                           ▼
                                 [ Use Case Service Impl ]
                                           │
                          ┌────────────────┴────────────────┐
                          ▼                                 ▼
                  DOMINIO (CORE PURO)            APLICACIÓN (PUERTO SALIDA)
                 [ Entidades de Negocio ]       [ <<Repository Port Interface>> ]
                 [ Reglas de Validación ]                   │
                 [ Value Objects        ]                   ▼
                                                INFRAESTRUCTURA (ADAPTADOR SALIDA)
                                                    [ Spring Data JPA Adapter ]
                                                    [ MySQL Database Driver   ]
```

### 5.1. Capa de Dominio (`domain`)
* **Entidades de Negocio:** Objetos Java puros (`Cita`, `OdontogramaPieza`, `Pago`). No llevan anotaciones de infraestructura web ni controladores.
* **Value Objects (VO):** Objetos inmutables como `Dni`, `PeriodoFecha`, `MontoDinero`.
* **Reglas Invariables:** La lógica que no puede romperse (ejemplo: *«Una cita no puede cancelarse si ya fue marcada como Atendida»*).

### 5.2. Capa de Aplicación (`application`)
* **Puertos de Entrada (Input Ports):** Interfaces Java que declaran los casos de uso disponibles.
  * Ejemplo: `CrearCitaUseCase`, `RegistrarPagoUseCase`, `ExportarReporteSemanalUseCase`.
* **Servicios de Aplicación:** Clases que implementan los casos de uso, coordinan las entidades de dominio y disparan eventos.
* **Puertos de Salida (Output Ports):** Interfaces que declaran lo que la aplicación necesita hacia afuera sin saber quién lo implementará.
  * Ejemplo: `CitaRepositoryPort`, `PdfExporterPort`, `NotificationSenderPort`.

### 5.3. Capa de Infraestructura (`infrastructure`)
* **Adaptadores de Entrada (Driving / Primary Adapters):**
  * `CitaRestController`: Recibe peticiones HTTP POST/GET, valida el cuerpo con `@Valid`, extrae el `TenantContext` y delega la ejecución al puerto de entrada.
* **Adaptadores de Salida (Driven / Secondary Adapters):**
  * `CitaJpaAdapter`: Implementa `CitaRepositoryPort` utilizando Spring Data JPA y la base de datos MySQL.
  * `ExcelExporterAdapter`: Implementa `ReportExporterPort` generando el archivo binario `.xlsx` con Apache POI.
  * `SunatFacturaAdapter`: Implementa el conector de facturación electrónica hacia el servicio web de comprobantes.

### 5.4. Análisis Crítico: ¿Arquitectura Hexagonal, Clean Architecture o Sobreingeniería?

Una pregunta obligada en proyectos de ingeniería de software es: **¿Es esto sobreingeniería?**

#### A. Comparativa: Arquitectura Hexagonal vs. Clean Architecture (Uncle Bob)
Ambas arquitecturas son conceptualmente **hermanas gemelas**:
* **Hexagonal (Alistair Cockburn, 2005):** Divide el sistema en *Dominio*, *Puertos* y *Adaptadores*.
* **Clean Architecture (Robert C. Martin, 2012):** Divide el sistema en *Entidades*, *Casos de Uso*, *Interface Adapters* y *Frameworks*.

| Criterio | Arquitectura Hexagonal | Clean Architecture |
| :--- | :--- | :--- |
| **Punto de Entrada** | *Input / Driving Ports* | *Use Cases / Interactors* |
| **Punto de Salida** | *Output / Driven Ports* | *Gateways* (Interfaces) |
| **Regla de Oro** | La lógica central no conoce la web ni la base de datos | La lógica central no conoce la web ni la base de datos |
| **Riesgo de Sobreingeniería** | **Alto** si se aplica de forma dogmática | **Alto o mayor** (añade Presenters y Models) |

#### B. La Trampa del «Boilerplate Hell» (Sobreingeniería Dogmática)
Si un equipo aplica Hexagonal o Clean Architecture de forma rígida a **todas las tablas**, para un simple mantenimiento de pacientes necesitaría crear 8 archivos:
`Paciente.java` ➔ `CrearPacienteUseCase.java` ➔ `CrearPacienteService.java` ➔ `PacienteRepositoryPort.java` ➔ `PacienteJpaEntity.java` ➔ `PacienteMapper.java` ➔ `PacienteJpaAdapter.java` ➔ `PacienteController.java`.

Esto multiplica el código innecesariamente, agota al equipo y ralentiza la entrega de valor.

#### C. El Criterio del Proyecto: «Clean Architecture Pragmática»
Para este ERP Odontológico adoptamos una **estrategia híbrida y pragmática**:

1. **Módulos con alta lógica de negocio (Odontograma, Presupuestos, Liquidaciones de Caja):**
   * Se aplica **Hexagonal / Clean Architecture completa**: se separan estrictamente las entidades de dominio, los cálculos dentales y las interfaces de los repositorios para garantizar pruebas unitarias aisladas sin depender de MySQL.
2. **Módulos transaccionales estándar / CRUDs (Pacientes, Insumos, Tarifarios, Especialidades):**
   * Se aplica el flujo ágil de Spring Boot 3: `Controller` ➔ `Service` ➔ `SpringDataJpaRepository`.
   * La entidad JPA sirve directamente como modelo de datos, evitando crear mappers y adaptadores redundantes donde no hay lógica matemática o de negocio compleja.

---

## 6. Estructura Detallada de Carpetas del Proyecto

### 6.1. Backend: Java + Spring Boot 3

```
backend/
├── pom.xml
└── src/
    ├── main/
    │   ├── java/com/dentalfc/app/
    │   │   ├── Application.java
    │   │   │
    │   │   ├── security/                              # Infraestructura transversal
    │   │   │   ├── config/SecurityConfig.java
    │   │   │   ├── jwt/JwtAuthenticationFilter.java
    │   │   │   ├── jwt/JwtProvider.java
    │   │   │   └── context/TenantContextHolder.java   # Manejo de multi-tenant en ThreadLocal
    │   │   │
    │   │   ├── shared/                                # Utilidades y contratos comunes
    │   │   │   ├── domain/ValueObject.java
    │   │   │   └── exception/BusinessException.java
    │   │   │
    │   │   └── modules/
    │   │       ├── citas/                             # Bounded Context: Citas
    │   │       │   ├── domain/                        # 1. DOMINIO
    │   │       │   │   ├── model/Cita.java
    │   │       │   │   ├── model/EstadoCita.java
    │   │       │   │   └── exception/CitaHorarioOcupadoException.java
    │   │       │   │
    │   │       │   ├── application/                   # 2. APLICACIÓN
    │   │       │   │   ├── port/
    │   │       │   │   │   ├── in/AgendarCitaUseCase.java
    │   │       │   │   │   ├── in/CancelarCitaUseCase.java
    │   │       │   │   │   ├── out/CitaRepositoryPort.java
    │   │       │   │   │   └── out/NotificacionCitaPort.java
    │   │       │   │   ├── service/AgendarCitaService.java
    │   │       │   │   └── dto/CitaRequestDTO.java
    │   │       │   │
    │   │       │   └── infrastructure/                # 3. INFRAESTRUCTURA
    │   │       │       ├── adapter/
    │   │       │       │   ├── in/web/CitaRestController.java
    │   │       │       │   ├── out/persistence/CitaJpaAdapter.java
    │   │       │       │   ├── out/persistence/SpringDataCitaRepository.java
    │   │       │       │   ├── out/persistence/entity/CitaJpaEntity.java
    │   │       │       │   └── out/messaging/WhatsAppNotificationAdapter.java
    │   │       │       └── mapper/CitaMapper.java
    │   │       │
    │   │       ├── pacientes/                         # Bounded Context: Pacientes
    │   │       ├── clinico/                           # Bounded Context: Odontograma e Historial
    │   │       ├── caja/                              # Bounded Context: Pagos y Caja
    │   │       └── reportes/                          # Bounded Context: Exportación PDF / Excel
    │   │
    │   └── resources/
    │       ├── application.properties
    │       ├── application-prod.properties
    │       └── db/migration/                          # Migraciones de BD con Flyway
    │           ├── V1__init_schema.sql
    │           └── V2__create_indexes.sql
```

### 6.2. Frontend: React + Vite + TypeScript

```
frontend/
├── package.json
├── tsconfig.json
├── vite.config.ts
├── index.html
└── src/
    ├── main.tsx
    ├── App.tsx
    │
    ├── assets/                  # Iconos SVG y logos institucionales
    ├── styles/                  # Variables CSS, diseño HSL, temas claro/oscuro
    │   ├── tokens.css
    │   └── index.css
    │
    ├── shared/                  # Componentes reutilizables de UI
    │   ├── components/
    │   │   ├── ui/Button.tsx
    │   │   ├── ui/Input.tsx
    │   │   ├── ui/Select.tsx
    │   │   ├── ui/Modal.tsx
    │   │   ├── ui/Badge.tsx
    │   │   └── ui/DataTable.tsx
    │   ├── hooks/
    │   │   ├── useAuth.ts
    │   │   └── useToast.ts
    │   ├── api/
    │   │   └── apiClient.ts     # Instancia Axios con interceptor de token JWT
    │   └── types/
    │       └── common.types.ts
    │
    └── modules/                 # Coincide 1:1 con los módulos del Backend
        ├── dashboard/
        │   ├── components/CarouselMetrics.tsx
        │   ├── components/WeeklyBars.tsx
        │   └── components/StockAlertList.tsx
        ├── agenda/
        │   ├── components/AgendaCalendar.tsx
        │   ├── hooks/useAgenda.ts
        │   └── types/cita.types.ts
        ├── pacientes/
        │   ├── components/FichaPaciente.tsx
        │   └── components/PacienteTable.tsx
        ├── odontograma/
        │   ├── components/OdontogramaInteractivo.tsx
        │   └── components/MouthModel.tsx
        ├── caja/
        │   ├── components/MovimientosCaja.tsx
        │   └── components/RegistrarPagoModal.tsx
        └── reportes/
            ├── components/ReportFilters.tsx
            ├── components/ReportDataTable.tsx
            └── services/exportService.ts
```

---

## 7. Flujo End-to-End de una Petición (Ejemplo: Registrar Cobro)

```
[ FRONTEND ]
1. El usuario completa el formulario en el modal y presiona "Guardar Pago".
2. React ejecuta: `apiClient.post('/api/v1/caja/pagos', pagoPayload)`.
   └── El interceptor inyecta en la cabecera: `Authorization: Bearer eyJhbGci...`.

[ BACKEND - INFRAESTRUCTURA DE ENTRADA ]
3. `JwtAuthenticationFilter` intercepta la petición:
   ├── Valida la firma del token criptográfico.
   ├── Extrae el `tenant_id` ("tenant_dental_fc") y el rol ("ROLE_CAJERO").
   └── Setea el `TenantContextHolder.setTenantId("tenant_dental_fc")`.
4. `PagoRestController` recibe la petición:
   ├── Valida campos requeridos con `@Valid PagoRequestDTO`.
   └── Invoca al puerto de entrada: `registrarPagoUseCase.ejecutar(comando)`.

[ BACKEND - APLICACIÓN Y DOMINIO ]
5. `RegistrarPagoService` (Caso de Uso):
   ├── Invoca al dominio: `Pago nuevoPago = Pago.crear(...)` (Aplica reglas de negocio).
   ├── Llama al puerto de salida: `pagoRepositoryPort.guardar(nuevoPago)`.

[ BACKEND - INFRAESTRUCTURA DE SALIDA ]
6. `PagoJpaAdapter` (Adaptador de Persistencia):
   ├── Transforma la entidad de dominio a `PagoJpaEntity` asignando el `tenant_id` del contexto.
   └── Ejecuta `springDataPagoRepository.save(entity)`.
7. `HikariCP` ejecuta en **MySQL**:
   `INSERT INTO pagos (tenant_id, paciente_id, monto, metodo, ...) VALUES ('tenant_dental_fc', 12, 280.00, 'Tarjeta', ...);`

[ RESPUESTA ]
8. El caso de uso publica el evento `PagoRealizadoEvent`.
9. El controlador retorna HTTP `201 Created` con el `PagoResponseDTO`.
10. El frontend recibe la respuesta, cierra el modal y muestra un Toast: *"¡Cobro registrado exitosamente!"*.
```

---

## 8. Estrategia de Base de Datos (MySQL Multi-Tenant)

Para garantizar aislamiento, rendimiento y facilidad de respaldos:
* **Esquema:** Esquema compartido con aislamiento de datos a nivel de fila mediante columna `tenant_id` indexada en todas las tablas del sistema.
* **Seguridad de Consulta:** Hibernate / Spring Data JPA utiliza un filtro global `@FilterDef(name = "tenantFilter")` que inyecta automáticamente `WHERE tenant_id = :currentTenant` en cada `SELECT`, `UPDATE` o `DELETE`, imposibilitando que una clínica acceda a los registros de otra.
* **Integridad de Datos:**
  * Motores de almacenamiento: **InnoDB** obligatorio con claves foráneas activadas (`FOREIGN KEY`).
  * Índices compuestos: `(tenant_id, fecha)` en tablas de alto volumen (`citas`, `pagos`, `auditoria`).

---

## 9. Seguridad y Protección contra Ataques Web

| Vector de Amenaza | Mecanismo de Defensa Implementado |
| :--- | :--- |
| **Inyección SQL** | Spring Data JPA y Hibernate con sentencias preparadas parametrizadas obligatorias. Prohibición estricta de concatenación de strings en queries SQL. |
| **XSS (Cross-Site Scripting)** | React escapa el contenido por defecto en JSX. Validación estricta con `@Pattern` y saneamiento HTML en los DTOs de entrada. Cabeceras `Content-Security-Policy`. |
| **CSRF** | Aplicación stateless desacoplada usando tokens JWT almacenados en cookies seguras `HttpOnly` con flag `SameSite=Strict`. |
| **Fuerza Bruta en Login** | Rate Limiting mediante Bucket4j en el endpoint `/api/v1/auth/login` (máximo 5 intentos por minuto por IP). |
| **Acceso no autorizado (IDOR)** | Todas las consultas validan pertenencia: `repository.findByIdAndTenantId(id, currentTenant)`. Si un usuario intenta consultar una ficha con un ID que no pertenece a su tenant, el sistema retorna `404 Not Found`. |
| **Auditoría Forense** | Registro inmutable de cada acción en la tabla `auditoria_sistema`: Usuario, Rol, Acción, Módulo, IP y User-Agent del navegador. |

---

## 10. Guía de Ejecución y Despliegue Local

1. **Base de Datos:**
   * Iniciar MySQL en XAMPP o Docker en el puerto estándar `3306`.
   * Crear la base de datos: `CREATE DATABASE dental_erp CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;`.
2. **Backend (Spring Boot 3):**
   * Configurar credenciales en `src/main/resources/application.properties`.
   * Compilar y ejecutar: `./mvnw spring-boot:run` o ejecutar `Application.java` en IntelliJ IDEA / VS Code.
   * La API estará disponible en `http://localhost:8080/api/v1`.
3. **Frontend (React + Vite):**
   * Instalar paquetes: `npm install`.
   * Levantar servidor de desarrollo: `npm run dev`.
   * La interfaz interactiva abrirá en `http://localhost:5173`.

---

## 11. Arquitectura Detallada del Frontend (React + Vite + TypeScript)

Para mantener coherencia con el backend y evitar sobrecargar el navegador, la capa visual implementa una **Arquitectura Modular basada en Características (Feature-Based Architecture)** con separación estricta entre presentación y lógica.

### 11.1. Principios de Diseño en el Frontend

1. **Alineación 1:1 con el Backend:** Cada módulo de negocio del backend (`pacientes`, `citas`, `clinico`, `caja`, `reportes`) tiene su carpeta equivalente en `src/modules/` en React.
2. **Cero sobreingeniería en el cliente:** Se descarta la implementación de Clean Architecture dogmática en React (evitando UseCases o Repositories en el navegador que solo añaden capas vacías alrededor de `fetch`/`axios`).
3. **Patrón Custom Hook + Componentes de Presentación:** Los componentes visuales solo renderizan JSX y reciben eventos. Toda la lógica de llamadas HTTP, estados de carga y transformación de datos vive en un Custom Hook específico.

```
+─────────────────────────────────────────────────────────────+
|                     VISTA / COMPONENTE JSX                  |
|                 (Solo presentación visual y UI)             |
|                                                             |
|   function AgendaView() {                                   |
|     const { citas, loading, error, agendar } = useAgenda(); |
|     return <AgendaGrid data={citas} onNew={agendar} />;     |
|   }                                                         |
+──────────────────────────────┬──────────────────────────────+
                               │ Invoca
                               ▼
+─────────────────────────────────────────────────────────────+
|                 CUSTOM HOOK DE LA CARACTERÍSTICA            |
|              (Lógica, Estados React, Validaciones)          |
|                                                             |
|   function useAgenda() {                                    |
|     const [citas, setCitas] = useState<CitaDTO[]>([]);      |
|     // consume apiClient con JWT interceptor                |
|     return { citas, loading, error, agendar };              |
|   }                                                         |
+──────────────────────────────┬──────────────────────────────+
                               │ Petición HTTP
                               ▼
+─────────────────────────────────────────────────────────────+
|               CLIENTE HTTP CENTRALIZADO (Axios)             |
|   - Inyección automática de cabecera: Authorization Bearer  |
|   - Manejo unificado de errores (401 Unauthorized, 403)     |
|   - Detección de caída de conexión / alertas Toast          |
+─────────────────────────────────────────────────────────────+
```

---

### 11.2. Estrategia de Manejo de Estado (State Management)

En lugar de utilizar librerías sobredimensionadas como Redux clásico (con decenas de reducers y actions), el sistema clasifica el estado en dos naturalezas:

| Naturaleza del Estado | ¿Qué datos maneja? | Solución Técnica | Justificación |
| :--- | :--- | :--- | :--- |
| **Server State (Estado del Servidor)** | Pacientes, historial de citas, odontograma, movimientos de caja. | **TanStack Query (React Query)** o Custom Hooks con Axios. | Datos que pertenecen a MySQL. Maneja automáticamente caché en memoria, reintentos en fallas y refresco al cambiar de pestaña. |
| **Client State (Estado Global de UI)** | Usuario autenticado, token JWT, rol activo, tenant actual, modo oscuro/claro. | **Zustand** o **React Context API**. | Pesa apenas 1 KB, no requiere configuración compleja y es accesible desde cualquier componente sin prop-drilling. |
| **Local State (Estado de Componente)** | Valores de un formulario, si un modal está abierto/cerrado, filtro de búsqueda. | `useState()` y `useReducer()` nativos de React. | Estado efímero que no le interesa al resto de la aplicación. |

---

### 11.3. Sistema de Diseño Visual y Tokens CSS

Para garantizar una apariencia premium, carga instantánea y mantenimiento sencillo:
* **Variables CSS (Design Tokens):** La paleta cromática, radios de borde, tipografías y espaciados se definen como variables CSS nativas (`tokens.css`).
* **Soporte Nativo de Dark / Light Mode:** Se controla mediante el atributo `data-theme="dark|light"` en la etiqueta `<html>`, evitando repintados costosos o librerías pesadas de CSS-in-JS.
* **Tipografía Profesional:** Integración de Google Fonts moderna (Inter / Roboto) con jerarquía visual estricta para uso médico.
* **Componentes UI Reutilizables:** Botones con estados de carga (`Button`), campos con validación (`Input`), diálogos accesibles (`Modal`) y tablas con paginación (`DataTable`).

---

### 11.4. Type-Safety de Extremo a Extremo (TypeScript)

Los contratos de datos del frontend replican con exactitud los DTOs y enumeraciones de Java 21:

```typescript
// src/modules/citas/types/cita.types.ts
export type EstadoCita = 'Programada' | 'Confirmada' | 'Atendida' | 'Cancelada';

export interface CitaDTO {
  id: number;
  fecha: string;        // Formato ISO: YYYY-MM-DD
  hora: string;         // HH:mm
  pacienteId: number;
  pacienteNombre: string;
  profesionalId: string;
  profesionalNombre: string;
  motivo: string;
  estado: EstadoCita;
  costo: number;
}

export type CrearCitaPayload = Omit<CitaDTO, 'id' | 'estado'>;
```

---

### 11.5. Justificación de Negocio y Rentabilidad (Visión Producto Propio / SaaS)

Tratándose de un **software comercial propio**, la prioridad técnica no es seguir teorías académicas ciegas, sino maximizar la **velocidad de lanzamiento al mercado (Time-to-Market)**, minimizar los **costos operativos mensuales** y garantizar un sistema que no falle cuando una clínica esté atendiendo pacientes en vivo:

1. **Velocidad de Desarrollo (Time-to-Market):**
   * Al evitar la sobreingeniería de 8 archivos por tabla, el desarrollo del MVP y de cada nueva funcionalidad (ej. módulo de facturación o WhatsApp) toma **la mitad del tiempo**.
   * Menos código boilerplate significa **menos bugs que depurar** a las 2:00 AM cuando una clínica reporte una incidencia.

2. **Costos Mínimos de Infraestructura Cloud:**
   * Al ser un **Monolito Modular** y una **SPA estática en React**, no necesitas clusters caros de Kubernetes ni 8 microservicios consumiendo 1 GB de RAM cada uno.
   * Con un único servidor VPS de **$10 a $20 USD/mes** (ej. Hetzner, DigitalOcean o AWS Lightsail) con 4 GB de RAM, puedes correr el contenedor de **Spring Boot 3 + MySQL** y atender cómodamente a más de **30 a 50 clínicas dentales simultáneas** con miles de citas diarias.
   * El frontend de React + Vite se compila en archivos estáticos (`dist/`) que pueden servirse gratis o por centavos en Cloudflare Pages, Nginx o Netlify.

3. **Facilidad de Mantenimiento por un Equipo Reducido:**
   * La estructura modular por características (*Feature-Based*) permite que un solo desarrollador o un equipo pequeño entienda cualquier módulo en minutos sin perderse en capas abstractas vacías.
   * Todo el flujo de datos es predecible: `React Hook ➔ REST Controller ➔ Service ➔ Repository ➔ MySQL`.

4. **Escalabilidad Real y Futura:**
   * Si en 2 años el producto tiene 500 clínicas y el módulo de facturación electrónica o el de reportes pesados requiere servidores independientes, la separación a un microservicio específico es limpia e inmediata porque los módulos ya están desacoplados a nivel de código.


