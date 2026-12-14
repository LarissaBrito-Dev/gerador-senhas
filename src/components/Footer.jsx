export default function Footer({ nome, site }) {
  return (
    <footer>
      <p>
        Desenvolvido por {nome} ·{' '}
        <a href={site} target="_blank" rel="noreferrer">
          Site pessoal
        </a>
      </p>
    </footer>
  )
}
