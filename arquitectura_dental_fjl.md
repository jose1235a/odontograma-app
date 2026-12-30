# Arquitectura Oficial del Sistema: Dental FJL
## Guía Técnica de Desarrollo y Estructura del Proyecto

---

## 1. Stack Tecnológico Oficial

* **Base de Datos:** MySQL 8.x (Motor InnoDB, soporte transaccional y multi-tenant).
* **Backend:** Java 21 LTS + Spring Boot 3 (Spring Web, Spring Security con JWT, Spring Data JPA, Flyway).
* **Frontend:** React 18/19 + Vite + TypeScript (SPA modular, cliente seguro con `fetch()` nativo tipado, diseño con Tokens CSS nativos).
* **Patrón de Arquitectura:** Monolito Modular con capas directas (`Controller ➔ Service ➔ Repository ➔ Entity/DTO`).

---

## 2. Mapa de Arquitectura del Sistema

```
[ NAVEGADOR WEB (CLIENTE) ]
  └── React + TypeScript + Vite (SPA)
        │
        │ HTTPS / JSON / Cabecera: Authorization: Bearer <JWT>
        ▼
[ BACKEND: SPRING BOOT 3 (UN SOLO PROCESO .JAR) ]
  ├── Filtro de Seguridad JWT + Extracción de Tenant (Clínica)
  │
  ├── Módulo Citas          (Agenda, sillones, estados de cita)
  ├── Módulo Pacientes      (Fichas, antecedentes, consentimientos)
  ├── Módulo Clínico        (Odontograma interactivo SVG, tratamientos)
  ├── Módulo Caja y Pagos   (Cobros, boletas, facturas, arqueo)
  ├── Módulo Inventario     (Insumos dentales, stock mínimo, alertas)
  ├── Módulo Reportes       (Exportación a Excel .xlsx y PDF)
  └── Módulo Seguridad      (Usuarios, roles, autenticación)
        │
        │ Pool de Conexiones HikariCP
        ▼
[ BASE DE DATOS ]
  └── MySQL 8.x (Esquema compartido con aislamiento por tenant_id)
```

---

## 3. Estructura de Carpetas del Backend (Java + Spring Boot 3)

El backend se organiza en un **Monolito Modular** por módulo de negocio. Cada módulo contiene sus controladores, lógica y persistencia sin capas artificiales innecesarias:

```
backend/
├── pom.xml
└── src/main/
    ├── java/com/dentalfjl/
    │   ├── DentalFjlApplication.java
    │   │
    │   ├── config/                           # Seguridad y configuración global
    │   │   ├── SecurityConfig.java           # Reglas de rutas públicas y privadas
    │   │   ├── JwtFilter.java                # Interceptor de tokens JWT
    │   │   ├── JwtService.java               # Creación y validación de tokens
    │   │   ├── TenantContext.java            # ThreadLocal con el ID de la clínica actual
    │   │   └── WebConfig.java                # Habilitación de CORS para React
    │   │
    │   ├── common/                           # Utilidades compartidas
    │   │   ├── exception/GlobalExceptionHandler.java
    │   │   └── response/ApiResponse.java
    │   │
    │   └── modules/                          # MÓDULOS DE NEGOCIO
    │       │
    │       ├── auth/                         # Autenticación y Cuentas
    │       │   ├── controller/AuthController.java
    │       │   ├── service/AuthService.java
    │       │   ├── repository/UsuarioRepository.java
    │       │   ├── entity/Usuario.java
    │       │   └── dto/LoginRequest.java, AuthResponse.java
    │       │
    │       ├── citas/                        # Agenda de Citas
    │       │   ├── controller/CitaController.java
    │       │   ├── service/CitaService.java
    │       │   ├── repository/CitaRepository.java
    │       │   ├── entity/Cita.java
    │       │   └── dto/CitaRequest.java, CitaResponse.java
    │       │
    │       ├── pacientes/                    # Fichas Clínicas
    │       │   ├── controller/PacienteController.java
    │       │   ├── service/PacienteService.java
    │       │   ├── repository/PacienteRepository.java
    │       │   ├── entity/Paciente.java
    │       │   └── dto/PacienteDTO.java
    │       │
    │       ├── clinico/                      # Odontograma y Tratamientos
    │       │   ├── controller/ClinicoController.java
    │       │   ├── service/OdontogramaService.java
    │       │   ├── repository/TratamientoRepository.java
    │       │   └── entity/Tratamiento.java, OdontogramaEstado.java
    │       │
    │       ├── caja/                         # Cobros, Pagos y Comprobantes
    │       │   ├── controller/CajaController.java
    │       │   ├── service/CajaService.java
    │       │   ├── repository/PagoRepository.java
    │       │   └── entity/Pago.java
    │       │
    │       ├── inventario/                   # Stock de Insumos Dentales
    │       │   ├── controller/InventarioController.java
    │       │   ├── service/InventarioService.java
    │       │   ├── repository/InsumoRepository.java
    │       │   └── entity/Insumo.java
    │       │
    │       └── reportes/                     # Generador de Excel (.xlsx) y PDF
    │           ├── controller/ReporteController.java
    │           ├── service/ReporteService.java
    │           └── exporter/ExcelReportExporter.java, PdfReportExporter.java
    │
    └── resources/
        ├── application.properties
        └── db/migration/                     # Scripts SQL automáticos con Flyway
            └── V1__schema_inicial.sql
```

---

## 4. Estructura de Carpetas del Frontend (React + Vite + TypeScript)

El frontend sigue exactamente los mismos módulos del backend usando el patrón **Custom Hook + Componentes de UI**:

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
    ├── assets/                  # Iconos SVG y recursos gráficos
    ├── styles/                  # Sistema de diseño con variables CSS nativas
    │   ├── tokens.css           # Paleta de colores, espaciados y tema Dark/Light
    │   └── index.css            # Clases utilitarias (.card, .btn, .badge, .table)
    │
    ├── shared/                  # Componentes reutilizables
    │   ├── api/apiClient.ts     # Cliente HTTP seguro con fetch() nativo tipado
    │   ├── components/          # Button.tsx, Input.tsx, Modal.tsx, Badge.tsx
    │   └── hooks/               # useToast.ts, useTheme.ts
    │
    └── modules/                 # Vistas agrupadas por funcionalidad
        ├── auth/                # Login y validación de sesión
        ├── dashboard/           # Panel general (Métricas, Carrusel y Accesos)
        ├── agenda/              # Calendario diario/semanal de citas
        ├── pacientes/           # Tabla de pacientes y expedientes
        ├── odontograma/         # Odontograma interactivo y modelo bucal
        ├── caja/                # Registro de cobros y caja diaria
        ├── inventario/          # Lista de insumos y alertas de stock bajo
        └── reportes/            # Filtros por fecha y descarga de Excel/PDF
```

---

## 5. Estrategia de Base de Datos y Multi-Tenancy

Para que el software funcione como un SaaS (múltiples clínicas en la misma base de datos sin mezclar información):

1. **Columna Obligatoria `tenant_id`:**
   * Todas las tablas principales (`pacientes`, `citas`, `pagos`, `tratamientos`, `insumos`, `usuarios`) tienen una columna `tenant_id VARCHAR(50) NOT NULL` con índice.
2. **Aislamiento Automático en Backend:**
   * Al iniciar sesión, el token JWT guarda el `tenant_id` de la clínica.
   * En cada petición, Spring Boot lee el token y aplica el filtro automáticamente:
     `SELECT * FROM pacientes WHERE tenant_id = 'dental_fc' AND ...`
3. **Motores e Integridad:**
   * Tablas creadas con motor **InnoDB**.
   * Claves foráneas (`FOREIGN KEY`) activas para asegurar integridad referencial.
   * Caracteres en `utf8mb4_unicode_ci` (permite acentos, eñes y caracteres especiales).

---

## 6. Flujo de Trabajo en una Petición Típica

```
[ Frontend: React ]
  1. El usuario hace clic en "Registrar Cita".
  2. El Custom Hook `useAgenda` ejecuta:
     api.post<CitaDTO>('/citas', datosCita);
     (El cliente inyecta automáticamente el token Bearer en las cabeceras).
          │
          ▼
[ Backend: Spring Boot 3 ]
  3. `JwtFilter` valida el token y guarda la clínica en `TenantContext`.
  4. `CitaController` recibe la petición y valida campos requeridos (`@Valid`).
  5. `CitaService` ejecuta la lógica: verifica que el sillón o doctor no estén ocupados.
  6. `CitaRepository` guarda la entidad en MySQL.
          │
          ▼
[ Base de Datos: MySQL ]
  7. Inserta el registro con el `tenant_id` correspondiente.
          │
          ▼
[ Respuesta al Cliente ]
  8. El backend responde HTTP 201 Created con el JSON de la cita creada.
  9. React actualiza la lista en pantalla y muestra un toast: "Cita agendada con éxito".
```

---

## 7. Configuración Rápida de Archivos Clave

### 7.1. Backend (`application.properties`)
```properties
# Servidor
server.port=8080
server.servlet.context-path=/api/v1

# Conexión PostgreSQL en Docker o Local
spring.datasource.url=jdbc:postgresql://localhost:5432/dental_fjl?sslmode=disable
spring.datasource.username=dental_user
spring.datasource.password=dental_secure_2026
spring.datasource.driver-class-name=org.postgresql.Driver

# JPA / Hibernate PostgreSQL
spring.jpa.hibernate.ddl-auto=validate
spring.jpa.show-sql=false
spring.jpa.properties.hibernate.dialect=org.hibernate.dialect.PostgreSQLDialect

# Java 21: Habilitar Virtual Threads (concurrencia masiva sin consumir RAM)
spring.threads.virtual.enabled=true

# Seguridad JWT
jwt.secret=CLAVE_SECRETA_SUPER_SEGURA_DE_AL_MENOS_256_BITS_DENTAL_FJL_2026
jwt.expiration-ms=86400000
```

### 7.2. Frontend: Cliente HTTP Seguro (`src/shared/api/apiClient.ts`)
*Se utiliza `fetch()` nativo del navegador con tipado TypeScript para eliminar al 100% los riesgos de ataques a la cadena de suministro de paquetes npm (como incidentes de cuentas comprometidas en librerías de terceros).*

```typescript
const BASE_URL = 'http://localhost:8080/api/v1';

export interface RequestOptions extends RequestInit {
  params?: Record<string, string | number | boolean | undefined>;
}

export async function apiRequest<T>(endpoint: string, options: RequestOptions = {}): Promise<T> {
  const { params, headers: customHeaders, ...restOptions } = options;

  let url = `${BASE_URL}${endpoint}`;
  if (params) {
    const searchParams = new URLSearchParams();
    Object.entries(params).forEach(([key, val]) => {
      if (val !== undefined) searchParams.append(key, String(val));
    });
    const queryString = searchParams.toString();
    if (queryString) url += `?${queryString}`;
  }

  const token = localStorage.getItem('token');
  const headers = new Headers(customHeaders || {});
  headers.set('Content-Type', 'application/json');
  if (token) {
    headers.set('Authorization', `Bearer ${token}`);
  }

  const response = await fetch(url, { ...restOptions, headers });

  if (response.status === 401) {
    localStorage.removeItem('token');
    window.location.href = '/login';
    throw new Error('Sesión expirada');
  }

  if (!response.ok) {
    const errorBody = await response.text();
    throw new Error(errorBody || `Error HTTP: ${response.status}`);
  }

  if (response.status === 204) return {} as T;
  return response.json();
}

export const api = {
  get: <T>(endpoint: string, options?: RequestOptions) => apiRequest<T>(endpoint, { ...options, method: 'GET' }),
  post: <T>(endpoint: string, body?: any, options?: RequestOptions) => apiRequest<T>(endpoint, { ...options, method: 'POST', body: body ? JSON.stringify(body) : undefined }),
  put: <T>(endpoint: string, body?: any, options?: RequestOptions) => apiRequest<T>(endpoint, { ...options, method: 'PUT', body: body ? JSON.stringify(body) : undefined }),
  delete: <T>(endpoint: string, options?: RequestOptions) => apiRequest<T>(endpoint, { ...options, method: 'DELETE' })
};
```

---

## 8. Pasos para Correr el Proyecto en Local

### 1. Base de Datos
* Abrir el panel de control de **XAMPP** e iniciar el servicio **MySQL**.
* En phpMyAdmin o consola MySQL ejecutar:
  ```sql
  CREATE DATABASE dental_fjl CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
  ```

### 2. Backend (Spring Boot 3)
* Abrir la carpeta `backend` en IntelliJ IDEA, VS Code o terminal.
* Ejecutar:
  ```bash
  ./mvnw spring-boot:run
  ```
* La API estará activa en: `http://localhost:8080/api/v1`.

### 3. Frontend (React + Vite)
* Abrir la carpeta `frontend` en la terminal.
* Instalar dependencias y levantar el servidor:
  ```bash
  npm install
  npm run dev
  ```
* La aplicación cargará inmediatamente en: `http://localhost:5173`.
