package com.API.operacoes_automatos.controller;

import com.API.operacoes_automatos.dto.AutomatoRequest;
import com.API.operacoes_automatos.dto.AutomatoResponse;
import com.API.operacoes_automatos.dto.EstadoRequest;
import com.API.operacoes_automatos.dto.TransicaoRequest;
import br.ufs.labautomatos.core.AutomatoFinito;
import br.ufs.labautomatos.core.Estado;
import br.ufs.labautomatos.core.Transicao;
import br.ufs.labautomatos.core.OperacoesAutomato;
import org.springframework.web.bind.annotation.*;

import java.util.ArrayList;
import java.util.List;

@RestController
@RequestMapping("/api/automatos")
public class AutomatoController {

    @PostMapping("/uniao")
    public AutomatoResponse uniao(@RequestBody List<AutomatoRequest> request) {
        AutomatoFinito a1 = toAutomato(request.get(0));
        AutomatoFinito a2 = toAutomato(request.get(1));
        return toResponse(OperacoesAutomato.uniao(a1, a2));
    }

    @PostMapping("/diferenca")
    public AutomatoResponse diferenca(@RequestBody List<AutomatoRequest> request) {
        AutomatoFinito a1 = toAutomato(request.get(0));
        AutomatoFinito a2 = toAutomato(request.get(1));
        return toResponse(OperacoesAutomato.diferenca(a1, a2));
    }

    @PostMapping("/interseccao")
    public AutomatoResponse interseccao(@RequestBody List<AutomatoRequest> request) {
        AutomatoFinito a1 = toAutomato(request.get(0));
        AutomatoFinito a2 = toAutomato(request.get(1));
        return toResponse(OperacoesAutomato.interseccao(a1, a2));
    }

    @PostMapping("/minimizar")
    public AutomatoResponse minimizar(@RequestBody AutomatoRequest request) {
        AutomatoFinito a = toAutomato(request);
        return toResponse(OperacoesAutomato.minimizar(a));
    }

    private AutomatoFinito toAutomato(AutomatoRequest request) {
        List<Estado> estados = new ArrayList<>();
        for (EstadoRequest e : request.estados()) {
            estados.add(new Estado(e.id(), e.nome(), e.inicial(), e.fin()));
        }

        List<Transicao> transicoes = new ArrayList<>();
        for (TransicaoRequest t : request.transicoes()) {
            transicoes.add(new Transicao(t.de(), t.para(), t.simbolo()));
        }

        return new AutomatoFinito(estados, transicoes);
    }

    private AutomatoResponse toResponse(AutomatoFinito automato) {
        List<AutomatoResponse.EstadoResponse> estados = new ArrayList<>();
        for (Estado e : automato.getEstados()) {
            estados.add(new AutomatoResponse.EstadoResponse(
                e.getId(), e.getNome(), e.isInicial(), e.isFinal_()
            ));
        }

        List<AutomatoResponse.TransicaoResponse> transicoes = new ArrayList<>();
        for (Transicao t : automato.getTransicoes()) {
            transicoes.add(new AutomatoResponse.TransicaoResponse(
                t.getDe(), t.getPara(), t.getSimbolo()
            ));
        }

        return new AutomatoResponse(estados, transicoes, automato.getAlfabeto());
    }
}
