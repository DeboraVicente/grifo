# Grifo

Aplicativo (PWA) de controle financeiro pessoal e em família. Registre despesas e receitas, divida as contas da casa pela renda de cada um, reserve dinheiro para gastos previstos, organize a poupança em caixinhas e acompanhe tudo em relatórios — em tempo real e com uso confortável no celular.

Publicado em https://grifo-gf.web.app.

## Funcionalidades

### Pessoal e Família
- Cada lançamento (despesa, receita, caixinha, gasto previsto, conta) tem um **escopo**: **Pessoal** (padrão nos formulários) ou **Família**
- Família criada por convite com link temporário; o dono pode remover membros e qualquer membro pode sair
- Despesas e aportes da família são **divididos pela renda** de cada membro no mês (cota familiar)
- Cada item mostra **quem criou**; nas caixinhas, também quem aportou e quanto

### Despesas
- Nome, categoria, valor, data de compra, vencimento, método de pagamento e conta/cartão
- Tipos **Despesa** e **Financiamento**; parcelamento no crédito e despesas **recorrentes**
- Editar uma recorrência pode aplicar a mudança aos **próximos meses em aberto**
- Pagamento por parcela, desfazer pagamento e adiantamento/amortização (financiamentos)
- 10 categorias: casa, pessoal, saúde, locomoção, beleza, alimentação, educação, lazer, presente, outros
- Métodos: crédito, débito, pix, boleto, dinheiro
- Diálogo de detalhes com as parcelas paginadas; no celular, lista agrupada por dia com filtros

### Receitas
- Salário, freelance, investimento e outros; únicas ou recorrentes
- **Aumento de salário:** "novo valor a partir de" um mês, preservando o histórico dos valores anteriores (ou corrigir em todos os meses)

### Gastos Previstos
- Gastos futuros com data (IPVA, viagem, presente…) e sugestão de quanto reservar por mês
- Reservas, uso e ajustes com histórico; concluir o gasto ao pagar
- Alertas no Início: o que falta reservar no mês e as datas chegando

### Caixinhas
- Poupanças por categoria (emergência, viagem, educação, saúde, reforma, eletrônicos, outros)
- Meta de valor, aporte mensal e prazo, com barra de progresso
- Depósitos, retiradas e rendimentos, com sugestões de valor e exclusão de movimentos
- Nas caixinhas da família, sugere **a sua parte** do aporte, proporcional à sua renda
- **Previsão de conclusão** pelo ritmo dos aportes desde o início, comparada ao prazo

### Contas e Cartões
- Contas bancárias (corrente, poupança, digital, carteira)
- Cartões com banco, bandeira e **limite**; recorrências ocupam o limite só pelo valor mensal

### Relatórios
| Aba | Descrição |
|---|---|
| Fluxo Mensal | Entradas vs saídas do mês, total pessoal e total comprometido (pessoais + cota familiar), quanto você guardou (individual / família) e regra 50/30/20 |
| Família | Divisão das despesas da família por membro (proporcional à renda) e o fluxo mensal da família |
| Categorias | Gastos por categoria |
| Parcelamentos | Parcelas ativas e pagas |
| Cartões | Limite, comprometido e disponível por cartão |
| Projeção | Previsão de receitas, despesas e saldo dos próximos meses |
| Evolução | Receitas, despesas e guardado mês a mês (na família, só os seus aportes), mês mais recente primeiro |
| Caixinhas | Quando cada caixinha com meta deve ser concluída e quais estão atrasadas |

### Conta
- Perfil, alteração de senha e exclusão da conta
- Gerenciamento da família, contas bancárias e cartões

### Mobile / PWA
- Instalável como app; tabelas viram listas em cards com folha inferior de ações no celular

## Tecnologias

| Camada | Tecnologia |
|---|---|
| Framework | React 19 + TypeScript |
| Build | Vite 7 |
| Backend | Firebase (Auth + Firestore + Hosting) |
| Gráficos | Recharts |
| Estilo | CSS nos componentes (`<style>`) |
| Ícones | Lucide React |
| PWA | vite-plugin-pwa |

## Estrutura do Projeto

```
src/
├── components/
│   ├── caixinhas/    # CaixinhaCard, CaixinhaForm, DetalhesCaixinha, MetasInvestimento,
│   │                 # MovimentoForm, PrevisaoConclusao
│   ├── conta/        # GerenciarConta, ContaForm, CartaoForm, AlterarSenha, ExcluirConta
│   ├── despesas/     # DespesaCard, DespesaForm, DetalhesDespesa, PagamentoForm, TabelaDespesas
│   ├── familia/      # FamiliaSection, DivisaoFamiliaCard, SelectEscopo, SeletorMembro, EtiquetaEscopo
│   ├── previstos/    # GastoPrevistoCard/Form, ReservarForm, ConcluirForm, TabelaPrevistos, AlertasPrevistos
│   ├── receitas/     # ReceitaCard, TabelaReceitas
│   ├── relatorios/   # FluxoCaixaMensal, ComprometimentoRenda, RelatorioCategoria, ControleParcelamentos,
│   │                 # RelatorioCartoes, ForecastGastos, EvolucaoFinanceira, PrevisaoCaixinhas,
│   │                 # QuantoPossoGastar, ReceitaForm
│   └── ui/           # Modal, ListaMobile, CategoryIcon, InstalarApp
├── hooks/            # useAuth, useFamilia, usePerfil, useDespesas, useReceitas, useGastosPrevistos,
│                     # useCaixinhas, useContas, useCartoes, useRelatorios
├── lib/              # firebase, AuthContext, escopo, divisao, receitas, pagamentos, previstos,
│                     # caixinhas, guardado, coresRelatorio, mobile, …
├── pages/            # Auth, Relatorios (Início), Despesas, Receitas, GastosPrevistos, Caixinhas, Conta
└── types/
    └── index.ts
```

## Como rodar

1. Instale as dependências:

```bash
npm install
```

2. Crie um `.env` com as credenciais do Firebase:

```
VITE_FIREBASE_API_KEY=
VITE_FIREBASE_AUTH_DOMAIN=
VITE_FIREBASE_PROJECT_ID=
VITE_FIREBASE_STORAGE_BUCKET=
VITE_FIREBASE_MESSAGING_SENDER_ID=
VITE_FIREBASE_APP_ID=
```

3. Inicie o servidor de desenvolvimento:

```bash
npm run dev
```

Outros scripts: `npm run build` (checagem de tipos + build), `npm run lint`, `npm run preview`.

## Deploy

```bash
npm run build
firebase deploy --only hosting
```

As regras do Firestore ficam em `firestore.rules` e são publicadas à parte, com `firebase deploy --only firestore:rules`.
