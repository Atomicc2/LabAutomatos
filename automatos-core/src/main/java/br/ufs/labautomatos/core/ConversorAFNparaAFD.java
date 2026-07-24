package br.ufs.labautomatos.core;

import java.util.*;

public class ConversorAFNparaAFD {

    public AutomatoFinito converter(AutomatoFinito afn) {
        AutomatoFinito afd = new AutomatoFinito();

        boolean temInicial = false;
        for (Estado e : afn.getEstados()) {
            if (e.isInicial()) { temInicial = true; break; }
        }
        if (!temInicial) {
            throw new IllegalArgumentException("Automato sem estado inicial.");
        }

        for (String s : afn.getAlfabeto()) {
            if (s != null && !s.isEmpty()) {
                afd.getAlfabeto().add(s);
            }
        }

        Map<Set<Integer>, Integer> nomesEstados = new HashMap<>();
        Queue<Set<Integer>> filaDeProcessamento = new LinkedList<>();

        Set<Integer> conjuntoInicial = new HashSet<>();
        for (Estado e : afn.getEstados()) {
            if (e.isInicial()) {
                conjuntoInicial.add(e.getId());
                break;
            }
        }
        conjuntoInicial = afn.fechoEpsilon(conjuntoInicial);

        int numeroEstado = 0;

        nomesEstados.put(conjuntoInicial, numeroEstado);

        Estado estadoS0 = new Estado(numeroEstado, "S" + numeroEstado, true, false);

        if (afn.conjuntoContemFinal(conjuntoInicial)) {
            estadoS0.setFinal_(true);
        }

        afd.getEstados().add(estadoS0);

        filaDeProcessamento.add(conjuntoInicial);
        numeroEstado++;

        while (!filaDeProcessamento.isEmpty()) {
            Set<Integer> conjuntoAtual = filaDeProcessamento.poll();
            int nomeAtual = nomesEstados.get(conjuntoAtual);

            for (String simbolo : afd.getAlfabeto()) {
                Set<Integer> conjuntoMovimento = new HashSet<>();

                for (int estado : conjuntoAtual) {
                    conjuntoMovimento.addAll(afn.moverComSimbolo(estado, simbolo));
                }

                Set<Integer> fechoEpsilon = afn.fechoEpsilon(conjuntoMovimento);

                if (!nomesEstados.containsKey(fechoEpsilon)) {
                    int novoId = numeroEstado++;
                    nomesEstados.put(fechoEpsilon, novoId);
                    Estado novoEstado = new Estado(novoId, "S" + novoId, false, false);

                    if (afn.conjuntoContemFinal(fechoEpsilon)) {
                        novoEstado.setFinal_(true);
                    }

                    afd.getEstados().add(novoEstado);
                    filaDeProcessamento.add(fechoEpsilon);
                }

                afd.getTransicoes().add(new Transicao(nomeAtual, nomesEstados.get(fechoEpsilon), simbolo));
            }
        }

        return afd;
    }
}
