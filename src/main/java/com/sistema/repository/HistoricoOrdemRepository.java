package com.sistema.repository;

import com.sistema.model.HistoricoOrdem;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface HistoricoOrdemRepository
        extends JpaRepository<HistoricoOrdem, Long> {
    List<HistoricoOrdem> findByOrdemIdOrderByDataHoraDesc(Long ordemId);
}