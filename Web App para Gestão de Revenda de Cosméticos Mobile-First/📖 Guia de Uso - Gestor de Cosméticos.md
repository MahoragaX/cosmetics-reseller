# 📖 Guia de Uso - Gestor de Cosméticos

Instruções detalhadas para usar todas as funcionalidades da aplicação.

## 🏠 Tela Inicial (Dashboard)

Ao abrir a aplicação, você verá o dashboard com:

- **📊 Total Vendido**: Valor total de todas as vendas
- **💰 Total Recebido**: Valor total recebido em pagamentos
- **⏳ Pendente**: Valor total de vendas não pagas (fiado)
- **📦 Produtos**: Quantidade total de produtos cadastrados

### Ações Rápidas

Quatro botões principais para acessar as funcionalidades:
- 🛒 **Nova Venda** - Registrar uma venda
- 📦 **Estoque** - Gerenciar produtos
- 👥 **Clientes** - Gerenciar clientes
- 💳 **Financeiro** - Ver vendas pendentes

### Alertas

Se houver produtos com estoque baixo, um aviso aparecerá mostrando quais produtos precisam de reposição.

---

## 📦 Gestão de Estoque

### Adicionar Novo Produto

1. Na tela inicial, clique em **📦 Estoque**
2. Clique em **➕ Novo Produto**
3. Preencha os dados:
   - **Nome**: Nome do produto (ex: "Hidratante Facial")
   - **Marca**: Marca (ex: "Natura")
   - **Código de Barras**: EAN-13 (opcional)
   - **Preço de Custo**: Quanto você paga
   - **Preço de Venda**: Quanto você vende
   - **Quantidade**: Estoque inicial
   - **Estoque Mínimo**: Quando avisar (ex: 5)
4. Clique em **Salvar**

### Buscar Produtos

1. Na tela de Estoque, use a barra de busca
2. Digite o nome ou marca do produto
3. A lista filtra automaticamente

### Editar Produto

1. Clique em **✎ Editar** no produto
2. Altere os dados desejados
3. Clique em **Salvar**

### Deletar Produto

1. Clique em **🗑️ Deletar** no produto
2. Confirme a exclusão
3. Produto é removido (não afeta vendas passadas)

### Indicadores de Estoque

- 🟢 **✓ OK**: Estoque acima do mínimo
- 🟡 **⚠️ Baixo**: Estoque no mínimo ou abaixo
- 🔴 **✗ Sem Estoque**: Quantidade zerada

---

## 👥 Gestão de Clientes

### Adicionar Novo Cliente

1. Clique em **👥 Clientes** (na navegação inferior)
2. Clique em **➕ Novo Cliente**
3. Preencha:
   - **Nome**: Nome completo (obrigatório)
   - **Telefone**: Celular ou telefone
   - **Observações**: Notas (ex: "Cliente fiado", "Recorrente")
4. Clique em **Salvar**

### Buscar Cliente

1. Na tela de Clientes, use a barra de busca
2. Digite o nome do cliente
3. A lista filtra automaticamente

### Visualizar Histórico

1. Clique em **👁️ Ver** no cliente
2. Você verá:
   - Nome e telefone
   - Total gasto
   - Valor pendente (se houver)
   - Observações
   - Histórico completo de compras

### Editar Cliente

1. Clique em **✎ Editar** (se disponível)
2. Altere os dados
3. Clique em **Salvar**

### Deletar Cliente

1. Clique em **🗑️ Deletar**
2. Confirme a exclusão
3. Histórico de vendas é mantido

---

## 🛒 Registrar Vendas

### Processo Passo a Passo

#### 1. Selecionar Cliente (Opcional)

- Clique em **🛒 Nova Venda**
- Selecione um cliente na lista
- Ou deixe em branco para venda sem cliente

#### 2. Adicionar Produtos

**Opção A: Selecionar da Lista**
1. Clique no campo "Produto"
2. Escolha um produto
3. Digite a quantidade
4. Clique em **➕ Adicionar**

**Opção B: Ler Código de Barras**
1. Clique em **📷 Ler Código**
2. Aponte a câmera para o código
3. Produto é adicionado automaticamente
4. Digite a quantidade
5. Clique em **➕ Adicionar**

#### 3. Revisar Itens

- Veja todos os itens adicionados
- Quantidade e preço unitário
- Clique em **✕** para remover um item

#### 4. Aplicar Desconto (Opcional)

- No campo "Desconto", digite o valor
- Total é atualizado automaticamente

#### 5. Escolher Tipo de Venda

**À Vista**: Cliente paga agora
- Padrão selecionado
- Aparece campo "Valor Pago"
- Digite quanto o cliente pagou

**Fiado**: Cliente paga depois
- Selecione a opção "Fiado"
- Campo de pagamento desaparece
- Venda fica como pendente

#### 6. Confirmar Venda

1. Clique em **✓ Confirmar Venda**
2. Estoque é atualizado automaticamente
3. Venda é registrada
4. Volta para a tela inicial

### Exemplo de Venda

```
Cliente: Maria Silva
Produtos:
  - Hidratante Facial (2x R$ 45,00) = R$ 90,00
  - Sérum Vitamina C (1x R$ 65,00) = R$ 65,00
  
Subtotal: R$ 155,00
Desconto: R$ 5,00
Total: R$ 150,00

Tipo: À Vista
Valor Pago: R$ 150,00

✓ Venda confirmada!
```

---

## 💳 Controle Financeiro

### Dashboard Financeiro

Clique em **💳 Financeiro** para ver:

- **Total Vendido**: Todas as vendas realizadas
- **Total Recebido**: Pagamentos recebidos
- **Pendente**: Vendas não pagas

### Vendas Pendentes

Lista de todas as vendas que ainda não foram pagas:

- Nome do cliente
- Data da venda
- Valor devido
- Botão **💰 Receber**

### Receber Pagamento

1. Na lista de vendas pendentes, clique em **💰 Receber**
2. Digite o valor do pagamento
3. Clique em **OK**
4. Pagamento é registrado
5. Se pago totalmente, venda muda de status

### Exemplo

```
Venda: Maria Silva - 15/01/2024
Deve: R$ 150,00

[Clica em Receber]
Valor: 150

✓ Pagamento registrado!
Status: Pago ✓
```

---

## 📷 Leitura de Código de Barras

### Como Funciona

1. Clique em **📷 Ler Código** na tela de vendas
2. Uma câmera abrirá
3. Aponte para o código de barras
4. Produto é detectado automaticamente
5. Câmera fecha e produto é selecionado

### Requisitos

- ✅ Navegador moderno (Chrome, Firefox, Safari)
- ✅ Câmera funcionando
- ✅ HTTPS ativado (GitHub Pages usa automaticamente)
- ✅ Permissão de câmera concedida

### Se Não Funcionar

1. Clique em **Digitar Manualmente**
2. Digite o código de barras
3. Pressione Enter

### Formato de Código de Barras

- **EAN-13**: 13 dígitos (padrão)
- **EAN-8**: 8 dígitos
- **Code 128**: Códigos variáveis
- **UPC**: Códigos americanos

---

## 💾 Backup e Restauração

### Exportar Dados

1. Clique no menu **⋮** (canto superior direito)
2. Selecione **📥 Exportar Dados**
3. Um arquivo JSON é baixado
4. Guarde em local seguro

**Quando usar:**
- Antes de fazer limpeza de dados
- Para fazer backup regular
- Para compartilhar dados com outro dispositivo

### Importar Dados

1. Clique no menu **⋮**
2. Selecione **📤 Importar Dados**
3. Escolha o arquivo JSON
4. Confirme (vai substituir dados atuais)
5. Aplicação recarrega

**Quando usar:**
- Restaurar de um backup
- Transferir dados para outro dispositivo
- Recuperar dados perdidos

### Limpar Dados

1. Clique no menu **⋮**
2. Selecione **🗑️ Limpar Dados**
3. Confirme (ação irreversível)
4. Todos os dados são deletados

⚠️ **Cuidado**: Esta ação não pode ser desfeita!

---

## 📊 Dicas e Truques

### Gestão Eficiente

1. **Cadastre clientes recorrentes**
   - Facilita buscas futuras
   - Histórico de compras fica organizado

2. **Use observações**
   - "Cliente fiado"
   - "Compra todo mês"
   - "Preferência por Natura"

3. **Defina estoque mínimo realista**
   - Nem muito alto (ocupa espaço)
   - Nem muito baixo (falta produto)

4. **Faça backup regularmente**
   - Pelo menos uma vez por semana
   - Guarde em nuvem ou email

### Dicas de Vendas

1. **Venda rápida**
   - Use a leitura de código de barras
   - Pré-selecione cliente frequente

2. **Controle de fiado**
   - Sempre registre como fiado
   - Acompanhe pendências no financeiro
   - Receba pagamentos regularmente

3. **Descontos**
   - Use para promoções
   - Registre o motivo nas observações

---

## ⚡ Atalhos e Navegação

### Navegação Rápida

- **Tela Inicial**: Clique em 🏠 Início (rodapé)
- **Estoque**: Clique em 📦 Estoque (rodapé)
- **Venda**: Clique em 🛒 Venda (rodapé)
- **Clientes**: Clique em 👥 Clientes (rodapé)
- **Financeiro**: Clique em 💳 Financeiro (rodapé)

### Voltar

- Clique em **Cancelar** em formulários
- Pressione **ESC** para fechar modais

---

## 🆘 Problemas Comuns

### "Produto não encontrado ao ler código"

**Solução:**
1. Verifique se o produto está cadastrado
2. Confirme o código de barras está correto
3. Use a opção "Digitar Manualmente"

### "Não consigo editar cliente"

**Solução:**
1. Clique em **👁️ Ver** no cliente
2. Procure por botão **✎ Editar**
3. Se não houver, delete e recrie

### "Estoque está negativo"

**Solução:**
1. Não deve acontecer (aplicação valida)
2. Se acontecer, exporte dados
3. Limpe dados e importe novamente

### "Dados desapareceram"

**Solução:**
1. Verifique se está no mesmo navegador
2. Não limpou cache/cookies
3. Tente restaurar de backup
4. Se perdeu backup, dados não podem ser recuperados

---

## 📱 Uso em Mobile

### Otimizações para Smartphone

- ✅ Interface adaptada para tela pequena
- ✅ Botões grandes e fáceis de clicar
- ✅ Teclado numérico para valores
- ✅ Câmera integrada para código de barras

### Dicas Mobile

1. **Tela cheia**: Adicione à tela inicial
   - Chrome: Menu > "Instalar app"
   - Safari: Compartilhar > "Adicionar à Tela Inicial"

2. **Modo offline**: Funciona sem internet
   - Abra uma vez com conexão
   - Depois funciona offline

3. **Bateria**: Aplicação consome pouca bateria
   - Não usa GPS ou localização
   - Não sincroniza em tempo real

---

## 📞 Suporte

Se tiver dúvidas:

1. Consulte este guia
2. Verifique a seção de troubleshooting
3. Teste em outro navegador
4. Exporte dados antes de fazer alterações

---

**Bom uso! 💄✨**

Para mais informações, consulte o README.md
