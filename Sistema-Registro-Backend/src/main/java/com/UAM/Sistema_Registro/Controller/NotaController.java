package com.UAM.Sistema_Registro.Controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.UAM.Sistema_Registro.Model.dto.NotaDTO;
import com.UAM.Sistema_Registro.Service.NotaService;

import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;

@RestController
@RequestMapping("/notas")
@Tag(name = "Nota", description = "Operaciones CRUD para notas")
public class NotaController {

    @Autowired
    private NotaService notaService;

    @GetMapping
    @Operation(summary = "Obtener todas las notas")
    public List<NotaDTO> getAll() {
        return notaService.findAll();
    }

    @GetMapping("/{id}")
    @Operation(summary = "Obtener nota por ID")
    public ResponseEntity<NotaDTO> getById(@PathVariable Integer id) {
        NotaDTO dto = notaService.findById(id);
        return dto != null ? ResponseEntity.ok(dto) : ResponseEntity.notFound().build();
    }

    @PostMapping
    @Operation(summary = "Crear nota")
    public ResponseEntity<NotaDTO> create(@RequestBody NotaDTO dto) {
        NotaDTO created = notaService.create(dto);
        return created != null ? ResponseEntity.ok(created) : ResponseEntity.badRequest().build();
    }

    @PutMapping("/{id}")
    @Operation(summary = "Actualizar nota")
    public ResponseEntity<NotaDTO> update(@PathVariable Integer id, @RequestBody NotaDTO dto) {
        NotaDTO updated = notaService.update(id, dto);
        return updated != null ? ResponseEntity.ok(updated) : ResponseEntity.notFound().build();
    }

    @DeleteMapping("/{id}")
    @Operation(summary = "Eliminar nota")
    public ResponseEntity<Void> delete(@PathVariable Integer id) {
        boolean deleted = notaService.delete(id);
        return deleted ? ResponseEntity.noContent().build() : ResponseEntity.notFound().build();
    }
}
