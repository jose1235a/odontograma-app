package com.dentalfjl.modules.citas.controller;

import com.dentalfjl.modules.citas.dto.CitaRequestDTO;
import com.dentalfjl.modules.citas.dto.CitaResponseDTO;
import com.dentalfjl.modules.citas.service.CitaService;
import jakarta.validation.Valid;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.web.PageableDefault;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

/**
 * Endpoints RESTful para la gestión de Cita.
 * Requiere encabezado X-Tenant-ID o inyección de JWT Tenant Context.
 */
@RestController
@RequestMapping("/api/v1/citas")
public class CitaController {

    private final CitaService service;

    public CitaController(CitaService service) {
        this.service = service;
    }

    @GetMapping
    public ResponseEntity<Page<CitaResponseDTO>> listar(
            @RequestHeader(value = "X-Tenant-ID", defaultValue = "1") Long tenantId,
            @PageableDefault(size = 20, sort = "id") Pageable pageable
    ) {
        Page<CitaResponseDTO> page = service.listarTodos(tenantId, pageable);
        return ResponseEntity.ok(page);
    }

    @GetMapping("/{id}")
    public ResponseEntity<CitaResponseDTO> obtener(
            @PathVariable Long id,
            @RequestHeader(value = "X-Tenant-ID", defaultValue = "1") Long tenantId
    ) {
        CitaResponseDTO dto = service.obtenerPorId(id, tenantId);
        return ResponseEntity.ok(dto);
    }

    @PostMapping
    public ResponseEntity<CitaResponseDTO> crear(
            @RequestHeader(value = "X-Tenant-ID", defaultValue = "1") Long tenantId,
            @Valid @RequestBody CitaRequestDTO request
    ) {
        CitaResponseDTO nuevo = service.crear(tenantId, request);
        return ResponseEntity.status(HttpStatus.CREATED).body(nuevo);
    }

    @PutMapping("/{id}")
    public ResponseEntity<CitaResponseDTO> actualizar(
            @PathVariable Long id,
            @RequestHeader(value = "X-Tenant-ID", defaultValue = "1") Long tenantId,
            @Valid @RequestBody CitaRequestDTO request
    ) {
        CitaResponseDTO actualizado = service.actualizar(id, tenantId, request);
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
            "message", "Cita dado de baja correctamente",
            "id", id
        ));
    }
}
