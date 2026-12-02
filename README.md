# Dashboard de Controle Financeiro

Dashboard pessoal para acompanhar receitas, despesas, saldo e categorias, com tema escuro por padrão.

## Funcionalidades

- Resumo mensal com saldo, receitas e despesas
- Gráficos de evolução dos últimos 6 meses e de gastos por categoria
- Cadastro, edição e exclusão de transações em modal
- Filtros por busca, tipo, categoria e mês
- Página de categorias com a distribuição de receitas e despesas
- Relatórios com médias e detalhamento mensal
- Configurações para alternar o tema, restaurar dados de exemplo e apagar tudo
- Persistência automática no `localStorage`
- Layout responsivo: sidebar fixa no desktop e drawer no mobile
- Acessibilidade: foco preso nos modais, fechamento com `Esc` e labels nos campos

## Stack

- [React 19](https://react.dev/)
- [Vite](https://vite.dev/)
- [Tailwind CSS 4](https://tailwindcss.com/)
- [Recharts](https://recharts.org/)
- [Lucide](https://lucide.dev/)
- [Oxlint](https://oxc.rs/docs/guide/usage/linter)

## Scripts

```bash
npm install      # instala as dependências
npm run dev      # inicia o servidor de desenvolvimento
npm run build    # gera o build de produção
npm run preview  # pré-visualiza o build
npm run lint     # roda o linter
```

## Estrutura

```
src/
  components/
    dashboard/   # cards e gráficos
    layout/      # sidebar, header e layout geral
    transactions/# modal de transação
    ui/          # modal e diálogo de confirmação
  data/          # dados de exemplo, categorias e navegação
  hooks/         # tema e persistência das transações
  pages/         # dashboard, transações, categorias, relatórios e configurações
  utils/         # cálculos, formatação de moeda e datas
```

## Dados e tema

Os dados de exemplo são carregados no primeiro acesso e, a partir daí, tudo fica salvo no `localStorage` do navegador. Para voltar aos dados iniciais ou apagar tudo, use a página **Configurações**.

O tema escuro é o padrão. A preferência pode ser alterada pelo botão no header ou em **Configurações** e também fica salva no navegador.
