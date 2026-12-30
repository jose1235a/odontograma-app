package com.dentalfjl.modules.citas.dto;

import com.dentalfjl.modules.citas.entity.Cita;
import java.time.LocalDateTime;

/**
 * Proyección DTO inmutable de respuesta para Cita.
 */
public record CitaResponseDTO(
    Long id,
    Long tenantId,
    String nombre,
    String descripcion,
    String estado,
    LocalDateTime createdAt,
    LocalDateTime updatedAt
) {
    public static CitaResponseDTO fromEntity(Cita entity) {
        return new CitaResponseDTO(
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
