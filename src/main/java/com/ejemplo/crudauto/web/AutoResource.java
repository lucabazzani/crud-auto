package com.ejemplo.crudauto.web;

import com.ejemplo.crudauto.entities.Auto;
import com.ejemplo.crudauto.service.IAutoService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/v1")
@CrossOrigin(origins = "*")
// Controlador REST que expone los endpoints para gestionar autos.
public class AutoResource {
    @Autowired
    // Servicio que contiene la lógica de negocio para autos.
    private IAutoService service;

    @PostMapping("/autos")
    public ResponseEntity<Auto> crear(@RequestBody Auto a) {
        return new ResponseEntity<>(service.crear(a), HttpStatus.CREATED);
    }

    @GetMapping("/autos")
    public List<Auto> todos() {
        return service.obtenerTodos();
    }

    @GetMapping("/autos/{id}")
    public ResponseEntity<Auto> porId(@PathVariable Long id) {
        return service.obtenerPorId(id).map(ResponseEntity::ok).orElse(ResponseEntity.notFound().build());
    }

    @PutMapping("/autos/{id}")
    public ResponseEntity<Auto> editar(@PathVariable Long id, @RequestBody Auto a) {
        Auto act = service.actualizar(id, a);
        return (act != null) ? ResponseEntity.ok(act) : ResponseEntity.notFound().build();
    }

    @PutMapping("/autos/{id}/nuevoprecio/{precio}")
    public ResponseEntity<Auto> soloPrecio(@PathVariable Long id, @PathVariable Double precio) {
        Auto act = service.actualizarPrecio(id, precio);
        return (act != null) ? ResponseEntity.ok(act) : ResponseEntity.notFound().build();
    }

    @DeleteMapping("/autos/{id}")
    public ResponseEntity<Void> borrar(@PathVariable Long id) {
        return service.eliminar(id) ? ResponseEntity.noContent().build() : ResponseEntity.notFound().build();
    }
}