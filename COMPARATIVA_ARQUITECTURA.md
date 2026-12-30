# COMPARATIVA EXHAUSTIVA DE ARQUITECTURA TECNOLÓGICA: BACKEND, FRONTEND Y BASE DE DATOS
**Proyecto:** Dental FC — ERP Clínico Odontológico SaaS Multi-Inquilino  
**Fecha:** Octubre 2026  
**Documento Técnico de Evaluación, Comparativa de Arquitecturas y Diseño de Ingeniería**

---

## 1. Contexto y Requerimientos Críticos del Sistema

Para evaluar y diseñar la arquitectura con rigor de ingeniería, es imprescindible mapear los **desafíos no negociables** de la plataforma:

1. **Odontograma Interactivo SVG**: Mapeo anatómico en norma FDI (32 dientes permanentes, 20 temporales). Cada diente posee 5 caras anatómicas independientes (Vestibular, Lingual/Palatina, Mesial, Distal, Oclusal) más afecciones de pieza completa (coronas, endodoncias, implantes, extracciones). Requiere eventos de clic por cara, cambio instantáneo de color sin parpadeo y vinculación en tiempo real a tarifas.
2. **Aislamiento Multi-Tenant Estricto**: Esquema compartido donde múltiples clínicas residen en la misma base de datos. Ninguna clínica bajo ninguna circunstancia puede ver, actualizar o borrar datos de otra clínica (`tenant_id`).
3. **Transaccionalidad Financiera y de Stock (ACID)**: Apertura, arqueo y cierre de turnos de caja diaria. Emisión de pagos fraccionados, vinculación a planes de tratamiento y control de inventario de insumos clínicos con descuento automático.
4. **Historias Clínicas y Documentación Legal**: Anamnesis completa, antecedentes médicos, consentimiento informado con captura de firma digitalizada sobre pantalla táctil y exportación a PDF para impresión legal.
5. **Trazabilidad y Auditoría Continua**: Registro en formato JSON de valores anteriores y nuevos (`valor_anterior`, `valor_nuevo`) ante cualquier mutación de datos clínicos.

---

## 2. COMPARATIVA DE PATRONES Y ESTILOS DE ARQUITECTURA DE SOFTWARE

No existe una "arquitectura perfecta universal"; cada estilo arquitectónico resuelve un problema a costa de introducir otras complejidades. A continuación se comparan los patrones fundamentales de la industria contrastados con las necesidades de **Dental FC**:

---

### 2.1 Estilos de Distribución del Sistema: Monolito Modular vs. Microservicios vs. Serverless

| Criterio Evaluado | **Monolito Modular (Recomendado 🥇)** | **Microservicios (Microservices)** | **Serverless / FaaS (Lambdas)** |
| :--- | :--- | :--- | :--- |
| **Definición y Topología** | Un solo artefacto desplegable (`.jar` o `.dll`), pero con módulos desacoplados internamente (`Pacientes`, `Odontograma`, `Caja`, `Citas`). | 5 a 10 servicios independientes con bases de datos separadas comunicados por red (HTTP/gRPC/Kafka). | Cada endpoint REST es una función efímera que se levanta bajo demanda en la nube y se apaga. |
| **Transaccionalidad ACID** | **Nativa y Perfecta**: Si al guardar un odontograma se descuentan insumos de stock y se genera deuda en caja, una sola transacción `@Transactional` en MySQL garantiza consistencia absoluta. | **Extremadamente Compleja**: Requiere transacciones distribuidas (*Two-Phase Commit* o patrón *Saga* con compensaciones asíncronas). Alto riesgo de inconsistencia financiera. | **Muy Difícil**: Difícil de coordinar transacciones que crucen múltiples tablas con bloqueos pesimistas. |
| **Latencia en Odontograma** | **Mínima (Sub-milisegundo interna)**: Las llamadas entre el módulo de Odontograma y Pacientes ocurren en memoria RAM del mismo proceso. | **Penalizada por Red**: Cada acción hace 3 o 4 saltos de red HTTP entre microservicios, sumando 40-150 ms de latencia acumulada. | **Problema de Cold Start**: Si la función estaba inactiva, tarda de 2 a 5 segundos en levantar el runtime y conectar con MySQL. |
| **Pool de Conexiones a BD** | **Excelente**: Mantiene un pool permanente (**HikariCP**) con 20 conexiones calientes siempre abiertas. | Cada microservicio mantiene su propio pool, multiplicando las conexiones a MySQL. | **Agotamiento de Conexiones**: Cada invocación concurrente abre conexiones y satura el `max_connections` de MySQL rápidamente. |
| **Costo Operativo y Servidor** | **Mínimo**: Corre en un solo servidor VPS económico ($6 - $12 / mes). | **Muy Alto**: Requiere cluster Kubernetes, API Gateway, Service Mesh y monitoreo distribuido ($100 - $300 / mes mínimo). | Económico en tráfico bajo, pero impredecible y costoso con tráfico médico continuo de 8 horas diarias. |
| **Complejidad de Despliegue** | **Trivial**: CI/CD compila un binario y reinicia un servicio `systemd` o contenedor Docker. | Muy Alta: Orquestación de múltiples pipelines, versionado de contratos y service discovery. | Media: Despliegue con Serverless Framework / Terraform. |

> **Veredicto para Dental FC:** **Monolito Modular**. Provee toda la velocidad, transacciones atómicas de caja e inventario, latencia mínima en el odontograma y un costo de infraestructura accesible, evitando la pesadilla de mantener infraestructura de microservicios para un equipo pequeño.

---

### 2.2 Estrategias de Aislamiento Multi-Tenant en la Base de Datos

El diseño de base de datos multi-inquilino define cómo se protegen los datos de una clínica frente a otra:

```
MODELO 1: Esquema Compartido         MODELO 2: Esquemas Separados        MODELO 3: Base de Datos Separada
(Tu database.sql actual)            (Schema-per-tenant)                 (Database-per-tenant)

┌────────────────────────────┐      ┌────────────────────────────┐      ┌─────────────┐ ┌─────────────┐
│   Base de Datos Única      │      │    Base de Datos Única     │      │ BD Clínica A│ │ BD Clínica B│
│ ┌────────────────────────┐ │      │ ┌────────────┐┌───────────┐│      │ (Instancia  │ │ (Instancia  │
│ │ Tabla Pacientes        │ │      │ │Esquema Cl A││Esquema ClB││      │  Dedicada)  │ │  Dedicada)  │
│ │ tenant_id=1 (Clínica A)│ │      │ │ Pacientes  ││ Pacientes ││      └─────────────┘ └─────────────┘
│ │ tenant_id=2 (Clínica B)│ │      │ └────────────┘└───────────┘│
│ └────────────────────────┘ │      └────────────────────────────┘
└────────────────────────────┘
```

| Criterio Técnico | **1. Esquema Compartido (`tenant_id`)**<br>*(Tu diseño actual en `database.sql`)* | **2. Esquemas Separados (Schema-per-tenant)** | **3. Base de Datos Separada (DB-per-tenant)** |
| :--- | :--- | :--- | :--- |
| **Costo de Hardware** | **El más bajo**: 1 sola base de datos, 1 solo pool de memoria en `innodb_buffer_pool`. | Medio: Crece la cantidad de tablas abiertas en memoria de MySQL. | **Exorbitante**: Múltiples servidores o instancias de bases de datos corriendo 24/7. |
| **Gestión de Migraciones DDL** | **Instantánea**: Un `ALTER TABLE` actualiza la estructura para todas las clínicas en 1 segundo. | **Compleja**: Si tienes 200 clínicas, debes ejecutar el script DDL 200 veces. Si una falla, la BD queda desfasada. | **Muy Compleja**: Orquestación masiva de migraciones en cientos de servidores. |
| **Aislamiento y Seguridad** | Depende del backend: El ORM debe inyectar `WHERE tenant_id = ?` forzosamente en cada consulta. | Alto: Aislamiento a nivel de esquema en el motor de base de datos. | **Máximo**: Separación física total de discos y servidores. |
| **Backups Individuales por Clínica** | Requiere exportar filas filtradas (`mysqldump ... WHERE tenant_id = ?`). | Fácil: `mysqldump clinica_mendoza`. | **Trivial**: Respaldo completo de la base de datos de esa clínica específica. |
| **Reportes Globales de SysAdmin SaaS**| **Directo e inmediato**: Un `SELECT COUNT(*) FROM Pacientes` da métricas globales del negocio en 1 ms. | Lento: Requiere hacer uniones dinámicas cruzando cientos de esquemas. | Casi inviable sin un Data Warehouse centralizado con ETLs. |

> **Veredicto para Dental FC:** **Esquema Compartido (Shared Database, Shared Schema)**. Es la arquitectura estándar de los grandes SaaS modernos (como Salesforce o Slack). Es la que ya implementaste en [`database.sql`](file:///c:/xampp/htdocs/Dental-FJL/database.sql) con claves compuestas. La seguridad se garantiza con **Hibernate `@TenantId`** en Java o **`HasQueryFilter`** en C#.

---

### 2.3 Patrones Internos de Código Backend: N-Capas vs. Clean Architecture vs. CQRS

| Criterio | **Arquitectura en 3 Capas (N-Tier Tradicional)** | **Clean Architecture / Hexagonal (Recomendada 🥇)** | **CQRS + Event Sourcing** |
| :--- | :--- | :--- | :--- |
| **Estructura** | Controller → Service → Repository → BD | Dominio Central → Puertos (Interfaces) → Adaptadores (Infraestructura) | Separación estricta de Comandos (Escritura) y Queries (Lectura) + Bitácora de Eventos |
| **Independencia Tecnológica** | Acoplada al ORM (JPA o EF Core) en todas las capas. | **Total**: Las reglas clínicas y el cálculo del odontograma no dependen de la base de datos ni de la web. | Totalmente desacoplada, con dos modelos de datos diferentes. |
| **Complejidad de Código** | Muy baja: Muy fácil de implementar y entender. | Media: Requiere interfaces, DTOs de dominio y mapeadores limpios. | **Muy Alta**: Requiere bus de eventos, sincronización eventual y doble lógica de modelos. |
| **Riesgo de Deuda Técnica** | Alto: Los Services tienden a convertirse en clases gigantescas ("God Classes") de 2,000 líneas. | **Muy Bajo**: Cada caso de uso tiene una responsabilidad única bien delimitada. | Bajo en código, pero alto en infraestructura. |
| **Adecuación para Dental FC** | Aceptable para prototipos rápidos, pero se desordena con 40 tablas. | **Ideal**: Permite que las reglas médicas del odontograma y los planes de tratamiento estén protegidos y testeados unitariamente sin levantar bases de datos. | **Sobredimensionado**: Event Sourcing para una clínica dental es excesivo y dificulta consultas relacionales simples. |

---

### 2.4 Patrones de Frontend y Comunicación: SPA vs. SSR vs. Monolito Híbrido

| Criterio | **SPA Desacoplada (React + Vite) 🥇** | **SSR / Hydration (Next.js / Nuxt)** | **Monolito Híbrido (Inertia.js con React)** |
| :--- | :--- | :--- | :--- |
| **Renderizado del Odontograma SVG** | **Instantáneo en cliente**: El navegador manipula el DOM del SVG a 60 FPS sin consultar al servidor por cada clic en una cara dental. | Complejo: Errores frecuentes de *Hydration Mismatch* cuando el servidor genera un SVG y el cliente intenta re-hidratarlo. | Bueno en cliente, pero acoplado al ciclo de vida del backend. |
| **Costo y Facilidad de Despliegue** | **Costo $0 o mínimo**: Son archivos estáticos (`.html`, `.js`, `.css`) alojados en Cloudflare Pages, S3 o Nginx. | Requiere un servidor Node.js corriendo 24/7 en el backend solo para renderizar HTML. | Requiere que el backend sea obligatoriamente PHP (Laravel) o Ruby (Rails). |
| **Reutilización de API** | **100% Reutilizable**: La misma API REST sirve para la web, para una futura app móvil en Flutter/React Native o lectores de huella biométrica. | Las Server Actions de Next.js están fuertemente acopladas a la web de Next.js. | No hay API REST pública; los controladores devuelven props internas para la vista web. |
| **SEO Público** | Nulo (detrás de login). No afecta a un ERP privado. | Excelente para blogs y e-commerce públicos. | Nulo (detrás de login). |

---

### 2.5 Protocolos de Comunicación API: REST vs. GraphQL vs. gRPC vs. WebSockets

| Protocolo | Mecanismo | Cuándo Usarlo en Dental FC | Cuándo NO Usarlo |
| :--- | :--- | :--- | :--- |
| **RESTful JSON (Recomendado 🥇)** | HTTP/2 con métodos estándar (GET, POST, PUT, DELETE) y payloads JSON tipados. | **Para el 95% del sistema**: Fichas de pacientes, tratamientos, odontograma, caja, reportes y autenticación. Universal y fácil de cachear. | Cuando se requiere comunicación bidireccional continua en tiempo real de milisegundos. |
| **WebSockets (STOMP / SignalR)** | Conexión TCP dúplex permanente y abierta entre cliente y servidor. | **Para eventos en tiempo real específicos**: Alerta instantánea en recepción cuando un doctor llama a un paciente a box, o actualización de la agenda compartida. | Para formularios CRUD tradicionales (sobrecarga innecesaria del servidor mantener sockets abiertos para todo). |
| **GraphQL** | Lenguaje de consulta donde el cliente pide exactamente qué campos quiere en un solo endpoint. | Útil en sistemas con cientos de pantallas móviles diferentes. | **No recomendado aquí**: Agrega complejidad innecesaria en caché, seguridad de inquilino difícil de controlar y riesgo de consultas recursivas pesadas que tumben MySQL. |
| **gRPC (Protocol Buffers)** | Protocolo binario ultrarrápido sobre HTTP/2 de Google. | Comunicación interna entre microservicios de backend. | Directamente desde el navegador web (soporte limitado vía `grpc-web`). |

---

## 3. DISEÑO ARQUITECTÓNICO RECOMENDADO PARA DENTAL FC (BLUEPRINT TÉCNICO)

Integrando las mejores conclusiones técnicas (Monolito Modular + Esquema Compartido + Clean Architecture + SPA Desacoplada con REST), este es el plano de arquitectura exacto para implementar:

### 3.1 Diagrama de Contenedores y Flujo Global (C4 Container Level)

```
┌────────────────────────────────────────────────────────────────────────┐
│                        DISPOSITIVOS DE USUARIO                         │
│   (Laptop Odontólogo, PC de Recepción, Tablet para Consentimientos)    │
└───────────────────────────────────┬────────────────────────────────────┘
                                    │ HTTPS (TLS 1.3)
                                    ▼
┌────────────────────────────────────────────────────────────────────────┐
│                        REVERSE PROXY / GATEWAY                         │
│                    (Nginx / Cloudflare WAF)                            │
│  • Terminación SSL/TLS                                                 │
│  • Rate Limiting (Protección contra fuerza bruta y bots)               │
│  • Cabeceras de seguridad (HSTS, CSP, X-Frame-Options: DENY)           │
│  • Compresión estática Brotli / Gzip                                   │
└───────────────┬────────────────────────────────────────┬───────────────┘
                │ / (Archivos estáticos)                 │ /api/v1/* (Peticiones REST)
                ▼                                        ▼
┌────────────────────────────────┐     ┌─────────────────────────────────┐
│     FRONTEND (SPA React)       │     │       BACKEND API SERVER        │
│    (Empaquetado con Vite)      │     │    (Java 21 o C# .NET 8)        │
│ • Componentes Odontograma SVG  │     │ • Filtro de Seguridad JWT       │
│ • Formularios Ficha Clínica    │     │ • Contexto de Inquilino Tenant  │
│ • Módulo de Caja y Agenda      │     │ • Servicios de Dominio Clínico  │
│ • Estado local y caché cliente │     │ • Control Transaccional ACID    │
└────────────────────────────────┘     └────────────────┬────────────────┘
                                                        │
                                                        ▼ Pool HikariCP / DbPool
                                       ┌─────────────────────────────────┐
                                       │      BASE DE DATOS RELACIONAL   │
                                       │       (MySQL 8 / InnoDB)        │
                                       │ • 40+ tablas relacionales       │
                                       │ • Aislamiento por tenant_id     │
                                       │ • Columnas JSON de Auditorías   │
                                       └─────────────────────────────────┘
```

---

### 3.2 Pipeline de Aislamiento Multi-Tenant (Seguridad Estricta de Inquilino)

Dado que la base de datos utiliza un **esquema compartido** con claves compuestas (`tenant_id`, `id`), la seguridad de inquilino se garantiza a nivel de tubería (*pipeline*) en el backend:

```
[ Petición HTTP ] 
       │ (Header: Authorization: Bearer <JWT>)
       ▼
┌────────────────────────────────────────────────────────────────────────┐
│ 1. FILTRO DE AUTENTICACIÓN (JwtAuthenticationFilter)                  │
│    • Valida firma criptográfica y expiración del token JWT             │
│    • Extrae: user_id, roles y tenant_id                                │
└───────────────────────────────────┬────────────────────────────────────┘
                                    ▼
┌────────────────────────────────────────────────────────────────────────┐
│ 2. RESOLVEDOR DE CONTEXTO (TenantContextHolder)                        │
│    • Almacena el tenant_id en memoria segura por hilo (ThreadLocal)    │
│    • Garantiza que ningún otro hilo concurrente lea datos cruzados     │
└───────────────────────────────────┬────────────────────────────────────┘
                                    ▼
┌────────────────────────────────────────────────────────────────────────┐
│ 3. CAPA DE PERSISTENCIA / ORM                                          │
│    • Java: Hibernate 6 intercepta la consulta con @TenantId            │
│    • C#: Entity Framework Core aplica HasQueryFilter(tenant_id)        │
│    • Resultado: Se inyecta forzosamente "WHERE tenant_id = ?"          │
└───────────────────────────────────┬────────────────────────────────────┘
                                    ▼
┌────────────────────────────────────────────────────────────────────────┐
│ 4. BASE DE DATOS (MySQL)                                               │
│    • Ejecuta la consulta filtrada de forma atómica y segura            │
└────────────────────────────────────────────────────────────────────────┘
```

---

### 3.3 Arquitectura por Capas del Backend (Clean Architecture / Hexagonal)

Para evitar que la lógica clínica se mezcle con los controladores HTTP o con las consultas directas de base de datos, el backend se organiza en 4 capas estrictas:

```
                  ┌────────────────────────────────────────┐
                  │ 1. CAPA DE PRESENTACIÓN (Controllers)  │
                  │    • Controladores REST API            │
                  │    • DTOs (Request / Response)         │
                  │    • Validación de campos (@Valid)     │
                  └───────────────────┬────────────────────┘
                                      │ Invoca
                                      ▼
                  ┌────────────────────────────────────────┐
                  │ 2. CAPA DE APLICACIÓN (Services)       │
                  │    • Casos de uso de negocio           │
                  │    • Delimitación transaccional        │
                  │      (@Transactional)                  │
                  │    • Auditoría de cambios              │
                  └───────────────────┬────────────────────┘
                                      │ Implementa
                                      ▼
                  ┌────────────────────────────────────────┐
                  │ 3. CAPA DE DOMINIO (Modelos / Entidades)│
                  │    • Entidades JPA / EF Core           │
                  │    • Reglas clínicas y restricciones   │
                  │    • Excepciones de negocio            │
                  └───────────────────┬────────────────────┘
                                      │ Persiste
                                      ▼
                  ┌────────────────────────────────────────┐
                  │ 4. CAPA DE INFRAESTRUCTURA             │
                  │    • Repositorios SQL / Hibernate      │
                  │    • Generadores de PDF (Historias)    │
                  │    • Facturación Electrónica SUNAT XML │
                  └────────────────────────────────────────┘
```

---

### 3.4 Arquitectura del Frontend (React + Vite)

El frontend está estructurado en módulos atómicos para garantizar que el renderizado de gráficos no afecte la velocidad de la interfaz:

```
frontend/src/
├── app/
│   ├── router/            # Rutas protegidas por rol (Admin, Odontólogo, Caja)
│   └── providers/         # Tema (Dark/Light), AuthProvider, QueryClientProvider
│
├── modules/
│   ├── odontograma/       # Componentes del Odontograma interactivo
│   │   ├── components/    # ToothPiece, ToothFace, DentalArch, AdultView, ChildView
│   │   ├── hooks/         # useOdontogramaState (Manejo de caras y piezas en memoria)
│   │   └── types/         # Tipos FDI (11-48, 51-85) y condiciones ('caries', etc.)
│   │
│   ├── historia-clinica/  # Anamnesis, consentimientos con canvas de firma, evolución
│   ├── agenda/            # Calendario semanal, vista diaria por doctor y box
│   ├── caja/              # Aperturas, cobros en tiempo real, arqueos diarios
│   └── pacientes/         # Listado con filtros, fichas y tarjetas
│
├── shared/
│   ├── ui/                # Botones, Modales, Inputs, Badges basados en tu maqueta
│   ├── styles/            # Tokens CSS nativos (:root, variables de color y tipografía)
│   └── api/               # Cliente HTTP Axios configurado con interceptores de Token
```

---

### 3.5 Flujo Transaccional de Datos (Del Clic en Odontograma a Caja y Auditoría)

```
[ Doctor hace clic en cara Oclusal (Pieza 16) - Marca Caries ]
                           │
                           ▼
[ React: Actualiza estado local instantáneo sin lag (Virtual DOM) ]
                           │
                           ▼
[ Click en "Guardar y Presupuestar Tratamiento" ]
                           │
                           ▼
[ Petición POST /api/v1/consultas/120/tratamientos ]
                           │
                           ▼
[ Backend: Abre Transacción ACID (@Transactional) ]
  ├── 1. Inserta en `Tratamientos_detalle` (Costo aplicado S/ 150.00)
  ├── 2. Actualiza `Odontograma_detalles` (Pieza 16, Oclusal = Caries)
  ├── 3. Registra en `Auditorias` (JSON con valor anterior y nuevo)
  └── 4. Realiza COMMIT en MySQL
                           │
                           ▼
[ Caja: La recepcionista ve el saldo pendiente actualizado en tiempo real ]
```

---

## 4. COMPARATIVA DE LENGUAJES Y FRAMEWORKS DE BACKEND

---

### 4.1 Java 21 (Spring Boot 3 / Hibernate 6)

#### Arquitectura Interna
Ejecuta sobre la Máquina Virtual de Java (JVM). A partir de Java 21, introduce **Virtual Threads (Project Loom)**, cambiando el modelo tradicional de un hilo pesado del sistema operativo por petición hacia hilos virtuales administrados en espacio de usuario. En la capa de datos, utiliza Hibernate 6 con Spring Data JPA sobre el pool de conexiones de alto rendimiento **HikariCP**.

#### Puntos Fuertes (Fortalezas)
* **Concurrencia de hilos virtuales (Loom)**: Capacidad para suspender y reanudar hilos virtuales durante operaciones de E/S de base de datos sin bloquear hilos reales del sistema operativo. Miles de consultas concurrentes pueden ejecutarse simultáneamente sin saturar la CPU.
* **Aislamiento Multi-Tenant Nativo en ORM**: Hibernate 6 implementa `@TenantId`. La cláusula `AND tenant_id = ?` se inyecta directamente en el AST (Árbol de Sintaxis Abstracta) de las consultas SQL, eliminando el riesgo de olvido humano en repositorios.
* **Ecosistema Enterprise y Regulatorio**: Estándar consolidado en el sector médico y bancario en Latinoamérica. Posee soporte completo y maduro para firma digital de XML (XAdES-BES para comprobantes electrónicos SUNAT) y generación de reportes clínicos pesados mediante motores como **JasperReports** u OpenPDF.
* **Transaccionalidad y Consistencia**: La anotación `@Transactional` ofrece soporte robusto para niveles de aislamiento ACID (`READ_COMMITTED`, `SERIALIZABLE`), rollback declarativo ante excepciones y gestión de transacciones distribuidas.
* **Seguridad (Spring Security)**: Control de acceso basado en roles y permisos (RBAC) a nivel de método (`@PreAuthorize`), integración nativa con JWT, OAuth2 y filtros por inquilino (`TenantFilter`).

#### Puntos Débiles (Debilidades)
* **Huella de memoria RAM elevada**: El arranque base de la JVM con Spring Boot 3 requiere entre 350 MB y 650 MB de memoria en reposo debido al Metaspace y carga de clases. No es adecuado para servidores VPS ultra económicos de 512 MB.
* **Verboidad y Código Ceremonial**: Requiere estructurar múltiples capas de abstracción para cada entidad (Entity, DTO de entrada, DTO de salida, Mapper/MapStruct, Repository, Service, Controller).
* **Tiempo de compilación y arranque (Cold Start)**: Tarda entre 3 y 8 segundos en iniciar en entornos locales comparado con entornos dinámicos.

---

### 4.2 C# (.NET 8 / 9 — ASP.NET Core / Entity Framework Core)

#### Arquitectura Interna
Ejecuta sobre el Common Language Runtime (CLR) multiplataforma. Su servidor web interno, **Kestrel**, interactúa directamente con APIs nativas del kernel del SO (`IOCP` en Windows, `epoll` en Linux). Utiliza máquinas de estados asíncronas optimizadas (`async`/`await`), asignaciones en el stack con `ValueTask` y manejo de buffers sin copias intermedias con `System.IO.Pipelines`.

#### Puntos Fuertes (Fortalezas)
* **Rendimiento de E/S y Rendimiento Bruto**: En benchmarks independientes (*TechEmpower*), ASP.NET Core se sitúa en los primeros lugares a nivel mundial entre frameworks empresariales, superando a Java en procesamiento de peticiones por segundo y latencia mínima.
* **El mejor filtro Multi-Tenant del mercado (`HasQueryFilter`)**: Entity Framework Core permite definir en una sola línea del `DbContext`:
  ```csharp
  modelBuilder.Entity<Paciente>().HasQueryFilter(p => p.TenantId == _tenantService.GetTenantId());
  ```
  Esto aplica el filtro de forma obligatoria y global a todos los `SELECT`, `UPDATE` y `DELETE` generados por cualquier consulta LINQ en todo el proyecto.
* **Consumo de memoria muy contenido**: Inicia con 90 MB a 180 MB de RAM, consumiendo aproximadamente un 60% menos de recursos que Java bajo la misma carga de trabajo.
* **Ergonomía de lenguaje**: C# moderno incluye características de alta productividad como *Records*, *Pattern Matching*, generadores de código en compilación (*Source Generators*) y serialización JSON sin reflexión con `System.Text.Json`.

#### Puntos Débiles (Debilidades)
* **Ecosistema de Facturación Local en Perú**: Existen menos librerías comunitarias de código abierto para facturación electrónica directa con SUNAT que en PHP o Java, por lo que a menudo se recurre a wrappers de APIs intermedias (Nubefact, Facturador) o implementación manual de la firma XAdES sobre `System.Security.Cryptography.Xml`.
* **Percepción de Dependencia de Microsoft**: Aunque .NET es totalmente de código abierto, multiplataforma y corre nativamente en Linux/Docker, algunos equipos prefieren tecnologías ajenas al paraguas corporativo de Microsoft.

---

### 4.3 PHP (Laravel 11 / Symfony)

#### Arquitectura Interna
Modelo tradicional **Shared-Nothing** ejecutado a través de PHP-FPM o Apache. Cada petición HTTP se aísla en un proceso independiente que se crea, carga el framework, ejecuta la lógica, retorna la respuesta y destruye la memoria inmediatamente.

#### Puntos Fuertes (Fortalezas)
* **Ecosistema Peruano de Facturación (SUNAT)**: El 90% de las librerías de código abierto para emitir comprobantes de pago electrónicos en Perú (*Greenter*, *See*, etc.) están desarrolladas en PHP. La curva para firmar XML y consultar el CDR con SUNAT es la más baja de todas.
* **Velocidad de scaffolding**: Con Laravel Eloquent y sus paquetes comunitarios (`spatie/laravel-multitenancy`), se pueden levantar CRUDs y reglas de negocio con una rapidez inigualable.
* **Despliegue y Hosting**: Funciona de forma transparente en el entorno actual de XAMPP y en cualquier servidor compartido económico de bajo costo.

#### Puntos Débiles (Debilidades)
* **Concurrencia de E/S Bloqueante y Latencia Secuencial**: Al ser mono-hilo por petición, si la carga de un paciente requiere consultar 4 tablas distintas (datos personales, odontograma, citas pendientes y saldo en caja), estas consultas deben ejecutarse una detrás de otra de manera estrictamente secuencial, sumando la latencia acumulada de cada una.
* **Sin estado residente en memoria**: No puede mantener pools de conexiones permanentes ultra rápidos ni cachés de catálogos estáticos en memoria RAM del proceso entre peticiones.

---

### 4.4 Python (FastAPI / Django)

#### Arquitectura Interna
Ejecuta sobre el intérprete CPython. Posee el **GIL (Global Interpreter Lock)** que restringe la ejecución de código a un solo hilo de CPU simultáneo por proceso. FastAPI utiliza `asyncio` y el servidor ASGI *Uvicorn* para E/S no bloqueante cooperativa.

#### Puntos Fuertes (Fortalezas)
* **Capacidades de Inteligencia Artificial**: Si el sistema en el futuro planea incorporar análisis automatizado de radiografías dentales por visión artificial (detección de caries con modelos PyTorch o TensorFlow), Python es el entorno natural para ello.
* **Rapidez de prototipado**: Sintaxis limpia, altamente legible y documentación automática inmediata con Swagger en FastAPI.

#### Puntos Débiles (Debilidades)
* **Bajo rendimiento en transacciones y carga concurrente**: En benchmarks de procesamiento transaccional de bases de datos, Python queda muy por detrás de Java y C#.
* **Concurrencia limitada por el GIL**: Operaciones que consumen CPU dentro del backend pueden bloquear o ralentizar el bucle de eventos. Para escalar, obliga a levantar múltiples procesos pesados (*Gunicorn workers*), multiplicando el consumo de memoria RAM.

---

## 5. COMPARATIVA DE TECNOLOGÍAS DE FRONTEND

---

### 5.1 React (con TypeScript y Vite)

#### Arquitectura de Renderizado
Implementa una arquitectura basada en **Virtual DOM** gestionada por el algoritmo de reconciliación **React Fiber**. Modela la interfaz mediante un árbol de componentes funcionales e inmutables, donde los cambios de estado disparan ciclos de diffing optimizados.

#### Puntos Fuertes (Fortalezas)
* **Idoneidad para el Odontograma SVG**: Permite descomponer la dentadura en componentes atómicos (`DentalArch`, `ToothPiece`, `ToothFace`). Al utilizar `React.memo`, cuando el usuario marca una caries en la cara Oclusal del diente 16, **únicamente el polígono de esa cara se actualiza**, ignorando por completo los demás 31 dientes y evitando parpadeos visuales en el navegador.
* **Seguridad de Tipos con TypeScript**: Permite declarar tipos algebraicos exactos para las coordenadas dentales, piezas (11 a 85 en norma FDI) y condiciones clínicas (`caries`, `obturacion`, `sellante`, `fractura`).
* **Ecosistema de Componentes Especializados**: Dispone de la mayor colección de componentes ya probados para este nicho:
  * Firmas digitales sobre lienzo táctil para consentimientos (`react-signature-canvas`).
  * Impresión directa de recetas y fichas clínicas en PDF (`react-to-print`).
  * Agendas y calendarios profesionales con vista semanal y por doctor (`@fullcalendar/react`).
* **Compilación Instantánea**: Con **Vite**, el servidor de desarrollo local arranca en menos de 300 ms mediante módulos ES nativos (`ESM`), sin empaquetado previo.

#### Puntos Débiles (Debilidades)
* **Gestión de Renders Innecesarios si no hay disciplina**: Si el desarrollador no cuida las referencias de funciones y estados (`useCallback`, `useMemo`), un cambio en un formulario puede provocar el re-renderizado accidental de tablas grandes o del SVG completo.
* **Arquitectura No Opinionada**: React es una librería de interfaz, no un framework completo. Obliga a seleccionar y configurar por separado el enrutador (`react-router`), el cliente HTTP (`axios` o `tanstack-query`) y la gestión de estado (`zustand`).

---

### 5.2 Vue 3 (con TypeScript y Vite)

#### Arquitectura de Renderizado
Utiliza un sistema de **Reactividad granular basada en Proxies de ES6**. A diferencia de React, Vue realiza un rastreo de dependencias (*dependency tracking*) en tiempo de compilación y ejecución, actualizando exactamente los nodos del DOM vinculados a la variable modificada.

#### Puntos Fuertes (Fortalezas)
* **Rendimiento Reactivo en Gráficos SVG**: Dado que no compara árboles virtuales completos, la reactividad de Vue al hacer clic en los polígonos del odontograma es extremadamente rápida y no requiere configurar `memo` manual.
* **Sintaxis de Archivo Único (Single File Components - SFC)**: Permite agrupar `<template>`, `<script setup lang="ts">` y `<style scoped>` en un solo archivo `.vue`.
* **Curva de Aprendizaje Suave**: Muy intuitivo y menos propenso a errores de closures o dependencias desfasadas en hooks comparado con React.

#### Puntos Débiles (Debilidades)
* **Ecosistema Clínico más Reducido**: Existen menos librerías especializadas y mantenidas activamente para canvas de firmas digitales o visores médicos en comparación con el ecosistema de React.

---

### 5.3 Angular (v17 / v18+)

#### Arquitectura de Renderizado
Framework monolítico completo con baterías incluidas. Utiliza detección de cambios tradicional mediante `Zone.js` y, en versiones recientes, su nuevo sistema reactivo de **Signals**.

#### Puntos Fuertes (Fortalezas)
* **Estandarización Total**: Enrutamiento, formularios, inyección de dependencias y peticiones HTTP vienen incluidos y soportados oficialmente por Google.
* **Formularios Reactivos Robustos (`ReactiveFormsModule`)**: El sistema de formularios reactivos más potente del mercado para validaciones cruzadas complejas.

#### Puntos Débiles (Debilidades)
* **Complejidad y Curva de Entrada Elevada**: Requiere dominar conceptos avanzados de Inyección de Dependencias, Módulos/Standalone, Observables con RxJS y decoradores.
* **Rigidez con SVGs dinámicos**: La manipulación de polígonos SVG con atributos dinámicos (`points`, `viewBox`) en plantillas Angular es más engorrosa y requiere sintaxis de enlaces de atributos específicos (`[attr.points]`).

---

### 5.4 Svelte / SvelteKit

#### Arquitectura de Renderizado
**No utiliza Virtual DOM**. Svelte traslada el trabajo al momento de la compilación: compila los componentes a código JavaScript imperativo diminuto que actualiza directamente los nodos del navegador.

#### Puntos Fuertes (Fortalezas)
* **Rendimiento Puro y Cero Sobrecarga**: Al no tener Virtual DOM, es el framework con menor uso de memoria en el navegador.
* **Tamaño de descarga mínimo**: Las aplicaciones pesan una fracción de sus contrapartes en React o Angular.

#### Puntos Débiles (Debilidades)
* **Ecosistema Muy Pequeño**: La disponibilidad de librerías de terceros (calendarios profesionales, exportación de historias clínicas a PDF) es mínima.

---

### 5.5 Blazor (C# WebAssembly / Server)

#### Arquitectura de Renderizado
Permite escribir interfaces de usuario interactivas utilizando **C# y Razor Components** en lugar de JavaScript mediante compilación a WebAssembly (WASM).

#### Puntos Fuertes (Fortalezas)
* **Cero JavaScript**: Todo el sistema (Frontend y Backend) se escribe en C#, compartiendo exactamente los mismos modelos de clases y validaciones.

#### Puntos Débiles (Debilidades)
* **Carga Inicial Excesivamente Pesada (Blazor WASM)**: El usuario debe descargar entre 8 MB y 18 MB de archivos binarios (`.dll` y runtime WebAssembly) en la primera visita.
* **Latencia de Red en Conexiones Inestables (Blazor Server)**: Cada clic del odontograma viaja por WebSockets; si la conexión del consultorio parpadea, la interfaz se congela.

---

## 6. COMPARATIVA DE MOTORES DE BASE DE DATOS

---

### 6.1 MySQL 8 / MariaDB (El Motor Actual en XAMPP)

#### Puntos Fuertes (Fortalezas)
* **Compatibilidad Inmediata**: Es el motor en el que ya está escrito y optimizado tu archivo [`database.sql`](file:///c:/xampp/htdocs/Dental-FJL/database.sql). No requiere migración ni ajustes de tipos de datos.
* **Soporte de Índices Compuestos y Claves Foráneas**: En [`database.sql`](file:///c:/xampp/htdocs/Dental-FJL/database.sql) existen restricciones compuestas como `fk_odontogdet_odontograma FOREIGN KEY (tenant_id, odontograma_id) REFERENCES Odontogramas(tenant_id, id)`. InnoDB maneja estas restricciones con alta velocidad.
* **Campos JSON Nativos**: Soporte nativo para el tipo `JSON` (utilizado en la tabla `Auditorias` para `valor_anterior` y `valor_nuevo`), permitiendo búsquedas directas con `JSON_EXTRACT`.

#### Puntos Débiles (Debilidades)
* **Carece de RLS (Row-Level Security) Nativo**: MySQL no posee una política de seguridad nativa en el motor para aislar filas por inquilino automáticamente. La protección del `tenant_id` **debe ser garantizada por la aplicación backend** (Spring Boot o ASP.NET Core).

---

### 6.2 PostgreSQL 16+

#### Puntos Fuertes (Fortalezas)
* **Row-Level Security (RLS) Nativo**: Permite crear políticas de seguridad dentro de la propia base de datos (`CREATE POLICY tenant_isolation ...`). Incluso si un atacante ejecuta una inyección SQL sin filtrar, el motor solo devuelve registros de la clínica actual.
* **JSONB con Índices GIN**: Almacena documentos JSON pre-analizados en formato binario con índices invertidos, acelerando la búsqueda en auditorías complejas.

#### Puntos Débiles (Debilidades)
* **Costo de Migración**: Requiere adaptar la sintaxis de [`database.sql`](file:///c:/xampp/htdocs/Dental-FJL/database.sql) (`TINYINT(1)` a `BOOLEAN`, sintaxis de claves compuestas y tipos ENUM).

---

### 6.3 MongoDB (NoSQL Documental)

#### Puntos Fuertes (Fortalezas)
* **Modelo Flexible para el Odontograma**: Guarda un odontograma como un documento JSON anidado que contenga directamente las 32 piezas y sus caras.

#### Puntos Débiles (Debilidades)
* **Inadecuado para Transacciones de Caja y Cobros**: Las transacciones multi-documento en MongoDB penalizan el rendimiento. No existen claves foráneas que impidan borrar registros con dependencias críticas de facturación e inventario.

---

## 7. ANÁLISIS DE SEGURIDAD, BLINDAJE CONTRA HACKERS Y CUMPLIMIENTO

A continuación se desglosan los principales vectores de ataque reales de hackers contra la aplicación web y cómo responde cada tecnología:

---

### 7.1 Ataques de Fuerza Bruta, Credential Stuffing y Bots de Login

* **El Vector de Ataque:** Bots automatizados lanzan millones de combinaciones de correos y contraseñas filtradas contra `/api/auth/login` para vulnerar cuentas de administradores (`system_user`).
* **Defensas por Tecnología:**
  * **C# (.NET 8):** Incluye **Rate Limiting nativo** a nivel de middleware (`Microsoft.AspNetCore.RateLimiting`). Permite limitar peticiones por IP, por tenant o por usuario (ej. máximo 5 intentos fallidos por minuto) directamente en memoria o con Redis sin librerías externas.
  * **Java (Spring Boot):** No trae rate limiting nativo en el starter web básico; requiere integrar librerías como **Bucket4j** con Hazelcast/Redis o delegar la protección a un WAF externo (Cloudflare).
  * **PHP (Laravel):** Incluye el middleware `throttle:api` basado en caché (Redis/Memcached) de fábrica.

---

### 7.2 Subida Maliciosa de Archivos y Ejecución Remota de Código (RCE / Webshells)

Tu base de datos incluye la tabla `Archivos` (para radiografías, fotos clínicas y documentos):
* **El Vector de Ataque:** Un hacker sube un archivo malicioso disfrazado de radiografía (`shell.php`, `backdoor.jsp` o `exploit.aspx`). Si el servidor almacena el archivo en una carpeta pública accesible por navegador (ej. `c:\xampp\htdocs\uploads\shell.php`), el atacante visita esa URL y **toma el control total del servidor (Remote Code Execution - RCE)**.
* **Blindaje Requerido:**
  1. **Almacenamiento Fuera de la Raíz Web:** Prohibido guardar archivos en `htdocs` o carpetas públicas servidas por Apache.
  2. **Renombrado Criptográfico a UUID:** El archivo debe guardarse en disco como `b4a2-4a11-8e99.bin` y nunca con su nombre original.
  3. **Verificación de Magic Bytes:** Leer los primeros 512 bytes del archivo para confirmar la cabecera real de imagen (PNG: `89 50 4E 47`, JPEG: `FF D8 FF`) y descartar ejecutables renombrados.
  4. **Entrega Segura:** Servir los archivos exclusivamente a través de streams autenticados con verificación de `tenant_id` o URLs prefirmadas de S3.

---

### 7.3 Fuga de Archivos Sensibles y Código Fuente (`.env`, Git, Stacktraces)

* **El Peligro de PHP en XAMPP:**
  * Si el servidor Apache apunta al directorio raíz del proyecto (`c:\xampp\htdocs\Dental-FJL\`) en lugar de apuntar a una carpeta pública aislada (`/public`), **cualquier persona en internet puede descargar el archivo `.env` simplemente escribiendo `http://tusitio.com/.env` en el navegador**, exponiendo las contraseñas de MySQL de todas las clínicas.
* **Ventaja de Java y C#:**
  * **Compilación en Binarios Cerrados:** Tanto Java (`.jar`) como C# (`.dll` compilada) no exponen código fuente ni scripts en texto plano en el directorio raíz.
  * **Ocultamiento de Firmas del Servidor:** En Kestrel (.NET) y Spring Boot (Tomcat embebido), se desactivan fácilmente los encabezados `Server` y `X-Powered-By`. En caso de error 500, los controladores globales devuelven solo un JSON genérico sin exponer el stacktrace de la base de datos.

---

### 7.4 Fuga de Datos entre Inquilinos (Vulnerabilidad BOLA / IDOR — OWASP API #1)

* **El Riesgo:** Un atacante intercepta peticiones y cambia los identificadores numéricos: `GET /api/v1/pacientes/100` -> `101`, `102`... Si el backend no valida la clínica propietaria, descarga los historiales de todas las clínicas.
* **Respuesta en C# (.NET 8):**
  * `HasQueryFilter` de Entity Framework Core se aplica a nivel de compilación del árbol de expresiones SQL:
    ```csharp
    modelBuilder.Entity<Paciente>().HasQueryFilter(p => p.TenantId == _tenantService.GetTenantId());
    ```
  * **Nivel de Blindaje:** **Inviolable a nivel de infraestructura**. El parámetro `tenant_id` se inyecta siempre en el SQL final.
* **Respuesta en Java (Spring Boot 3 / Hibernate 6):**
  * Hibernate `@TenantId` inyecta automáticamente el filtro en el AST de SQL. Se refuerza con `@PreAuthorize` en la capa de servicios.
  * **Nivel de Blindaje:** **Muy Alto**.
* **Respuesta en PHP (Laravel 11):**
  * Depende de paquetes comunitarios o de implementar *Global Scopes* manuales en los modelos de Eloquent.
  * **Nivel de Blindaje:** **Medio-Alto**, pero vulnerable si se usan consultas directas con `DB::table()`.

---

### 7.5 Inyecciones (SQLi, XSS en Odontograma SVG y Clickjacking)

* **Inyección SQL (Sqlmap):** En Java (JPA/Hibernate) y C# (EF Core), todas las consultas se compilan mediante sentencias parametrizadas (*Prepared Statements*), haciendo imposible la inyección SQL.
* **Inyección XSS en Odontograma SVG:** React convierte todo dato dinámico dentro de JSX en texto plano seguro (`textContent`), neutralizando scripts inyectados en nombres o diagnósticos.
* **Clickjacking:** Se neutraliza enviando las cabeceras HTTP:
  * `X-Frame-Options: DENY`
  * `Content-Security-Policy: frame-ancestors 'none';`

---

### 7.6 Falsificación y Secuestro de Tokens JWT

* Usar firmas asimétricas **RSA (RS256)** con clave pública y privada.
* Almacenar el token en **Cookies `HttpOnly`, `Secure` y `SameSite=Strict`**, impidiendo que scripts maliciosos de JavaScript puedan robarlo mediante XSS.

---

### 7.7 Seguridad de la Cadena de Suministro (Dependencias Externas)

* **Java (Maven Central):** Exige firmas PGP criptográficas obligatorias a los autores para publicar paquetes. Riesgo de malware prácticamente nulo.
* **C# (NuGet):** Paquetes firmados y validados con el catálogo central de Microsoft.
* **PHP (Packagist):** Supervisión comunitaria con historial moderado de vulnerabilidades en paquetes antiguos.

---

### 7.8 Cumplimiento Legal de Datos de Salud (Ley 29733 Perú / HIPAA)

* **Cifrado en Reposo (At-Rest):** Los campos de antecedentes médicos (`alergias`, `enfermedades`, `medicamentos` de la tabla `Pacientes`) se cifran con **AES-256** mediante *Attribute Converters* (Java) o *Value Converters* (C#) antes de guardarse en el disco de MySQL.
* **Firma Digital de Consentimientos (`Consentimientos`):** La firma capturada en pantalla táctil se estampa en el PDF del consentimiento junto con su hash SHA-256 criptográfico para garantizar no repudio legal.

---

### 7.9 Matriz de Resistencia contra Vectores de Ataque de Hackers por Stack

| Vector de Ataque del Hacker | **Java 21 (Spring Boot 3)** | **C# (.NET 8)** | **PHP (Laravel 11)** | **Python (FastAPI)** |
| :--- | :--- | :--- | :--- | :--- |
| **Robo de datos entre clínicas (BOLA/IDOR)** | Blindado en AST (`@TenantId`) | **Máximo** (`HasQueryFilter` global) | Vulnerable si se omite el Scope | Manual en SQLAlchemy |
| **Subida de Webshells (RCE)** | Seguro (JVM no ejecuta scripts) | Seguro (Kestrel no ejecuta scripts) | **Peligro Alto** si está en `htdocs` | Seguro |
| **Fuga de Credenciales (`.env` / Código)** | Seguro (Binario `.jar`) | Seguro (Binario `.dll`) | **Peligro Alto** en Apache sin vhost | Seguro con proxy |
| **Fuerza Bruta a Login** | Requiere librerías (Bucket4j) | **Nativo** (`RateLimiter`) | **Nativo** (`throttle:api`) | Requiere middleware |
| **Inyección SQL (Sqlmap)** | Inmune con JPA / Prepared Stmt | Inmune con LINQ / Prepared Stmt | Inmune con Eloquent | Inmune con SQLAlchemy |
| **XSS en Odontograma SVG** | Neutralizado por React | Neutralizado por React | Vulnerable en Blade | Neutralizado por React |
| **Infección por Dependencias Maliciosas** | **Mínimo riesgo** (Maven PGP estricto) | **Bajo riesgo** (NuGet firmado) | Riesgo Moderado | Riesgo Alto en PyPI |

---

## 8. TABLA COMPARATIVA CONSOLIDADA: STACKS COMPLETOS RECOMENDADOS

| Criterio Evaluado | **Opción 1: Estándar Corporativo**<br>React + Java 21 (Spring Boot 3) + MySQL | **Opción 2: Máxima Eficiencia / Rendimiento**<br>React + C# (.NET 8) + MySQL | **Opción 3: Despliegue Rápido Tradicional**<br>React + PHP (Laravel 11) + MySQL |
| :--- | :--- | :--- | :--- |
| **Frontend** | React 18/19 + TypeScript (Vite) | React 18/19 + TypeScript (Vite) | React 18/19 + TypeScript (Vite) |
| **Backend** | Java 21 (Spring Boot 3) | C# (.NET 8 / ASP.NET Core) | PHP 8.3 (Laravel 11) |
| **Base de Datos** | MySQL 8 (Aprovecha tu `database.sql`) | MySQL 8 (Aprovecha tu `database.sql`) | MySQL 8 (Aprovecha tu `database.sql`) |
| **Nivel de Seguridad Multi-Tenant** | **Muy Alto** (Filtro en AST de Hibernate) | **Máximo** (Filtro global LINQ no evadible) | **Medio-Alto** (Depende de Global Scopes) |
| **Manejo del Odontograma SVG** | Sobresaliente (Componentes atómicos) | Sobresaliente (Componentes atómicos) | Sobresaliente (Componentes atómicos) |
| **Concurrencia de Hilos** | Hilos Virtuales (Project Loom) | ThreadPool Asíncrono no bloqueante | Mono-hilo secuencial por petición |
| **Consumo de Servidor (RAM)** | Alto (~500 MB - 1 GB RAM) | Bajo-Medio (~150 MB - 300 MB RAM) | Bajo por req (0 persistente) |
| **Seguridad de Dependencias** | Excelente (Verificación GPG en Maven) | Muy Alta (NuGet firmado) | Moderada (Packagist) |
| **Costo Mínimo de Servidor** | VPS de $10 - $12 / mes (2 GB RAM) | VPS de $5 - $6 / mes (1 GB RAM) | VPS de $4 - $5 / mes (1 GB RAM) |
| **Compatibilidad con tu Maqueta Actual** | Inmediata (Tokens CSS compatibles) | Inmediata (Tokens CSS compatibles) | Inmediata (Tokens CSS compatibles) |
| **Perfil Ideal del Proyecto** | Clínicas medianas/grandes, inversores corporativos que exigen estándares institucionales de banca y salud. | Máxima robustez, rendimiento y seguridad médica con costos de servidor mínimos y código moderno. | Proyectos que buscan aprovechar al máximo el entorno XAMPP y librerías comunitarias locales de SUNAT. |

---

## 9. SÍNTESIS FINAL Y RECOMENDACIÓN TÉCNICA

1. **Frontend:**  
   **React con TypeScript y Vite** es la elección indiscutible. El Odontograma exige componentes atómicos memoizados para no re-renderizar todo el SVG en cada clic, y tu maqueta actual ya cuenta con los tokens de diseño y variables CSS listos para ser transformados en componentes sin rehacer el trabajo visual. Además, el Virtual DOM de React escapa el contenido por defecto, protegiendo contra inyecciones XSS en el SVG.

2. **Base de Datos:**  
   **Mantener MySQL 8** en esta etapa es la decisión más pragmática. Tu archivo [`database.sql`](file:///c:/xampp/htdocs/Dental-FJL/database.sql) ya contiene 940 líneas con 40+ tablas relacionales, claves foráneas compuestas, índices y datos semilla perfectamente funcionales en tu entorno de XAMPP.

3. **Backend y Seguridad:**  
   * Si la prioridad es la **seguridad anti-fuga de datos entre clínicas (BOLA/IDOR)** con el menor riesgo de error humano y bajo consumo de servidor: **C# con .NET 8** tiene la ventaja técnica más contundente gracias a su `HasQueryFilter` global y su Rate Limiting nativo.
   * Si la prioridad es el **estándar médico tradicional más reconocido en Latinoamérica** con soporte robusto para facturación SUNAT y firma XML: **Java 21 con Spring Boot 3** es la opción más probada a nivel institucional.
