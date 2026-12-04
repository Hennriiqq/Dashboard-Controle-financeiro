<div align="center">

  Controle Financeiro

Dashboard para controle financeiro pessoal: acompanhe receitas, despesas e saldo em um só lugar, com visual escuro e tons de roxo.

🔗 Demo: dashboard-controle-financeiro-three.vercel.app

![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white)
![Deploy](https://img.shields.io/badge/deploy-Vercel-000000?logo=vercel&logoColor=white)
</div>

## Fotos do projeto

<table align="center">
  <tr>
    <td align="center"><b>VISÃO GERAL</b></td>
    <td align="center"><b>TRANSAÇÕES</b></td>
    <td align="center"><b> CATEGORIAS</b></td>
  </tr>
  <tr>
    <td><img width="1919" height="951" alt="Controle Financeiro 1" src="https://github.com/user-attachments/assets/08c35859-8f96-4552-9f7b-a7ce0227d44a" />
</td>
    <td><img width="1919" height="944" alt="Controle FInanceiro 2" src="https://github.com/user-attachments/assets/7b15f435-7454-499d-9284-b1ca72a39b31" />
</td>
    <td><img width="1918" height="945" alt="Controle FInanceiro 3" src="https://github.com/user-attachments/assets/9a8d4a75-ab34-4aed-b0c9-b205e3a8ee96" />
</td>
  </tr>
</table>

<table align="center">
  <tr>
    <td align="center"><b>RELÁTORIOS</b></td>
    <td align="center"><b>CONFIGURAÇÕES</b></td>
  </tr>
  <tr>
    <td><img width="1918" height="937" alt="Controle Financeiro 4" src="https://github.com/user-attachments/assets/8e126535-9129-4d92-9592-357827464e22" />
</td>
    <td><img width="1919" height="943" alt="Controle Financeiro 5" src="https://github.com/user-attachments/assets/1e1b312f-1f35-4789-aff8-62e133631a47" />
</td>
</table>
    
## Sobre o projeto

Este projeto nasceu da vontade de organizar minhas próprias finanças e, ao mesmo tempo, praticar desenvolvimento front-end com React. A aplicação roda 100% no navegador, sem backend: os dados ficam salvos no localStorage, então nada sai do seu dispositivo.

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
