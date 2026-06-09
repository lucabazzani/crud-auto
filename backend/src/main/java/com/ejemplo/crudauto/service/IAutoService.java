package com.ejemplo.crudauto.service;

import com.ejemplo.crudauto.entities.Auto;
import java.util.List;
import java.util.Optional;

// Interfaz que define la lógica de negocio para manejar autos.
public interface IAutoService {
    Auto crear(Auto auto);

    List<Auto> obtenerTodos();

    Optional<Auto> obtenerPorId(Long id);

    Auto actualizar(Long id, Auto auto);

    Auto actualizarPrecio(Long id, Double precio);

    boolean eliminar(Long id);
}