package com.tienda.repository;

import com.tienda.model.Sesion;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.Optional;

@Repository
public interface SesionRepository extends JpaRepository<Sesion, Long> {
    Optional<Sesion> findByTokenHash(String tokenHash);
    void deleteByTokenHash(String tokenHash);
}
