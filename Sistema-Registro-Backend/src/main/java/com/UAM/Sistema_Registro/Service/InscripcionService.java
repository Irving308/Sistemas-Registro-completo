package com.UAM.Sistema_Registro.Service;

import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.UAM.Sistema_Registro.Model.dto.InscripcionDTO;
import com.UAM.Sistema_Registro.Model.entities.Curso;
import com.UAM.Sistema_Registro.Model.entities.Estudiante;
import com.UAM.Sistema_Registro.Model.entities.Inscripcion;
import com.UAM.Sistema_Registro.Repository.CursoRepository;
import com.UAM.Sistema_Registro.Repository.EstudianteRepository;
import com.UAM.Sistema_Registro.Repository.InscripcionRepository;

@Service
public class InscripcionService {

    @Autowired
    private InscripcionRepository inscripcionRepository;

    @Autowired
    private EstudianteRepository estudianteRepository;

    @Autowired
    private CursoRepository cursoRepository;

    public List<InscripcionDTO> findAll() {
        return inscripcionRepository.findAll()
                .stream()
                .map(this::toDTO)
                .collect(Collectors.toList());
    }

    public InscripcionDTO findById(Integer id) {
        if (id == null) {
            return null;
        }
        Optional<Inscripcion> insc = inscripcionRepository.findById(id);
        return insc.map(this::toDTO).orElse(null);
    }

    public InscripcionDTO create(InscripcionDTO dto) {
        if (dto == null || dto.getEstudianteId() == null || dto.getCursoId() == null) {
            return null;
        }

        Optional<Estudiante> e = estudianteRepository.findById(dto.getEstudianteId());
        Optional<Curso> c = cursoRepository.findById(dto.getCursoId());

        if (!e.isPresent() || !c.isPresent()) {
            return null;
        }

        Inscripcion insc = new Inscripcion();
        insc.setFechaInscripcion(dto.getFechaInscripcion());
        insc.setEstudiante(e.get());
        insc.setCurso(c.get());

        return toDTO(inscripcionRepository.save(insc));
    }

    public InscripcionDTO update(Integer id, InscripcionDTO dto) {
        if (id == null || dto == null) {
            return null;
        }

        Optional<Inscripcion> inscOpt = inscripcionRepository.findById(id);
        if (!inscOpt.isPresent()) {
            return null;
        }

        Optional<Estudiante> e = estudianteRepository.findById(dto.getEstudianteId());
        Optional<Curso> c = cursoRepository.findById(dto.getCursoId());

        if (!e.isPresent() || !c.isPresent()) {
            return null;
        }

        Inscripcion insc = inscOpt.get();
        insc.setFechaInscripcion(dto.getFechaInscripcion());
        insc.setEstudiante(e.get());
        insc.setCurso(c.get());

        return toDTO(inscripcionRepository.save(insc));
    }

    public boolean delete(Integer id) {
        if (id == null || !inscripcionRepository.existsById(id)) {
            return false;
        }
        inscripcionRepository.deleteById(id);
        return true;
    }

    private InscripcionDTO toDTO(Inscripcion i) {
        InscripcionDTO dto = new InscripcionDTO();
        dto.setId(i.getId());
        dto.setFechaInscripcion(i.getFechaInscripcion());
        dto.setEstudianteId(i.getEstudiante().getId());
        dto.setCursoId(i.getCurso().getId());
        return dto;
    }
}
