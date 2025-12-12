package com.UAM.Sistema_Registro.Controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.UAM.Sistema_Registro.Model.dto.ProfesorDTO;
import com.UAM.Sistema_Registro.Service.ProfesorService;

import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;


@RestController
@RequestMapping("/profesores")
@Tag(name = "Profesor", description = "Operaciones CRUD para profesores")
public class ProfesorController {

    @Autowired
    private ProfesorService profesorService;

    @GetMapping
    @Operation(summary = "Obtener todos los profesores")
    public List<ProfesorDTO> getAll() {
        return profesorService.findAll();
    }

    @GetMapping("/{id}")
    @Operation(summary = "Obtener profesor por ID")
    public ResponseEntity<ProfesorDTO> getById(@PathVariable Integer id) {
        ProfesorDTO dto = profesorService.findById(id);
        return (dto == null) ? ResponseEntity.notFound().build() : ResponseEntity.ok(dto);
    }

    @PostMapping
    @Operation(summary = "Crear profesor")
    public ResponseEntity<ProfesorDTO> create(@RequestBody ProfesorDTO dto) {
        ProfesorDTO created = profesorService.create(dto);
        return (created == null) ? ResponseEntity.badRequest().build() : ResponseEntity.ok(created);
    }

    @PutMapping("/{id}")
    @Operation(summary = "Actualizar profesor")
    public ResponseEntity<ProfesorDTO> update(@PathVariable Integer id, @RequestBody ProfesorDTO dto) {
        ProfesorDTO updated = profesorService.update(id, dto);
        return (updated == null) ? ResponseEntity.notFound().build() : ResponseEntity.ok(updated);
    }

    @DeleteMapping("/{id}")
    @Operation(summary = "Eliminar profesor")
    public ResponseEntity<Void> delete(@PathVariable Integer id) {
        boolean deleted = profesorService.delete(id);
        return deleted ? ResponseEntity.noContent().build() : ResponseEntity.notFound().build();
    }
}
