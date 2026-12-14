import Opcao from './Opcao.jsx'
import MensagemErro from './MensagemErro.jsx'
import { MAXIMO, MINIMO, TIPOS } from '../utils/senha.js'

export default function Formulario({
  tamanho, selecionados, erros, onTamanho, onTipo, onGerar, onLimpar,
}) {
  return (
    <form onSubmit={onGerar} noValidate>
      <label htmlFor="tamanho" className="rotulo">
        Tamanho ({MINIMO} a {MAXIMO} caracteres)
      </label>
      <input
        id="tamanho"
        className="numero"
        type="number"
        inputMode="numeric"
        min={MINIMO}
        max={MAXIMO}
        value={tamanho}
        onChange={(evento) => onTamanho(evento.target.value)}
        aria-invalid={Boolean(erros.tamanho)}
        aria-describedby={erros.tamanho ? 'erro-tamanho' : undefined}
      />
      <MensagemErro id="erro-tamanho" texto={erros.tamanho} />

      <fieldset aria-describedby={erros.tipos ? 'erro-tipos' : undefined}>
        <legend className="rotulo">Tipos de caracteres</legend>
        {TIPOS.map((tipo) => (
          <Opcao
            key={tipo.id}
            rotulo={tipo.rotulo}
            marcada={selecionados.includes(tipo.id)}
            onAlternar={() => onTipo(tipo.id)}
          />
        ))}
      </fieldset>
      <MensagemErro id="erro-tipos" texto={erros.tipos} />

      <div className="botoes">
        <button type="submit">Gerar senha</button>
        <button type="button" className="secundario" onClick={onLimpar}>
          Limpar
        </button>
      </div>
    </form>
  )
}
