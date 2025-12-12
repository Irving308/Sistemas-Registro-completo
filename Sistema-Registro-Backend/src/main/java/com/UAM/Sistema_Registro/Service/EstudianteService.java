package com.UAM.Sistema_Registro.Service;

import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.UAM.Sistema_Registro.Model.dto.EstudianteDTO;
import com.UAM.Sistema_Registro.Model.entities.Estudiante;
import com.UAM.Sistema_Registro.Repository.EstudianteRepository;

@Service
public class EstudianteService {

    @Autowired
    private EstudianteRepository estudianteRepository;

    public List<EstudianteDTO> findAll() {
        return estudianteRepository.findAll()
                .stream()
                .map(this::toDTO)
                .collect(Collectors.toList());
    }

    public EstudianteDTO findById(Integer id) {
        if (id == null) {
            return null;
        }
        Optional<Estudiante> e = estudianteRepository.findById(id);
        return e.map(this::toDTO).orElse(null);
    }

    public EstudianteDTO create(EstudianteDTO dto) {
        if (dto == null) {
            return null;
        }
        Estudiante e = new Estudiante();
        e.setNombre(dto.getNombre());
        e.setApellido(dto.getApellido());
        e.setEmail(dto.getEmail());
        e.setFechaNacimiento(dto.getFechaNacimiento()); 

        Estudiante saved = estudianteRepository.save(e);
        return toDTO(saved);
    }

    public EstudianteDTO update(Integer id, EstudianteDTO dto) {
        if (id == null || dto == null) {
            return null;
        }
        Optional<Estudiante> opt = estudianteRepository.findById(id);
        if (!opt.isPresent()) {
            return null;
        }
        Estudiante e = opt.get();
        e.setNombre(dto.getNombre());
        e.setApellido(dto.getApellido());
        e.setEmail(dto.getEmail());
        e.setFechaNacimiento(dto.getFechaNacimiento()); // *** IMPORTANTE ***

        return toDTO(estudianteRepository.save(e));
    }

    public boolean delete(Integer id) {
        if (id == null || !estudianteRepository.existsById(id)) {
            return false;
        }
        estudianteRepository.deleteById(id);
        return true;
    }

    private EstudianteDTO toDTO(Estudiante e) {
        EstudianteDTO dto = new EstudianteDTO();
        dto.setId(e.getId());
        dto.setNombre(e.getNombre());
        dto.setApellido(e.getApellido());
        dto.setEmail(e.getEmail());
        dto.setFechaNacimiento(e.getFechaNacimiento()); 

        return dto;
    }
}
