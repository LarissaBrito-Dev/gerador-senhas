export default function MensagemErro({ id, texto }) {
  if (!texto) return null

  return (
    <p id={id} className="erro" role="alert">
      ⚠ Erro: {texto}
    </p>
  )
}
