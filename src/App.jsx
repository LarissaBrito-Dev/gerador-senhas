import { useEffect, useState } from 'react'
import Header from './components/Header.jsx'
import Formulario from './components/Formulario.jsx'
import Resultado from './components/Resultado.jsx'
import Instrucoes from './components/Instrucoes.jsx'
import Footer from './components/Footer.jsx'
import { TIPOS, avaliarForca, gerarSenha, validar } from './utils/senha.js'

const CHAVE = 'gerador-senhas:preferencias'
const PADRAO = { tamanho: '16', tipos: TIPOS.map((tipo) => tipo.id) }

function lerPreferencias() {
  try {
    const salvas = JSON.parse(localStorage.getItem(CHAVE))
    if (typeof salvas?.tamanho === 'string' && Array.isArray(salvas.tipos)) return salvas
  } catch {
    // dado inválido ou armazenamento bloqueado: usa o padrão
  }
  return PADRAO
}

export default function App() {
  const [preferencias, setPreferencias] = useState(lerPreferencias)
  const [erros, setErros] = useState({})
  const [resultado, setResultado] = useState(null)
  const { tamanho, tipos } = preferencias

  // Efeito colateral: salva só as preferências. A senha nunca é armazenada.
  useEffect(() => {
    try {
      localStorage.setItem(CHAVE, JSON.stringify(preferencias))
    } catch {
      // armazenamento bloqueado: o app continua funcionando
    }
  }, [preferencias])

  // Ao mudar uma opção, apaga o resultado antigo e o erro daquele campo
  function alterar(campo, valor) {
    setPreferencias({ ...preferencias, [campo]: valor })
    setErros({ ...erros, [campo]: undefined })
    setResultado(null)
  }

  function alternarTipo(id) {
    const novos = tipos.includes(id) ? tipos.filter((tipo) => tipo !== id) : [...tipos, id]
    alterar('tipos', novos)
  }

  function gerar(evento) {
    evento.preventDefault()
    const novosErros = validar(tamanho, tipos)
    setErros(novosErros)

    if (Object.keys(novosErros).length > 0) {
      setResultado(null)
      return
    }
    setResultado({
      senha: gerarSenha(Number(tamanho), tipos),
      forca: avaliarForca(Number(tamanho), tipos),
    })
  }

  function limpar() {
    setPreferencias(PADRAO)
    setErros({})
    setResultado(null)
  }

  return (
    <>
      <Header />
      <main>
        <section className="cartao" aria-labelledby="titulo-ferramenta">
          <h2 id="titulo-ferramenta">Criar senha</h2>
          <Formulario
            tamanho={tamanho}
            selecionados={tipos}
            erros={erros}
            onTamanho={(valor) => alterar('tamanho', valor)}
            onTipo={alternarTipo}
            onGerar={gerar}
            onLimpar={limpar}
          />
          {/* key: uma senha nova reinicia o aviso de "copiada" */}
          <Resultado key={resultado?.senha} resultado={resultado} />
        </section>
        <Instrucoes />
      </main>
      <Footer nome="Larissa" site="https://github.com/LarissaBrito-Dev" />
    </>
  )
}
