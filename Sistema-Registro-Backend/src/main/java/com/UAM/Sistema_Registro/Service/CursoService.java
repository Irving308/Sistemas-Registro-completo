package com.UAM.Sistema_Registro.Service;

import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.UAM.Sistema_Registro.Model.dto.CursoDTO;
import com.UAM.Sistema_Registro.Model.entities.Curso;
import com.UAM.Sistema_Registro.Model.entities.Profesor;
import com.UAM.Sistema_Registro.Repository.CursoRepository;
import com.UAM.Sistema_Registro.Repository.ProfesorRepository;

@Service
public class CursoService {

    @Autowired
    private CursoRepository cursoRepository;

    @Autowired
    private ProfesorRepository profesorRepository;

    public List<CursoDTO> findAll() {
        return cursoRepository.findAll()
                .stream()
                .map(this::toDTO)
                .collect(Collectors.toList());
    }

    public CursoDTO findById(Integer id) {
        if (id == null) {
            return null;
        }
        Optional<Curso> c = cursoRepository.findById(id);
        return c.map(this::toDTO).orElse(null);
    }

    public CursoDTO create(CursoDTO dto) {
        if (dto == null || dto.getProfesorId() == null) {
            return null;
        }

        Optional<Profesor> p = profesorRepository.findById(dto.getProfesorId());
        if (!p.isPresent()) {
            return null;
        }

        Curso c = new Curso();
        c.setNombre(dto.getNombre());
        c.setDescripcion(dto.getDescripcion());      // <<--- NECESARIO
        c.setProfesor(p.get());

        return toDTO(cursoRepository.save(c));
    }

    public CursoDTO update(Integer id, CursoDTO dto) {
        if (id == null || dto == null || dto.getProfesorId() == null) {
            return null;
        }

        Optional<Curso> cOpt = cursoRepository.findById(id);
        Optional<Profesor> pOpt = profesorRepository.findById(dto.getProfesorId());

        if (!cOpt.isPresent() || !pOpt.isPresent()) {
            return null;
        }

        Curso c = cOpt.get();
        c.setNombre(dto.getNombre());
        c.setDescripcion(dto.getDescripcion());      
        c.setProfesor(pOpt.get());

        return toDTO(cursoRepository.save(c));
    }

    public boolean delete(Integer id) {
        if (id == null || !cursoRepository.existsById(id)) {
            return false;
        }
        cursoRepository.deleteById(id);
        return true;
    }

    private CursoDTO toDTO(Curso c) {
        CursoDTO dto = new CursoDTO();
        dto.setId(c.getId());
        dto.setNombre(c.getNombre());
        dto.setDescripcion(c.getDescripcion());       // <<--- NECESARIO
        dto.setProfesorId(c.getProfesor() != null ? c.getProfesor().getId() : null);
        return dto;
    }
}

