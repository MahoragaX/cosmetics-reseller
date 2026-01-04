# ✅ Guia de Testes

Checklist de testes para validar todas as funcionalidades da aplicação.

## 🏠 Dashboard (Tela Inicial)

- [ ] Dashboard carrega sem erros
- [ ] Totais são exibidos corretamente
- [ ] Produtos de exemplo aparecem
- [ ] Botões de ação rápida funcionam
- [ ] Alerta de estoque baixo aparece

## 📦 Gestão de Estoque

### Adicionar Produto

- [ ] Modal de novo produto abre
- [ ] Todos os campos são validados
- [ ] Produto é adicionado à lista
- [ ] Estoque é atualizado no dashboard
- [ ] Mensagem de sucesso aparece

### Buscar Produtos

- [ ] Busca por nome funciona
- [ ] Busca por marca funciona
- [ ] Lista filtra em tempo real
- [ ] Busca vazia mostra todos

### Editar Produto

- [ ] Botão editar abre modal
- [ ] Dados são pré-preenchidos
- [ ] Alterações são salvas
- [ ] Lista atualiza

### Deletar Produto

- [ ] Confirmação aparece
- [ ] Produto é removido
- [ ] Lista atualiza
- [ ] Estoque é ajustado

## 👥 Gestão de Clientes

### Adicionar Cliente

- [ ] Modal de novo cliente abre
- [ ] Nome é obrigatório
- [ ] Cliente é adicionado
- [ ] Aparece na lista
- [ ] Seletor de vendas atualiza

### Buscar Clientes

- [ ] Busca por nome funciona
- [ ] Lista filtra em tempo real
- [ ] Busca vazia mostra todos

### Visualizar Histórico

- [ ] Clique em "Ver" abre modal
- [ ] Dados do cliente aparecem
- [ ] Histórico de compras mostra
- [ ] Total gasto é correto
- [ ] Valores pendentes aparecem

### Editar Cliente

- [ ] Dados podem ser alterados
- [ ] Alterações são salvas
- [ ] Lista atualiza

### Deletar Cliente

- [ ] Confirmação aparece
- [ ] Cliente é removido
- [ ] Histórico é mantido

## 🛒 Registro de Vendas

### Adicionar Produtos ao Carrinho

- [ ] Seletor de produto funciona
- [ ] Quantidade pode ser alterada
- [ ] Botão "Adicionar" funciona
- [ ] Item aparece no carrinho
- [ ] Total é atualizado

### Remover Itens

- [ ] Botão "✕" remove item
- [ ] Total é recalculado
- [ ] Carrinho vazio mostra mensagem

### Aplicar Desconto

- [ ] Campo de desconto funciona
- [ ] Total é recalculado
- [ ] Desconto não pode ser maior que total

### Tipo de Venda

- [ ] Opção "À Vista" funciona
- [ ] Opção "Fiado" funciona
- [ ] Campo de pagamento aparece/desaparece

### Completar Venda

- [ ] Validação: carrinho não vazio
- [ ] Estoque é decrementado
- [ ] Venda é registrada
- [ ] Dashboard atualiza
- [ ] Tela volta para home

### Cancelar Venda

- [ ] Confirmação aparece
- [ ] Carrinho é limpo
- [ ] Tela volta para home

## 📷 Leitura de Código de Barras

- [ ] Botão "Ler Código" abre câmera
- [ ] Câmera funciona (se disponível)
- [ ] Código é detectado
- [ ] Produto é selecionado
- [ ] Opção "Digitar Manualmente" funciona

## 💳 Controle Financeiro

### Dashboard Financeiro

- [ ] Total vendido é correto
- [ ] Total recebido é correto
- [ ] Total pendente é correto
- [ ] Números batem com vendas

### Vendas Pendentes

- [ ] Lista mostra apenas fiados
- [ ] Valores estão corretos
- [ ] Botão "Receber" funciona

### Receber Pagamento

- [ ] Modal de pagamento abre
- [ ] Valor é validado
- [ ] Pagamento é registrado
- [ ] Venda muda de status
- [ ] Totais são atualizados

## 💾 Backup e Restauração

### Exportar Dados

- [ ] Menu abre corretamente
- [ ] Opção de exportar aparece
- [ ] Arquivo JSON é baixado
- [ ] Arquivo contém todos os dados

### Importar Dados

- [ ] Opção de importar aparece
- [ ] Seletor de arquivo funciona
- [ ] Confirmação aparece
- [ ] Dados são restaurados
- [ ] Aplicação recarrega

### Limpar Dados

- [ ] Confirmação aparece
- [ ] Dados são deletados
- [ ] Aplicação recarrega
- [ ] Novo início com dados de exemplo

## 🎨 Interface e Usabilidade

### Responsividade

- [ ] Funciona em desktop (1920x1080)
- [ ] Funciona em tablet (768x1024)
- [ ] Funciona em smartphone (375x667)
- [ ] Botões são clicáveis em mobile
- [ ] Texto é legível

### Navegação

- [ ] Botões de navegação funcionam
- [ ] Ativa visual mostra tela atual
- [ ] Voltar funciona corretamente
- [ ] ESC fecha modais

### Modais e Formulários

- [ ] Modais abrem/fecham corretamente
- [ ] Formulários validam dados
- [ ] Mensagens de erro aparecem
- [ ] Mensagens de sucesso aparecem
- [ ] Botões funcionam

## 🔒 Dados e Persistência

### Armazenamento

- [ ] Dados persistem após recarregar
- [ ] Dados persistem após fechar navegador
- [ ] Dados não são enviados para servidor
- [ ] Dados ficam apenas no dispositivo

### Validação

- [ ] Campos obrigatórios são validados
- [ ] Formatos são validados
- [ ] Valores negativos são bloqueados
- [ ] Estoque não fica negativo

## ⚡ Performance

- [ ] Aplicação carrega rapidamente
- [ ] Navegação é fluida
- [ ] Sem lag ao adicionar itens
- [ ] Sem travamentos
- [ ] Consumo de memória é baixo

## 🐛 Tratamento de Erros

- [ ] Erros são tratados graciosamente
- [ ] Mensagens de erro são claras
- [ ] Sem erros no console (F12)
- [ ] Recuperação de erros funciona

## 📱 Mobile Específico

- [ ] Câmera funciona em mobile
- [ ] Teclado numérico aparece em campos de número
- [ ] Botões são touch-friendly
- [ ] Sem zoom indesejado
- [ ] Funciona em modo offline

## 🌐 Compatibilidade

### Navegadores

- [ ] Chrome (versão recente)
- [ ] Firefox (versão recente)
- [ ] Safari (versão recente)
- [ ] Edge (versão recente)

### Sistemas Operacionais

- [ ] Windows
- [ ] macOS
- [ ] Linux
- [ ] iOS
- [ ] Android

## 📊 Casos de Uso

### Cenário 1: Venda Simples

1. [ ] Abrir aplicação
2. [ ] Adicionar produto ao carrinho
3. [ ] Confirmar venda à vista
4. [ ] Verificar no dashboard

### Cenário 2: Venda Fiada

1. [ ] Criar novo cliente
2. [ ] Adicionar produtos
3. [ ] Selecionar "Fiado"
4. [ ] Confirmar venda
5. [ ] Receber pagamento depois

### Cenário 3: Backup

1. [ ] Adicionar dados
2. [ ] Exportar dados
3. [ ] Limpar dados
4. [ ] Importar dados
5. [ ] Verificar se tudo está igual

### Cenário 4: Código de Barras

1. [ ] Abrir venda
2. [ ] Clicar em "Ler Código"
3. [ ] Ler código (ou digitar)
4. [ ] Produto é adicionado
5. [ ] Confirmar venda

## 📋 Checklist Final

- [ ] Todos os testes passaram
- [ ] Sem erros no console
- [ ] Sem warnings desnecessários
- [ ] Performance aceitável
- [ ] Interface responsiva
- [ ] Dados persistem
- [ ] Backup/restauração funciona
- [ ] Documentação está completa

## 🚀 Pronto para Publicação

Se todos os testes passaram:

1. [ ] Exporte dados de teste
2. [ ] Limpe dados
3. [ ] Teste novamente com dados vazios
4. [ ] Publique no GitHub Pages
5. [ ] Teste URL pública
6. [ ] Compartilhe com usuários

---

**Todos os testes passaram? Parabéns! 🎉**

A aplicação está pronta para uso em produção.
