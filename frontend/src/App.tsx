import { useState } from 'react'
import { useAutomato } from './hooks/useAutomato'
import { Canvas } from './components/Canvas/Canvas'
import { Toolbar } from './components/Toolbar/Toolbar'
import { Library } from './components/Library/Library'
import { TransitionModal } from './components/TransitionModal/TransitionModal'
import { SelectModal } from './components/SelectModal/SelectModal'
import { Resultado } from './components/Resultado/Resultado'
import './App.css'

function App() {
  const {
    automato,
    biblioteca,
    ferramenta,
    estadoSelecionado,
    resultado,
    erro,
    selecionandoParaOperacao,
    automaSelecionados,
    operacaoPendente,
    setFerramenta,
    setEstadoSelecionado,
    adicionarEstado,
    removerEstado,
    moverEstado,
    adicionarTransicao,
    removerTransicao,
    toggleFinal,
    limparCanvas,
    salvarNaBiblioteca,
    carregarDaBiblioteca,
    removerDaBiblioteca,
    executarOperacao,
    iniciarSelecaoOperacao,
    selecionarParaOperacao,
    confirmarOperacao,
    cancelarSelecao
  } = useAutomato()

  const [modalTransicaoAberto, setModalTransicaoAberto] = useState(false)
  const [transicaoPendente, setTransicaoPendente] = useState<{ de: number; para: number } | null>(null)

  const handleAdicionarTransicao = (de: number, para: number) => {
    setTransicaoPendente({ de, para })
    setModalTransicaoAberto(true)
  }

  const handleConfirmarTransicao = (simbolo: string) => {
    if (transicaoPendente) {
      adicionarTransicao(transicaoPendente.de, transicaoPendente.para, simbolo)
    }
    setModalTransicaoAberto(false)
    setTransicaoPendente(null)
  }

  const handleCancelarTransicao = () => {
    setModalTransicaoAberto(false)
    setTransicaoPendente(null)
  }

  const handleSalvar = () => {
    const nome = prompt('Nome do autômato:')
    if (nome) salvarNaBiblioteca(nome)
  }

  const handleMinimizar = () => {
    executarOperacao('minimizar')
  }

  return (
    <div className="app">
      <Toolbar
        ferramenta={ferramenta}
        onMudarFerramenta={setFerramenta}
        onLimpar={limparCanvas}
        onSalvar={handleSalvar}
        onMinimizar={handleMinimizar}
        onUniao={() => iniciarSelecaoOperacao('União')}
        onDiferenca={() => iniciarSelecaoOperacao('Diferença')}
        onInterseccao={() => iniciarSelecaoOperacao('Interseção')}
      />

      <div className="app-content">
        <div className="app-canvas-area">
          <Canvas
            automato={automato}
            ferramenta={ferramenta}
            estadoSelecionado={estadoSelecionado}
            onAdicionarEstado={adicionarEstado}
            onRemoverEstado={removerEstado}
            onMoverEstado={moverEstado}
            onAdicionarTransicao={handleAdicionarTransicao}
            onRemoverTransicao={removerTransicao}
            onToggleFinal={toggleFinal}
            onSelecionarEstado={setEstadoSelecionado}
          />
          <Resultado
            resultado={resultado}
            erro={erro}
            onCarregarResultado={() => {
              if (resultado) {
                const novoAutomato = {
                  estados: resultado.estados.map((e, i) => ({
                    ...e,
                    x: 200 + (i % 3) * 150,
                    y: 200 + Math.floor(i / 3) * 150
                  })),
                  transicoes: resultado.transicoes
                }
                // @ts-ignore
                setEstadoSelecionado(null)
              }
            }}
            onFechar={() => {}}
          />
        </div>

        <Library
          biblioteca={biblioteca}
          modoSelecao={selecionandoParaOperacao}
          automaSelecionados={automaSelecionados}
          onSalvar={salvarNaBiblioteca}
          onCarregar={carregarDaBiblioteca}
          onRemover={removerDaBiblioteca}
          onSelecionar={selecionarParaOperacao}
        />
      </div>

      <TransitionModal
        aberto={modalTransicaoAberto}
        onConfirmar={handleConfirmarTransicao}
        onCancelar={handleCancelarTransicao}
      />

      <SelectModal
        aberto={selecionandoParaOperacao}
        operacao={operacaoPendente || ''}
        biblioteca={biblioteca}
        selecionados={automaSelecionados}
        onSelecionar={selecionarParaOperacao}
        onConfirmar={confirmarOperacao}
        onCancelar={cancelarSelecao}
      />
    </div>
  )
}

export default App
