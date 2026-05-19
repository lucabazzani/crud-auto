package com.ejemplo.crudauto.service;

import com.ejemplo.crudauto.entities.Auto;
import com.ejemplo.crudauto.repository.AutoRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;
import java.util.Optional;

@Service
// Implementación del servicio que usa el repositorio para acceder a datos.
public class IAutoServiceImpl implements IAutoService {
    @Autowired
    // Repositorio inyectado para ejecutar operaciones con la base de datos.
    private AutoRepository repo;

    @Override
    // Guarda un nuevo auto en la base de datos.
    public Auto crear(Auto a) {
        return repo.save(a);
    }

    @Override
    public List<Auto> obtenerTodos() {
        return repo.findAll();
    }

    @Override
    public Optional<Auto> obtenerPorId(Long id) {
        return repo.findById(id);
    }

    @Override
    public Auto actualizar(Long id, Auto a) {
        return repo.findById(id).map(existente -> {
            existente.setMarca(a.getMarca());
            existente.setAnno(a.getAnno());
            existente.setCapacidad(a.getCapacidad());
            existente.setPrecio(a.getPrecio());
            return repo.save(existente);
        }).orElse(null);
    }

    @Override
    public Auto actualizarPrecio(Long id, Double p) {
        return repo.findById(id).map(e -> {
            e.setPrecio(p);
            return repo.save(e);
        }).orElse(null);
    }

    @Override
    public boolean eliminar(Long id) {
        if (repo.existsById(id)) {
            repo.deleteById(id);
            return true;
        }
        return false;
    }
}