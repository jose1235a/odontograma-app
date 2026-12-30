package com.dentalfjl.modules.citas.repository;

import com.dentalfjl.modules.citas.entity.Cita;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

/**
 * Repositorio Spring Data JPA para Cita.
 * Todas las consultas exigen tenantId para garantizar aislamiento seguro.
 */
@Repository
public interface CitaRepository extends JpaRepository<Cita, Long> {

    Page<Cita> findAllByTenantId(Long tenantId, Pageable pageable);

    Optional<Cita> findByIdAndTenantId(Long id, Long tenantId);

    boolean existsByIdAndTenantId(Long id, Long tenantId);

    void deleteByIdAndTenantId(Long id, Long tenantId);
}
