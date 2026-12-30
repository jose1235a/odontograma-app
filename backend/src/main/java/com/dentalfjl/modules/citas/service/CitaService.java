package com.dentalfjl.modules.citas.service;

import com.dentalfjl.modules.citas.dto.CitaRequestDTO;
import com.dentalfjl.modules.citas.dto.CitaResponseDTO;
import com.dentalfjl.modules.citas.entity.Cita;
import com.dentalfjl.modules.citas.repository.CitaRepository;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

/**
 * Servicio de lógica de negocio para Cita.
 * Manejo transaccional ACID y aislamiento multi-tenant estricto.
 */
@Service
@Transactional(readOnly = true)
public class CitaService {

    private final CitaRepository repository;

    public CitaService(CitaRepository repository) {
        this.repository = repository;
    }

    public Page<CitaResponseDTO> listarTodos(Long tenantId, Pageable pageable) {
        return repository.findAllByTenantId(tenantId, pageable)
                .map(CitaResponseDTO::fromEntity);
    }

    public CitaResponseDTO obtenerPorId(Long id, Long tenantId) {
        Cita entity = repository.findByIdAndTenantId(id, tenantId)
                .orElseThrow(() -> new IllegalArgumentException("Cita no encontrado con ID " + id + " para la clínica activa"));
        return CitaResponseDTO.fromEntity(entity);
    }

    @Transactional
    public CitaResponseDTO crear(Long tenantId, CitaRequestDTO dto) {
        Cita entity = Cita.builder()
                .tenantId(tenantId)
                .nombre(dto.nombre().trim())
                .descripcion(dto.descripcion())
                .estado(dto.estado() != null ? dto.estado() : "activo")
                .build();

        Cita guardado = repository.save(entity);
        return CitaResponseDTO.fromEntity(guardado);
    }

    @Transactional
    public CitaResponseDTO actualizar(Long id, Long tenantId, CitaRequestDTO dto) {
        Cita entity = repository.findByIdAndTenantId(id, tenantId)
                .orElseThrow(() -> new IllegalArgumentException("Cita no encontrado con ID " + id + " para la clínica activa"));

        entity.setNombre(dto.nombre().trim());
        if (dto.descripcion() != null) entity.setDescripcion(dto.descripcion());
        if (dto.estado() != null) entity.setEstado(dto.estado());

        Cita actualizado = repository.save(entity);
        return CitaResponseDTO.fromEntity(actualizado);
    }

    @Transactional
    public void eliminar(Long id, Long tenantId) {
        if (!repository.existsByIdAndTenantId(id, tenantId)) {
            throw new IllegalArgumentException("Cita no encontrado con ID " + id + " para la clínica activa");
        }
        repository.deleteByIdAndTenantId(id, tenantId);
    }
}
