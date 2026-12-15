# Gerador de Senhas

Aplicação web em React (Mobile First) para criar senhas fortes e personalizadas.

- **Problema:** senhas fracas ou repetidas.
- **Público:** quem cria contas em sites e aplicativos.
- **Tarefa:** gerar uma senha e copiá-la.

## Funcionalidades
- Tamanho de 8 a 64 caracteres
- Maiúsculas, minúsculas, números e símbolos
- Validação com mensagens de erro
- Indicador de força (estimativa)
- Cópia da senha e botão Limpar
- Preferências salvas no navegador (a senha nunca é salva)

## Recursos do navegador
- Web Crypto API (`crypto.getRandomValues`): sorteio seguro
- Clipboard API: cópia
- `localStorage`: preferências

## Executar
Requer Node.js 20.19+ ou 22.12+.

    npm install
    npm run dev

Versão de produção:

    npm run build
    npm run preview

## Personalizar
Em `src/App.jsx`, altere `<Footer nome="SEU NOME" site="https://seusite.com" />`.

## Publicar no GitHub Pages
1. Crie um repositório público vazio chamado `gerador-senhas`.
2. No repositório: Settings > Pages > Source > **GitHub Actions**.
3. Na pasta do projeto:

        git init
        git add .
        git commit -m "Gerador de senhas"
        git branch -M main
        git remote add origin https://github.com/SEU_USUARIO/gerador-senhas.git
        git push -u origin main

4. Acompanhe na aba **Actions**. Endereço: `https://SEU_USUARIO.github.io/gerador-senhas/`

## Conceitos de React
| Conceito | Onde |
|---|---|
| Componentes reutilizáveis e props | `src/components/` |
| `useState` | `App.jsx`, `Resultado.jsx` |
| `useEffect` | `App.jsx` (salvar preferências) |
| Eventos e campos controlados | `Formulario.jsx`, `Opcao.jsx` |
| Renderização condicional | `Resultado.jsx`, `MensagemErro.jsx` |
| Listas com `key` | `Formulario.jsx` |
| Operação assíncrona | `Resultado.jsx` (copiar) |

## Limitações
- A força é uma estimativa por tamanho e variedade; não verifica vazamentos.
- A cópia exige HTTPS ou localhost.

## Tecnologias
- React
- Vite
- JavaScript
- HTML e CSS (Mobile First)
- Web Crypto API, Clipboard API e localStorage
- GitHub Actions e GitHub Pages

## Links
- Repositório: https://github.com/LarissaBrito-Dev/gerador-senhas
- Aplicação: https://larissabrito-dev.github.io/gerador-senhas/
