# 💄 Gestor de Revenda de Cosméticos

Aplicação web para gestão completa de revenda de cosméticos com controle de estoque, clientes, vendas e financeiro. Funciona 100% offline com dados armazenados localmente no navegador.

## 🎯 Características

- ✅ **Controle de Estoque** - Cadastro de produtos com código de barras
- ✅ **Gestão de Clientes** - Histórico de compras e dados de contato
- ✅ **Registro de Vendas** - À vista ou fiado (a prazo)
- ✅ **Controle Financeiro** - Acompanhamento de pagamentos e pendências
- ✅ **Leitura de Código de Barras** - Via câmera do smartphone
- ✅ **Backup/Restauração** - Exportar e importar dados
- ✅ **Responsivo** - Otimizado para mobile e desktop
- ✅ **Sem Dependências** - Apenas HTML, CSS e JavaScript puro
- ✅ **Offline** - Funciona sem conexão com internet

## 🚀 Como Usar

### Instalação Local

1. Clone ou baixe o repositório
2. Abra `index.html` em um navegador moderno
3. Pronto! A aplicação está funcionando

### Publicar no GitHub Pages

#### Opção 1: Usando Git

```bash
# 1. Crie um repositório no GitHub
# 2. Clone o repositório
git clone https://github.com/seu-usuario/cosmetics-reseller.git
cd cosmetics-reseller

# 3. Copie os arquivos da aplicação para o repositório
cp -r /caminho/para/cosmetics-reseller/* .

# 4. Faça commit e push
git add .
git commit -m "Adiciona aplicação de gestão de cosméticos"
git push origin main

# 5. Ative GitHub Pages
# - Vá para Settings > Pages
# - Source: main branch
# - Salve
```

#### Opção 2: Usando a Interface Web

1. Crie um novo repositório no GitHub
2. Faça upload dos arquivos via interface web
3. Vá para Settings > Pages
4. Selecione "main" como branch
5. Sua aplicação estará disponível em: `https://seu-usuario.github.io/cosmetics-reseller`

### Acessar a Aplicação

- **Local**: Abra `index.html` no navegador
- **GitHub Pages**: `https://seu-usuario.github.io/cosmetics-reseller`
- **HTTPS Obrigatório**: Para usar a câmera, acesse via HTTPS

## 📱 Funcionalidades Detalhadas

### 1. Controle de Estoque

**Cadastro de Produtos**
- Nome e marca
- Código de barras (EAN-13)
- Preço de custo e venda
- Quantidade em estoque
- Estoque mínimo (alerta)

**Operações**
- Adicionar novo produto
- Editar informações
- Deletar produto
- Buscar por nome ou marca
- Visualizar alertas de estoque baixo

**Leitura de Código de Barras**
- Acesse a tela de vendas
- Clique em "📷 Ler Código"
- Aponte a câmera para o código
- Produto é selecionado automaticamente

### 2. Gestão de Clientes

**Cadastro**
- Nome (obrigatório)
- Telefone
- Observações (ex: "cliente fiado", "recorrente")

**Histórico**
- Visualize todas as compras do cliente
- Total gasto
- Valores pendentes
- Datas das transações

### 3. Registro de Vendas

**Tipos de Venda**
- **À Vista**: Pagamento imediato
- **Fiado**: Pagamento posterior

**Processo**
1. Selecione o cliente (opcional)
2. Adicione produtos
3. Defina quantidade
4. Aplique desconto (se houver)
5. Escolha tipo de venda
6. Confirme

**Carrinho de Compras**
- Visualize itens adicionados
- Remova itens conforme necessário
- Veja subtotal e total em tempo real

### 4. Controle Financeiro

**Dashboard**
- Total vendido (período)
- Total recebido
- Total pendente (fiado)
- Número de produtos

**Vendas Pendentes**
- Lista de vendas não pagas
- Valor devido por cliente
- Botão para registrar pagamento

**Relatórios**
- Exportar dados em JSON
- Importar backup anterior
- Limpar todos os dados

## 💾 Armazenamento de Dados

### Onde os dados são salvos?

Os dados são armazenados no **IndexedDB** do navegador, um banco de dados local que:
- Persiste mesmo após fechar o navegador
- Não é sincronizado entre dispositivos
- Não é enviado para nenhum servidor
- Pode armazenar até 50MB de dados

### Backup e Restauração

**Exportar Dados**
1. Clique no menu (⋮)
2. Selecione "📥 Exportar Dados"
3. Um arquivo JSON será baixado
4. Guarde em local seguro

**Importar Dados**
1. Clique no menu (⋮)
2. Selecione "📤 Importar Dados"
3. Escolha o arquivo JSON
4. Confirme a substituição

**Limpar Dados**
1. Clique no menu (⋮)
2. Selecione "🗑️ Limpar Dados"
3. Confirme (ação irreversível)

## 🔒 Privacidade e Segurança

- ✅ Todos os dados ficam no seu dispositivo
- ✅ Nenhuma informação é enviada para servidores
- ✅ Sem rastreamento ou cookies de terceiros
- ✅ Você tem controle total dos seus dados
- ⚠️ Limpe o cache/cookies para remover dados locais

## 📋 Estrutura de Arquivos

```
cosmetics-reseller/
├── index.html              # Página principal
├── README.md               # Este arquivo
├── css/
│   ├── reset.css          # Reset CSS
│   ├── variables.css      # Design tokens
│   ├── layout.css         # Layout e grid
│   └── components.css     # Componentes
├── js/
│   ├── app.js             # Aplicação principal
│   ├── db.js              # IndexedDB
│   ├── modules/
│   │   ├── products.js    # Gerenciamento de produtos
│   │   ├── customers.js   # Gerenciamento de clientes
│   │   ├── sales.js       # Gerenciamento de vendas
│   │   ├── payments.js    # Gerenciamento de pagamentos
│   │   └── barcode.js     # Leitura de código de barras
│   ├── ui/
│   │   ├── router.js      # Navegação
│   │   ├── screens.js     # Renderização de telas
│   │   └── modal.js       # Modais e diálogos
│   └── utils/
│       ├── format.js      # Formatação de dados
│       ├── validation.js  # Validação de entrada
│       └── storage.js     # Helpers de armazenamento
└── assets/                # Ícones e recursos
```

## 🛠️ Desenvolvimento

### Requisitos
- Navegador moderno (Chrome, Firefox, Safari, Edge)
- Editor de texto (VS Code, Sublime, etc)
- Conhecimento básico de HTML/CSS/JavaScript

### Adicionar Novas Funcionalidades

1. **Novo Módulo**: Crie arquivo em `js/modules/`
2. **Nova Tela**: Adicione `<section>` em `index.html`
3. **Novos Estilos**: Adicione classes em `css/components.css`
4. **Integração**: Importe em `app.js` e configure event listeners

### Exemplo: Adicionar Campo em Produto

```javascript
// Em js/modules/products.js
async create(data) {
    const product = {
        // ... campos existentes
        novocampo: data.novocampo  // Novo campo
    };
    return await db.add('products', product);
}
```

## 🐛 Troubleshooting

### "Câmera não disponível"
- Verifique se está acessando via HTTPS
- Permita acesso à câmera no navegador
- Teste em outro navegador

### "Dados não salvam"
- Verifique se o IndexedDB está habilitado
- Limpe cache e cookies
- Tente em modo anônimo

### "Aplicação lenta"
- Reduza quantidade de dados (exporte e limpe)
- Feche outras abas
- Reinicie o navegador

## 📞 Suporte

Para dúvidas ou sugestões:
1. Verifique a documentação acima
2. Teste em outro navegador
3. Exporte dados antes de fazer alterações

## 📄 Licença

Esta aplicação é fornecida como está, sem garantias. Use livremente para fins comerciais ou pessoais.

## 🎓 Notas Técnicas

### Por que IndexedDB?
- Melhor performance que LocalStorage
- Suporta estruturas complexas
- Limite de 50MB (suficiente para 10k+ registros)
- Suportado em todos os navegadores modernos

### Por que sem backend?
- Simplicidade de deploy (GitHub Pages)
- Privacidade (dados locais)
- Sem custos de servidor
- Funciona offline

### Compatibilidade
- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Opera 76+

## 🚀 Roadmap Futuro

- [ ] Sincronização em nuvem (opcional)
- [ ] Autenticação com PIN
- [ ] Gráficos e relatórios avançados
- [ ] Integração com APIs de pagamento
- [ ] Aplicativo nativo (PWA)
- [ ] Suporte a múltiplos usuários

---

**Desenvolvido com ❤️ para revendedoras de cosméticos**

Versão 1.0 - Janeiro 2024
