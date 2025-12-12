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

import com.UAM.Sistema_Registro.Model.dto.InscripcionDTO;
import com.UAM.Sistema_Registro.Service.InscripcionService;

import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;

@RestController
@RequestMapping("/api/inscripciones")
@Tag(name = "Inscripción", description = "Operaciones CRUD para inscripciones")
public class InscripcionController {

    @Autowired
    private InscripcionService inscripcionService;

    @GetMapping
    @Operation(summary = "Obtener todas las inscripciones")
    public List<InscripcionDTO> getAll() {
        return inscripcionService.findAll();
    }

    @GetMapping("/{id}")
    @Operation(summary = "Obtener inscripción por ID")
    public ResponseEntity<InscripcionDTO> getById(@PathVariable Integer id) {
        InscripcionDTO dto = inscripcionService.findById(id);
        return (dto == null) ? ResponseEntity.notFound().build() : ResponseEntity.ok(dto);
    }

    @PostMapping
    @Operation(summary = "Crear inscripción")
    public ResponseEntity<InscripcionDTO> create(@RequestBody InscripcionDTO dto) {
        InscripcionDTO created = inscripcionService.create(dto);
        return (created == null) ? ResponseEntity.badRequest().build() : ResponseEntity.ok(created);
    }

    @PutMapping("/{id}")
    @Operation(summary = "Actualizar inscripción")
    public ResponseEntity<InscripcionDTO> update(@PathVariable Integer id, @RequestBody InscripcionDTO dto) {
        InscripcionDTO updated = inscripcionService.update(id, dto);
        return (updated == null) ? ResponseEntity.notFound().build() : ResponseEntity.ok(updated);
    }

    @DeleteMapping("/{id}")
    @Operation(summary = "Eliminar inscripción")
    public ResponseEntity<Void> delete(@PathVariable Integer id) {
        boolean deleted = inscripcionService.delete(id);
        return deleted ? ResponseEntity.noContent().build() : ResponseEntity.notFound().build();
    }
}
