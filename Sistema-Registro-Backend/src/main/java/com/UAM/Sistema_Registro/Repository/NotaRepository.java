package com.UAM.Sistema_Registro.Repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.UAM.Sistema_Registro.Model.entities.Nota;

public interface NotaRepository extends JpaRepository<Nota, Integer> {

}
