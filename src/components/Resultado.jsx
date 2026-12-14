import { useState } from 'react'

export default function Resultado({ resultado }) {
  const [aviso, setAviso] = useState('')

  // Renderização condicional: estado vazio antes de gerar
  if (!resultado) {
    return <p className="vazio">Escolha as opções e toque em Gerar senha.</p>
  }

  const { senha, forca } = resultado

  async function copiar() {
    try {
      await navigator.clipboard.writeText(senha) // Clipboard API (assíncrona)
      setAviso('✓ Senha copiada.')
    } catch {
      setAviso('⚠ Não foi possível copiar. Selecione a senha e copie manualmente.')
    }
  }

  return (
    <div className="resultado">
      <h3>Sua senha</h3>
      <output className="senha">{senha}</output>
      <p className={`forca ${forca.nivel}`} role="status">
        Força estimada: <strong>{forca.texto}</strong>
        <meter min="0" max="3" value={forca.valor} aria-hidden="true" />
      </p>
      <button type="button" onClick={copiar}>
        Copiar senha
      </button>
      <p role="status">{aviso}</p>
    </div>
  )
}
