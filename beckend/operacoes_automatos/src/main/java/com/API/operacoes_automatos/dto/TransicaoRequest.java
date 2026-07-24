package com.API.operacoes_automatos.dto;

public record TransicaoRequest(
    int de,
    int para,
    String simbolo
) {}
