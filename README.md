# Dashboard de Controle Financeiro

Dashboard pessoal para acompanhar receitas, despesas, saldo e categorias, com visual neon em roxo, verde-ciano e rosa claro.

## Funcionalidades

- Resumo mensal com saldo, receitas e despesas, com navegação mês a mês
- Navegação por URL (hash), com páginas compartilháveis e histórico do navegador
- Gráficos de evolução dos 6 meses até o mês selecionado e de gastos por categoria
- Cadastro, edição e exclusão de transações em modal
- Filtros por busca, tipo, categoria e mês, com opção de ver todos os meses
- Paginação da lista de transações
- Página de categorias sincronizada com o mês selecionado no dashboard
- Relatórios com médias e detalhamento mensal, com navegação ano a ano
- Configurações para alternar o tema, exportar/importar backup e apagar todas as transações
- Persistência automática no `localStorage`, com validação dos dados salvos e importados
- Avisos de sucesso e erro (toasts) e tela de erro amigável
- Testes unitários da lógica de datas, finanças e validação de dados
- Layout responsivo: sidebar fixa no desktop e drawer no mobile
- Acessibilidade: foco preso e restaurado nos modais, fechamento com `Esc`, skip link, sidebar `inert` quando fechada, labels, grupos de campos e descrições nos gráficos

## Stack

- [React 19](https://react.dev/)
- [Vite](https://vite.dev/)
- [Tailwind CSS 4](https://tailwindcss.com/)
- [Recharts](https://recharts.org/)
- [Lucide](https://lucide.dev/)
- [Oxlint](https://oxc.rs/docs/guide/usage/linter)
- [Prettier](https://prettier.io/)
- [Vitest](https://vitest.dev/)

## Scripts

```bash
npm install      # instala as dependências
npm run dev      # inicia o servidor de desenvolvimento
npm run build    # gera o build de produção
npm run preview  # pré-visualiza o build
npm run lint     # roda o linter
npm run format   # formata o código com Prettier
npm run format:check # verifica se o código está formatado
npm test         # roda os testes unitários
```

## Estrutura

```
src/
  components/
    dashboard/   # cards e gráficos
    layout/      # sidebar, header e layout geral
    transactions/# modal de transação
    ui/          # modal, confirmação, navegador de período, toasts e error boundary
  data/          # categorias e navegação
  hooks/         # tema, transações, rota por hash e media query
  pages/         # dashboard, transações, categorias, relatórios e configurações
  utils/         # cálculos, datas, validação e backup
```

## Dados e tema

As transações começam vazias no primeiro acesso e ficam salvas no `localStorage` do navegador. Para apagar todos os lançamentos, use a página **Configurações**. A mesma página permite exportar um backup em JSON e importar um arquivo válido; a importação substitui os lançamentos atuais.

O visual usa uma paleta neon com roxo, verde-ciano e rosa claro. Na primeira visita o tema segue a preferência do sistema (`prefers-color-scheme`); depois, a escolha pode ser alterada pelo botão no header ou em **Configurações** e fica salva no navegador.
