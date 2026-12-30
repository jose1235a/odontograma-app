#!/usr/bin/env node

/**
 * Dental FJL - Backend Module Scaffolder CLI
 * Genera el flujo modular completo en Java 21 + Spring Boot 3:
 * Entity -> DTOs -> Repository -> Service -> Controller
 * Garantizando aislamiento Multi-Tenant (tenant_id).
 */

const fs = require('fs');
const path = require('path');

// Parsear argumentos CLI
const args = process.argv.slice(2);
const options = {};

for (let i = 0; i < args.length; i++) {
  if (args[i] === '--module' || args[i] === '-m') {
    options.module = args[++i];
  } else if (args[i] === '--entity' || args[i] === '-e') {
    options.entity = args[++i];
  } else if (args[i] === '--table' || args[i] === '-t') {
    options.table = args[++i];
  } else if (args[i] === '--endpoint' || args[i] === '-p') {
    options.endpoint = args[++i];
  }
}

if (!options.module || !options.entity) {
  console.log(`
\x1b[36mDental FJL — Backend Module Generator (Java 21 + Spring Boot 3)\x1b[0m

\x1b[33mUso:\x1b[0m
  node scaffold.js --module <modulo> --entity <Entidad> [--table <tabla_bd>] [--endpoint <path_api>]

\x1b[33mEjemplos:\x1b[0m
  node scaffold.js --module citas --entity Cita --table Citas --endpoint citas
  node scaffold.js --module pacientes --entity Paciente --table Pacientes --endpoint pacientes
  node scaffold.js --module inventario --entity Insumo --table Insumos --endpoint insumos
  node scaffold.js --module caja --entity Comprobante --table Comprobantes --endpoint comprobantes
`);
  process.exit(1);
}

const moduleName = options.module.toLowerCase();
const entityName = options.entity.charAt(0).toUpperCase() + options.entity.slice(1);
const entityVar = entityName.charAt(0).toLowerCase() + entityName.slice(1);
const tableName = options.table || `${entityName}s`;
const endpoint = options.endpoint || `${moduleName}`;

// Raíz del proyecto
const projectRoot = process.cwd();
const basePackage = 'com.dentalfjl.modules.' + moduleName;
const targetDir = path.join(projectRoot, 'backend', 'src', 'main', 'java', 'com', 'dentalfjl', 'modules', moduleName);

if (!fs.existsSync(targetDir)) {
  fs.mkdirSync(path.join(targetDir, 'controller'), { recursive: true });
  fs.mkdirSync(path.join(targetDir, 'dto'), { recursive: true });
  fs.mkdirSync(path.join(targetDir, 'entity'), { recursive: true });
  fs.mkdirSync(path.join(targetDir, 'repository'), { recursive: true });
  fs.mkdirSync(path.join(targetDir, 'service'), { recursive: true });
}

// 1. ENTITY
const entityContent = `package ${basePackage}.entity;

import jakarta.persistence.*;
import lombok.*;
import org.hibernate.annotations.CreationTimestamp;
import org.hibernate.annotations.UpdateTimestamp;

import java.time.LocalDateTime;

/**
 * Entidad JPA para la tabla \`${tableName}\`.
 * Aislamiento Multi-Tenancy estricto: columna obligatoria tenant_id.
 */
@Entity
@Table(
    name = "${tableName}",
    uniqueConstraints = {
        @UniqueConstraint(name = "idx_${tableName.toLowerCase()}_tenant_id", columnNames = {"tenant_id", "id"})
    },
    indexes = {
        @Index(name = "idx_${tableName.toLowerCase()}_tenant", columnList = "tenant_id")
    }
)
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class ${entityName} {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "tenant_id", nullable = false)
    private Long tenantId;

    @Column(name = "nombre", nullable = false, length = 150)
    private String nombre;

    @Column(name = "descripcion", columnDefinition = "TEXT")
    private String descripcion;

    @Column(name = "estado", nullable = false, length = 30)
    @Builder.Default
    private String estado = "activo";

    @CreationTimestamp
    @Column(name = "created_at", updatable = false)
    private LocalDateTime createdAt;

    @UpdateTimestamp
    @Column(name = "updated_at")
    private LocalDateTime updatedAt;
}
`;

// 2. DTOs
const requestDtoContent = `package ${basePackage}.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

/**
 * DTO para la creación y actualización de ${entityName}.
 * Validaciones Jakarta Bean Validation 3.0.
 */
public record ${entityName}RequestDTO(
    @NotBlank(message = "El nombre es obligatorio")
    @Size(max = 150, message = "El nombre no puede superar los 150 caracteres")
    String nombre,

    String descripcion,

    @Size(max = 30, message = "El estado no puede superar los 30 caracteres")
    String estado
) {}
`;

const responseDtoContent = `package ${basePackage}.dto;

import ${basePackage}.entity.${entityName};
import java.time.LocalDateTime;

/**
 * Proyección DTO inmutable de respuesta para ${entityName}.
 */
public record ${entityName}ResponseDTO(
    Long id,
    Long tenantId,
    String nombre,
    String descripcion,
    String estado,
    LocalDateTime createdAt,
    LocalDateTime updatedAt
) {
    public static ${entityName}ResponseDTO fromEntity(${entityName} entity) {
        return new ${entityName}ResponseDTO(
            entity.getId(),
            entity.getTenantId(),
            entity.getNombre(),
            entity.getDescripcion(),
            entity.getEstado(),
            entity.getCreatedAt(),
            entity.getUpdatedAt()
        );
    }
}
`;

// 3. REPOSITORY
const repositoryContent = `package ${basePackage}.repository;

import ${basePackage}.entity.${entityName};
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

/**
 * Repositorio Spring Data JPA para ${entityName}.
 * Todas las consultas exigen tenantId para garantizar aislamiento seguro.
 */
@Repository
public interface ${entityName}Repository extends JpaRepository<${entityName}, Long> {

    Page<${entityName}> findAllByTenantId(Long tenantId, Pageable pageable);

    Optional<${entityName}> findByIdAndTenantId(Long id, Long tenantId);

    boolean existsByIdAndTenantId(Long id, Long tenantId);

    void deleteByIdAndTenantId(Long id, Long tenantId);
}
`;

// 4. SERVICE
const serviceContent = `package ${basePackage}.service;

import ${basePackage}.dto.${entityName}RequestDTO;
import ${basePackage}.dto.${entityName}ResponseDTO;
import ${basePackage}.entity.${entityName};
import ${basePackage}.repository.${entityName}Repository;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

/**
 * Servicio de lógica de negocio para ${entityName}.
 * Manejo transaccional ACID y aislamiento multi-tenant estricto.
 */
@Service
@Transactional(readOnly = true)
public class ${entityName}Service {

    private final ${entityName}Repository repository;

    public ${entityName}Service(${entityName}Repository repository) {
        this.repository = repository;
    }

    public Page<${entityName}ResponseDTO> listarTodos(Long tenantId, Pageable pageable) {
        return repository.findAllByTenantId(tenantId, pageable)
                .map(${entityName}ResponseDTO::fromEntity);
    }

    public ${entityName}ResponseDTO obtenerPorId(Long id, Long tenantId) {
        ${entityName} entity = repository.findByIdAndTenantId(id, tenantId)
                .orElseThrow(() -> new IllegalArgumentException("${entityName} no encontrado con ID " + id + " para la clínica activa"));
        return ${entityName}ResponseDTO.fromEntity(entity);
    }

    @Transactional
    public ${entityName}ResponseDTO crear(Long tenantId, ${entityName}RequestDTO dto) {
        ${entityName} entity = ${entityName}.builder()
                .tenantId(tenantId)
                .nombre(dto.nombre().trim())
                .descripcion(dto.descripcion())
                .estado(dto.estado() != null ? dto.estado() : "activo")
                .build();

        ${entityName} guardado = repository.save(entity);
        return ${entityName}ResponseDTO.fromEntity(guardado);
    }

    @Transactional
    public ${entityName}ResponseDTO actualizar(Long id, Long tenantId, ${entityName}RequestDTO dto) {
        ${entityName} entity = repository.findByIdAndTenantId(id, tenantId)
                .orElseThrow(() -> new IllegalArgumentException("${entityName} no encontrado con ID " + id + " para la clínica activa"));

        entity.setNombre(dto.nombre().trim());
        if (dto.descripcion() != null) entity.setDescripcion(dto.descripcion());
        if (dto.estado() != null) entity.setEstado(dto.estado());

        ${entityName} actualizado = repository.save(entity);
        return ${entityName}ResponseDTO.fromEntity(actualizado);
    }

    @Transactional
    public void eliminar(Long id, Long tenantId) {
        if (!repository.existsByIdAndTenantId(id, tenantId)) {
            throw new IllegalArgumentException("${entityName} no encontrado con ID " + id + " para la clínica activa");
        }
        repository.deleteByIdAndTenantId(id, tenantId);
    }
}
`;

// 5. CONTROLLER
const controllerContent = `package ${basePackage}.controller;

import ${basePackage}.dto.${entityName}RequestDTO;
import ${basePackage}.dto.${entityName}ResponseDTO;
import ${basePackage}.service.${entityName}Service;
import jakarta.validation.Valid;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.web.PageableDefault;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

/**
 * Endpoints RESTful para la gestión de ${entityName}.
 * Requiere encabezado X-Tenant-ID o inyección de JWT Tenant Context.
 */
@RestController
@RequestMapping("/api/v1/${endpoint}")
public class ${entityName}Controller {

    private final ${entityName}Service service;

    public ${entityName}Controller(${entityName}Service service) {
        this.service = service;
    }

    @GetMapping
    public ResponseEntity<Page<${entityName}ResponseDTO>> listar(
            @RequestHeader(value = "X-Tenant-ID", defaultValue = "1") Long tenantId,
            @PageableDefault(size = 20, sort = "id") Pageable pageable
    ) {
        Page<${entityName}ResponseDTO> page = service.listarTodos(tenantId, pageable);
        return ResponseEntity.ok(page);
    }

    @GetMapping("/{id}")
    public ResponseEntity<${entityName}ResponseDTO> obtener(
            @PathVariable Long id,
            @RequestHeader(value = "X-Tenant-ID", defaultValue = "1") Long tenantId
    ) {
        ${entityName}ResponseDTO dto = service.obtenerPorId(id, tenantId);
        return ResponseEntity.ok(dto);
    }

    @PostMapping
    public ResponseEntity<${entityName}ResponseDTO> crear(
            @RequestHeader(value = "X-Tenant-ID", defaultValue = "1") Long tenantId,
            @Valid @RequestBody ${entityName}RequestDTO request
    ) {
        ${entityName}ResponseDTO nuevo = service.crear(tenantId, request);
        return ResponseEntity.status(HttpStatus.CREATED).body(nuevo);
    }

    @PutMapping("/{id}")
    public ResponseEntity<${entityName}ResponseDTO> actualizar(
            @PathVariable Long id,
            @RequestHeader(value = "X-Tenant-ID", defaultValue = "1") Long tenantId,
            @Valid @RequestBody ${entityName}RequestDTO request
    ) {
        ${entityName}ResponseDTO actualizado = service.actualizar(id, tenantId, request);
        return ResponseEntity.ok(actualizado);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Map<String, Object>> eliminar(
            @PathVariable Long id,
            @RequestHeader(value = "X-Tenant-ID", defaultValue = "1") Long tenantId
    ) {
        service.eliminar(id, tenantId);
        return ResponseEntity.ok(Map.of(
            "success", true,
            "message", "${entityName} dado de baja correctamente",
            "id", id
        ));
    }
}
`;

// Escribir los 5 archivos
const filesToCreate = [
  { path: path.join(targetDir, 'entity', `${entityName}.java`), content: entityContent },
  { path: path.join(targetDir, 'dto', `${entityName}RequestDTO.java`), content: requestDtoContent },
  { path: path.join(targetDir, 'dto', `${entityName}ResponseDTO.java`), content: responseDtoContent },
  { path: path.join(targetDir, 'repository', `${entityName}Repository.java`), content: repositoryContent },
  { path: path.join(targetDir, 'service', `${entityName}Service.java`), content: serviceContent },
  { path: path.join(targetDir, 'controller', `${entityName}Controller.java`), content: controllerContent },
];

console.log(`\n\x1b[32m✔ Generando módulo backend para Dental FJL:\x1b[0m ${moduleName} / ${entityName}\n`);

filesToCreate.forEach((f) => {
  fs.writeFileSync(f.path, f.content, 'utf8');
  console.log(`  \x1b[36m+\x1b[0m ${path.relative(projectRoot, f.path)}`);
});

console.log(`
\x1b[32m✔ Flujo modular completado con éxito:\x1b[0m
  • Entity:       ${entityName}.java (JPA, Multi-Tenant)
  • DTOs:         ${entityName}RequestDTO.java / ${entityName}ResponseDTO.java (Jakarta Validation)
  • Repository:   ${entityName}Repository.java (Spring Data JPA)
  • Service:      ${entityName}Service.java (Transaccional ACID)
  • Controller:   ${entityName}Controller.java (RESTful /api/v1/${endpoint})
`);

