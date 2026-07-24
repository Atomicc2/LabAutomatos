package com.API.operacoes_automatos.dto;

import java.util.List;
import java.util.Set;

public record AutomatoResponse(
    List<EstadoResponse> estados,
    List<TransicaoResponse> transicoes,
    Set<String> alfabeto
) {
    public record EstadoResponse(
        int id,
        String nome,
        boolean inicial,
        boolean fin
   ) {}

    public record TransicaoResponse(
        int de,
        int para,
        String simbolo
   ) {}
}
