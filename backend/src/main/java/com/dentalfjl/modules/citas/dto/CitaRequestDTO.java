package com.dentalfjl.modules.citas.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

/**
 * DTO para la creación y actualización de Cita.
 * Validaciones Jakarta Bean Validation 3.0.
 */
public record CitaRequestDTO(
    @NotBlank(message = "El nombre es obligatorio")
    @Size(max = 150, message = "El nombre no puede superar los 150 caracteres")
    String nombre,

    String descripcion,

    @Size(max = 30, message = "El estado no puede superar los 30 caracteres")
    String estado
) {}
