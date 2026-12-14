// Componente reutilizável: uma caixa de marcação com rótulo
export default function Opcao({ rotulo, marcada, onAlternar }) {
  return (
    <label className="opcao">
      <input type="checkbox" checked={marcada} onChange={onAlternar} />
      {rotulo}
    </label>
  )
}
