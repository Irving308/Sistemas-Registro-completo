package com.UAM.Sistema_Registro.Service;

import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.UAM.Sistema_Registro.Model.dto.NotaDTO;
import com.UAM.Sistema_Registro.Model.entities.Curso;
import com.UAM.Sistema_Registro.Model.entities.Estudiante;
import com.UAM.Sistema_Registro.Model.entities.Nota;
import com.UAM.Sistema_Registro.Repository.CursoRepository;
import com.UAM.Sistema_Registro.Repository.EstudianteRepository;
import com.UAM.Sistema_Registro.Repository.NotaRepository;

@Service
public class NotaService {

    @Autowired
    private NotaRepository notaRepository;

    @Autowired
    private CursoRepository cursoRepository;

    @Autowired
    private EstudianteRepository estudianteRepository;

    public List<NotaDTO> findAll() {
        return notaRepository.findAll()
                .stream()
                .map(this::toDTO)
                .collect(Collectors.toList());
    }

    public NotaDTO findById(Integer id) {
        if (id == null) {
            return null;
        }
        Optional<Nota> n = notaRepository.findById(id);
        return n.map(this::toDTO).orElse(null);
    }

    public NotaDTO create(NotaDTO dto) {
        if (dto == null || dto.getCursoId() == null || dto.getEstudianteId() == null) {
            return null;
        }

        Optional<Curso> curso = cursoRepository.findById(dto.getCursoId());
        Optional<Estudiante> estudiante = estudianteRepository.findById(dto.getEstudianteId());

        if (!curso.isPresent() || !estudiante.isPresent()) {
            return null;
        }

        Nota n = new Nota();
        n.setNota(dto.getNota());
        n.setTipoEvaluacion(dto.getTipoEvaluacion());
        n.setCurso(curso.get());
        n.setEstudiante(estudiante.get());

        return toDTO(notaRepository.save(n));
    }

    public NotaDTO update(Integer id, NotaDTO dto) {
        if (id == null || dto == null) {
            return null;
        }

        Optional<Nota> nOpt = notaRepository.findById(id);
        if (!nOpt.isPresent()) {
            return null;
        }

        Optional<Curso> curso = cursoRepository.findById(dto.getCursoId());
        Optional<Estudiante> estudiante = estudianteRepository.findById(dto.getEstudianteId());

        if (!curso.isPresent() || !estudiante.isPresent()) {
            return null;
        }

        Nota n = nOpt.get();
        n.setNota(dto.getNota());
        n.setTipoEvaluacion(dto.getTipoEvaluacion());
        n.setCurso(curso.get());
        n.setEstudiante(estudiante.get());

        return toDTO(notaRepository.save(n));
    }

    public boolean delete(Integer id) {
        if (id == null || !notaRepository.existsById(id)) {
            return false;
        }
        notaRepository.deleteById(id);
        return true;
    }

    private NotaDTO toDTO(Nota n) {
        NotaDTO dto = new NotaDTO();
        dto.setId(n.getId());
        dto.setNota(n.getNota());
        dto.setTipoEvaluacion(n.getTipoEvaluacion());
        dto.setCursoId(n.getCurso() != null ? n.getCurso().getId() : null);
        dto.setEstudianteId(n.getEstudiante() != null ? n.getEstudiante().getId() : null);
        return dto;
    }
}
