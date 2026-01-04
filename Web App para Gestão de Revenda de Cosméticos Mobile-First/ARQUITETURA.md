# Arquitetura - Gestor de Revenda de Cosméticos

## Visão Geral

Aplicação web responsiva para gestão de estoque, clientes, vendas e financeiro de revendedoras de cosméticos, sem dependência de backend.

## Decisões Arquiteturais

### 1. Stack Tecnológico
- **Frontend**: HTML5, CSS3, JavaScript vanilla (ES6+)
- **Persistência**: IndexedDB (melhor performance que LocalStorage para grandes volumes)
- **Compatibilidade**: Todos os navegadores modernos (Chrome, Firefox, Safari, Edge)
- **Deployment**: GitHub Pages (arquivos estáticos)

### 2. Estrutura de Dados

#### Tabelas IndexedDB
1. **products** - Catálogo de produtos
   - id (PK)
   - name, brand, barcode
   - costPrice, sellPrice
   - quantity, minStock
   - createdAt, updatedAt

2. **customers** - Base de clientes
   - id (PK)
   - name, phone
   - notes
   - createdAt

3. **sales** - Registro de vendas
   - id (PK)
   - customerId (FK)
   - items (array de {productId, quantity, price})
   - totalAmount, paidAmount, pendingAmount
   - status (paid/pending)
   - saleDate, paymentDate

4. **payments** - Histórico de pagamentos
   - id (PK)
   - saleId (FK)
   - amount, paymentDate

### 3. Organização de Arquivos

```
cosmetics-reseller/
├── index.html              # Entry point
├── css/
│   ├── reset.css           # Reset CSS
│   ├── variables.css       # Design tokens
│   ├── layout.css          # Grid, flexbox
│   └── components.css      # Componentes reutilizáveis
├── js/
│   ├── app.js              # Inicialização e orquestração
│   ├── db.js               # Camada de dados (IndexedDB)
│   ├── modules/
│   │   ├── products.js     # Lógica de produtos
│   │   ├── customers.js    # Lógica de clientes
│   │   ├── sales.js        # Lógica de vendas
│   │   ├── payments.js     # Lógica de pagamentos
│   │   └── barcode.js      # Leitura de código de barras
│   ├── ui/
│   │   ├── router.js       # Navegação entre telas
│   │   ├── screens.js      # Renderização de telas
│   │   └── modal.js        # Modais e diálogos
│   └── utils/
│       ├── format.js       # Formatação (moeda, data)
│       ├── validation.js   # Validação de dados
│       └── storage.js      # Helpers de armazenamento
├── assets/
│   ├── icons.svg           # Ícones SVG
│   └── logo.svg            # Logo da app
└── README.md               # Documentação
```

### 4. Funcionalidades Principais

#### Módulo de Estoque
- CRUD de produtos
- Leitura de código de barras (Web API)
- Alertas visuais para estoque baixo
- Histórico de movimentações

#### Módulo de Clientes
- CRUD de clientes
- Histórico de compras por cliente
- Notas e observações

#### Módulo de Vendas
- Venda rápida (à vista)
- Venda fiada (a prazo)
- Seleção de produtos com quantidade
- Cálculo automático de totais

#### Módulo Financeiro
- Dashboard com totais
- Recebimento de pagamentos
- Relatório de vendas pendentes

### 5. Fluxo de Navegação (Mobile-First)

```
Home/Dashboard
├── Estoque
│   ├── Lista de Produtos
│   ├── Adicionar Produto
│   ├── Editar Produto
│   └── Leitura de Código de Barras
├── Clientes
│   ├── Lista de Clientes
│   ├── Adicionar Cliente
│   ├── Histórico de Cliente
│   └── Editar Cliente
├── Vendas
│   ├── Nova Venda
│   ├── Histórico de Vendas
│   └── Detalhes da Venda
├── Financeiro
│   ├── Dashboard
│   ├── Receber Pagamento
│   └── Relatório
└── Configurações
    ├── Backup/Restaurar
    └── Sobre
```

### 6. Considerações de Segurança

- **Dados locais**: Todos os dados ficam no dispositivo (sem sincronização em nuvem)
- **Backup**: Função de exportar/importar dados em JSON
- **Validação**: Validação no cliente (sem backend)

### 7. Otimizações Mobile

- Viewport meta tag configurada
- Touch-friendly buttons (min 44x44px)
- Sem dependências externas (zero CDN)
- CSS Grid e Flexbox responsivos
- Ícones SVG inline (sem requisições HTTP)

### 8. Limitações e Mitigações

| Limitação | Mitigação |
|-----------|-----------|
| Sem sincronização multi-dispositivo | Backup/restauração manual |
| Código de barras via câmera (HTTPS) | Usar em HTTPS no GitHub Pages |
| Sem autenticação | Dados privados no dispositivo |
| Limite de armazenamento (50MB IndexedDB) | Suficiente para 10k+ produtos |

## Próximos Passos

1. Criar estrutura HTML base com navegação
2. Implementar camada de dados (IndexedDB)
3. Desenvolver módulos de funcionalidade
4. Criar interface responsiva
5. Testes e otimizações
6. Documentação e publicação
