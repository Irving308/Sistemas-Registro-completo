package com.UAM.Sistema_Registro.Service;

import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.UAM.Sistema_Registro.Model.dto.ProfesorDTO;
import com.UAM.Sistema_Registro.Model.entities.Profesor;
import com.UAM.Sistema_Registro.Repository.ProfesorRepository;

@Service
public class ProfesorService {

    @Autowired
    private ProfesorRepository profesorRepository;

    public List<ProfesorDTO> findAll() {
        return profesorRepository.findAll()
                .stream()
                .map(this::toDTO)
                .collect(Collectors.toList());
    }

    public ProfesorDTO findById(Integer id) {
        if (id == null) {
            return null;
        }
        Optional<Profesor> p = profesorRepository.findById(id);
        return p.map(this::toDTO).orElse(null);
    }

    public ProfesorDTO create(ProfesorDTO dto) {
        if (dto == null) {
            return null;
        }

        Profesor p = new Profesor();
        p.setNombre(dto.getNombre());
        p.setApellido(dto.getApellido());
        p.setEmail(dto.getEmail());

        Profesor saved = profesorRepository.save(p);
        return toDTO(saved);
    }

    public ProfesorDTO update(Integer id, ProfesorDTO dto) {
        if (id == null || dto == null) {
            return null;
        }

        Optional<Profesor> opt = profesorRepository.findById(id);
        if (!opt.isPresent()) {
            return null;
        }

        Profesor p = opt.get();
        p.setNombre(dto.getNombre());
        p.setApellido(dto.getApellido());
        p.setEmail(dto.getEmail());

        return toDTO(profesorRepository.save(p));
    }

    public boolean delete(Integer id) {
        if (id == null || !profesorRepository.existsById(id)) {
            return false;
        }
        profesorRepository.deleteById(id);
        return true;
    }

    private ProfesorDTO toDTO(Profesor p) {
        ProfesorDTO dto = new ProfesorDTO();
        dto.setId(p.getId());
        dto.setNombre(p.getNombre());
        dto.setApellido(p.getApellido());
        dto.setEmail(p.getEmail());
        return dto;
    }
}
