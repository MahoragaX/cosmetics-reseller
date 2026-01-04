# 🔧 Guia de Instalação

Instruções para instalar e configurar a aplicação localmente.

## 📋 Requisitos

- Navegador moderno (Chrome, Firefox, Safari, Edge)
- Conexão com internet (apenas para primeira carga)
- Nenhuma instalação adicional necessária!

## 🚀 Instalação Local

### Opção 1: Abrir Diretamente

1. Baixe ou clone o repositório
2. Localize o arquivo `index.html`
3. Abra com duplo clique (ou clique direito > Abrir com > Navegador)
4. Pronto! A aplicação está funcionando

### Opção 2: Servidor Local (Recomendado)

Se tiver Python instalado:

```bash
# Python 3.x
python -m http.server 8000

# Python 2.x
python -m SimpleHTTPServer 8000
```

Depois acesse: `http://localhost:8000`

Se tiver Node.js:

```bash
# Instale http-server globalmente
npm install -g http-server

# Execute na pasta do projeto
http-server
```

Depois acesse: `http://localhost:8080`

### Opção 3: Live Server (VS Code)

1. Instale a extensão "Live Server" no VS Code
2. Clique direito em `index.html`
3. Selecione "Open with Live Server"
4. Navegador abre automaticamente

## ✅ Verificação

Após abrir, verifique:

- [ ] Dashboard carrega com dados de exemplo
- [ ] Navegação funciona (clique nos botões inferiores)
- [ ] Formulários abrem corretamente
- [ ] Console não mostra erros (F12)

## 🎯 Primeiro Uso

1. **Veja os dados de exemplo**
   - 3 produtos pré-cadastrados
   - Dashboard mostra totais

2. **Teste as funcionalidades**
   - Adicione um novo produto
   - Crie um cliente
   - Faça uma venda de teste

3. **Explore o menu**
   - Clique em ⋮ para ver opções
   - Exporte os dados
   - Teste a restauração

## 📱 Usar em Smartphone

### Via GitHub Pages (Recomendado)

1. Publicar no GitHub Pages (veja GITHUB_PAGES.md)
2. Abrir URL no smartphone
3. Adicionar à tela inicial (Chrome/Safari)

### Localmente (Mesmo WiFi)

1. Inicie servidor local
2. Descubra seu IP: `ipconfig` (Windows) ou `ifconfig` (Mac/Linux)
3. No smartphone, acesse: `http://seu-ip:8000`

## 🔐 Segurança

- Aplicação é 100% client-side
- Nenhum dado é enviado para servidor
- Dados ficam apenas no seu navegador
- Limpe cache/cookies para remover dados

## 🐛 Troubleshooting

### "Arquivo não encontrado"

- Verifique se está na pasta correta
- Confirme que `index.html` existe
- Tente abrir em outro navegador

### "Erro ao carregar CSS/JS"

- Verifique se todos os arquivos estão presentes
- Use servidor local (não abra arquivo direto)
- Limpe cache do navegador (Ctrl+Shift+Delete)

### "IndexedDB não funciona"

- Não está em modo anônimo/privado
- Navegador não está bloqueando armazenamento
- Teste em outro navegador

### "Câmera não funciona"

- Deve ser HTTPS (GitHub Pages usa automaticamente)
- Permita acesso à câmera no navegador
- Teste em Chrome ou Firefox

## 🚀 Próximos Passos

1. Leia o GUIA_USO.md
2. Publique no GitHub Pages (GITHUB_PAGES.md)
3. Compartilhe com clientes
4. Faça backup regular

## 📞 Suporte

Se tiver problemas:

1. Consulte README.md
2. Verifique console (F12)
3. Teste em outro navegador
4. Exporte dados antes de fazer alterações

---

**Pronto para começar!** 🎉
