package com.API.operacoes_automatos.dto;

public record EstadoRequest(
    int id,
    String nome,
    boolean inicial,
    boolean fin
) {}
