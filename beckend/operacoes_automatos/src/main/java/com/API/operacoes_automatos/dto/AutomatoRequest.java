package com.API.operacoes_automatos.dto;

import java.util.List;

public record AutomatoRequest(
    List<EstadoRequest> estados,
    List<TransicaoRequest> transicoes
) {}
