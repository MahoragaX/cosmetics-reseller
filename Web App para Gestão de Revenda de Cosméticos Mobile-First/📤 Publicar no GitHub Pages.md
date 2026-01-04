# 📤 Publicar no GitHub Pages

Guia passo a passo para publicar a aplicação no GitHub Pages.

## ✅ Pré-requisitos

- Conta no GitHub (gratuita em https://github.com)
- Git instalado no computador
- Conhecimento básico de linha de comando

## 🚀 Método 1: Via Git (Recomendado)

### Passo 1: Criar Repositório no GitHub

1. Acesse https://github.com/new
2. Preencha:
   - **Repository name**: `cosmetics-reseller` (ou outro nome)
   - **Description**: "Gestor de revenda de cosméticos"
   - **Public**: Marque como público
   - **Add a README file**: Deixe desmarcado (já temos um)
3. Clique em "Create repository"

### Passo 2: Clonar o Repositório

```bash
# No terminal, execute:
git clone https://github.com/seu-usuario/cosmetics-reseller.git
cd cosmetics-reseller
```

### Passo 3: Copiar Arquivos

```bash
# Copie todos os arquivos da aplicação para a pasta clonada
# No Windows:
xcopy /E /I "C:\caminho\para\cosmetics-reseller\*" .

# No Mac/Linux:
cp -r /caminho/para/cosmetics-reseller/* .
```

### Passo 4: Fazer Commit e Push

```bash
# Adicione todos os arquivos
git add .

# Crie um commit
git commit -m "Adiciona aplicação de gestão de cosméticos"

# Envie para o GitHub
git push origin main
```

### Passo 5: Ativar GitHub Pages

1. Vá para seu repositório no GitHub
2. Clique em **Settings** (Configurações)
3. No menu lateral, clique em **Pages**
4. Em "Build and deployment":
   - **Source**: Selecione "Deploy from a branch"
   - **Branch**: Selecione "main" e "/root"
5. Clique em "Save"
6. Aguarde 1-2 minutos

### Passo 6: Acessar a Aplicação

Sua aplicação estará disponível em:
```
https://seu-usuario.github.io/cosmetics-reseller
```

## 🌐 Método 2: Upload via Interface Web

### Passo 1: Criar Repositório

1. Acesse https://github.com/new
2. Preencha os dados (veja Método 1, Passo 1)
3. Clique em "Create repository"

### Passo 2: Upload de Arquivos

1. Clique em "uploading an existing file"
2. Arraste os arquivos ou clique para selecionar
3. Selecione todos os arquivos da aplicação
4. Escreva a mensagem: "Adiciona aplicação de gestão de cosméticos"
5. Clique em "Commit changes"

### Passo 3: Ativar GitHub Pages

Siga o Passo 5 do Método 1

## 🔄 Atualizar a Aplicação

### Via Git

```bash
# Faça alterações nos arquivos locais
# Depois:
git add .
git commit -m "Descrição das alterações"
git push origin main
```

### Via Interface Web

1. Vá para seu repositório
2. Clique em cada arquivo para editar
3. Clique em "Edit this file"
4. Faça as alterações
5. Clique em "Commit changes"

## ✨ Dicas Importantes

### HTTPS Obrigatório
- GitHub Pages usa HTTPS automaticamente
- Necessário para usar a câmera (leitura de código de barras)
- A URL será: `https://seu-usuario.github.io/...`

### Domínio Personalizado (Opcional)

Se quiser usar seu próprio domínio:

1. Compre um domínio (ex: cosmetics.com)
2. Configure o DNS do domínio
3. Em GitHub Pages settings, adicione o domínio customizado
4. Crie arquivo `CNAME` na raiz com seu domínio

### Performance

- Aplicação é muito leve (< 500KB)
- Carrega rapidamente mesmo em conexões lentas
- Funciona offline após primeira carga

### Segurança

- GitHub Pages não permite scripts no servidor
- Aplicação é 100% client-side
- Dados ficam apenas no seu dispositivo

## 🆘 Troubleshooting

### "404 - Page Not Found"

**Solução:**
1. Verifique se GitHub Pages está ativado (Settings > Pages)
2. Aguarde 5 minutos após ativar
3. Verifique se o arquivo `index.html` está na raiz

### "Aplicação não carrega"

**Solução:**
1. Abra o console (F12)
2. Procure por erros de CORS ou 404
3. Verifique se todos os arquivos CSS e JS estão no repositório
4. Teste em outro navegador

### "Câmera não funciona"

**Solução:**
1. Acesse via HTTPS (não HTTP)
2. Permita acesso à câmera no navegador
3. Teste em Chrome ou Firefox
4. Verifique se o navegador suporta a API

### "Dados não salvam"

**Solução:**
1. Verifique se IndexedDB está habilitado
2. Não está em modo anônimo/privado
3. Navegador não está bloqueando armazenamento local
4. Teste em outro navegador

## 📊 Monitorar Tráfego

1. Vá para Insights > Traffic
2. Veja quantas pessoas acessam sua aplicação
3. Analise quais páginas são mais acessadas

## 🔐 Privacidade

- GitHub Pages não coleta dados de usuários
- Seus dados de clientes ficam apenas no seu dispositivo
- Ninguém pode acessar seus dados (nem GitHub)

## 📚 Recursos Adicionais

- [Documentação GitHub Pages](https://docs.github.com/en/pages)
- [Git Basics](https://git-scm.com/book/en/v2/Getting-Started-Git-Basics)
- [Markdown Guide](https://www.markdownguide.org/)

## ✅ Checklist de Publicação

- [ ] Repositório criado no GitHub
- [ ] Arquivos enviados para o repositório
- [ ] GitHub Pages ativado
- [ ] Aplicação acessível via HTTPS
- [ ] Testou todas as funcionalidades
- [ ] Compartilhou a URL com clientes

---

**Pronto para publicar!** 🎉

Qualquer dúvida, consulte a documentação oficial do GitHub Pages.
