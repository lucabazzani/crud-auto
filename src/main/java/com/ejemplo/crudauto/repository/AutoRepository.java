package com.ejemplo.crudauto.repository;

import com.ejemplo.crudauto.entities.Auto;
import org.springframework.data.jpa.repository.JpaRepository;

// Repositorio que ofrece operaciones CRUD para la entidad Auto.
public interface AutoRepository extends JpaRepository<Auto, Long> {
}