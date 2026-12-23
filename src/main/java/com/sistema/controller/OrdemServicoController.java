package com.sistema.controller;

import com.sistema.model.Cliente;
import com.sistema.model.Funcionario;
import com.sistema.model.OrdemServico;
import com.sistema.repository.ClienteRepository;
import com.sistema.repository.FuncionarioRepository;
import com.sistema.repository.OrdemServicoRepository;
import com.sistema.model.HistoricoOrdem;
import com.sistema.repository.HistoricoOrdemRepository;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;

@RestController
@RequestMapping("/ordens")
@CrossOrigin(origins = "*")
public class OrdemServicoController {

    private final OrdemServicoRepository repo;
    private final ClienteRepository clienteRepository;
    private final FuncionarioRepository funcionarioRepository;
    private final HistoricoOrdemRepository historicoRepository;

    public OrdemServicoController(
            OrdemServicoRepository repo,
            ClienteRepository clienteRepository,
            FuncionarioRepository funcionarioRepository,
            HistoricoOrdemRepository historicoRepository) {
        this.repo = repo;
        this.clienteRepository = clienteRepository;
        this.funcionarioRepository = funcionarioRepository;
        this.historicoRepository = historicoRepository;
    }

    @GetMapping
    public Page<OrdemServico> listar(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size) {

        Pageable pageable = PageRequest.of(page, size);

        return repo.findAll(pageable);
    }

    @GetMapping("/{id}")
    public ResponseEntity<?> buscarPorId(
            @PathVariable("id") Long id) {

        OrdemServico ordem = repo.findById(id).orElse(null);

        if (ordem == null) {
            return ResponseEntity.notFound().build();
        }

        return ResponseEntity.ok(ordem);
    }

    @GetMapping("/{id}/historico")
    public ResponseEntity<?> buscarHistorico(@PathVariable("id") Long id) {

        if (!repo.existsById(id)) {
            return ResponseEntity.notFound().build();
        }

        return ResponseEntity.ok(
                historicoRepository.findByOrdemIdOrderByDataHoraDesc(id));
    }

    @PostMapping
    public OrdemServico abrir(@RequestBody OrdemServico ordem) {

        ordem.setDataAbertura(LocalDateTime.now());
        ordem.setStatus("ABERTA");

        OrdemServico ordemSalva = repo.save(ordem);

        HistoricoOrdem historico = new HistoricoOrdem();

        historico.setOrdem(ordemSalva);
        historico.setAcao("CRIACAO_OS");
        historico.setUsuario("Sistema");
        historico.setDataHora(LocalDateTime.now());

        historicoRepository.save(historico);

        return ordemSalva;
    }

    @PutMapping("/{id}")
    public ResponseEntity<?> atualizar(
            @PathVariable("id") Long id,
            @RequestBody OrdemServico dados) {

        OrdemServico ordem = repo.findById(id).orElse(null);

        if (ordem == null) {
            return ResponseEntity.notFound().build();
        }

        String descricaoAnterior = ordem.getDescricao();

        if (dados.getDescricao() != null &&
                !dados.getDescricao().equals(descricaoAnterior)) {

            HistoricoOrdem historico = new HistoricoOrdem(
                    "ALTERACAO_DESCRICAO",
                    descricaoAnterior,
                    dados.getDescricao(),
                    "Sistema",
                    ordem);

            historicoRepository.save(historico);

            ordem.setDescricao(dados.getDescricao());
        }

        if (dados.getStatus() != null && !dados.getStatus().isBlank()) {
            ordem.setStatus(dados.getStatus());
        }

        String clienteAnterior = ordem.getCliente() != null
                ? ordem.getCliente().getNome()
                : "Sem cliente";

        if (dados.getCliente() != null &&
                dados.getCliente().getId() != null) {

            Long clienteId = dados.getCliente().getId();
            Cliente cliente = clienteRepository
                    .findById(clienteId)
                    .orElse(null);

            if (cliente != null &&
                    !cliente.getNome().equals(clienteAnterior)) {

                HistoricoOrdem historico = new HistoricoOrdem(
                        "ALTERACAO_CLIENTE",
                        clienteAnterior,
                        cliente.getNome(),
                        "Sistema",
                        ordem);

                historicoRepository.save(historico);
            }

            ordem.setCliente(cliente);
        }

        String funcionarioAnterior = ordem.getFuncionario() != null
                ? ordem.getFuncionario().getNome()
                : "Sem funcionário";

        if (dados.getFuncionario() != null &&
                dados.getFuncionario().getId() != null) {

            Long funcionarioId = dados.getFuncionario().getId();
            Funcionario funcionario = funcionarioRepository
                    .findById(funcionarioId)
                    .orElse(null);

            if (funcionario != null &&
                    !funcionario.getNome().equals(funcionarioAnterior)) {

                HistoricoOrdem historico = new HistoricoOrdem(
                        "ALTERACAO_FUNCIONARIO",
                        funcionarioAnterior,
                        funcionario.getNome(),
                        "Sistema",
                        ordem);

                historicoRepository.save(historico);
            }

            ordem.setFuncionario(funcionario);
        }

        return ResponseEntity.ok(repo.save(ordem));
    }

    @PutMapping("/{id}/status")
    public ResponseEntity<?> atualizarStatus(
            @PathVariable("id") Long id,
            @RequestBody OrdemServico dados) {

        OrdemServico ordem = repo.findById(id).orElse(null);

        if (ordem == null) {
            return ResponseEntity.notFound().build();
        }

        String statusAnterior = ordem.getStatus();

        if (dados.getStatus() == null || dados.getStatus().isBlank()) {
            return ResponseEntity.badRequest().body("Status inválido");
        }

        ordem.setStatus(dados.getStatus());

        // SE FINALIZAR
        if (dados.getStatus().equals("FINALIZADA") ||
                dados.getStatus().equals("ENTREGUE")) {

            if (ordem.getDataFechamento() == null) {
                ordem.setDataFechamento(LocalDateTime.now());
            }

        } else {

            ordem.setDataFechamento(null);
        }

        HistoricoOrdem historico = new HistoricoOrdem(
                "ALTERACAO_STATUS",
                statusAnterior,
                ordem.getStatus(),
                "Sistema",
                ordem);

        OrdemServico ordemSalva = repo.save(ordem);

        historicoRepository.save(historico);

        return ResponseEntity.ok(ordemSalva);
    }

    @PutMapping("/{id}/fechar")
    public OrdemServico fechar(@PathVariable("id") Long id) {
        OrdemServico ordem = repo.findById(id).orElseThrow();

        ordem.setStatus("FECHADA");
        ordem.setDataFechamento(LocalDateTime.now());

        return repo.save(ordem);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> excluir(@PathVariable("id") Long id) {
        if (!repo.existsById(id)) {
            return ResponseEntity.notFound().build();
        }

        repo.deleteById(id);

        return ResponseEntity.ok().build();
    }
}