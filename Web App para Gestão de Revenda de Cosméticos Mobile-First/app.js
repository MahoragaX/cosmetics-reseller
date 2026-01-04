/**
 * Aplicação Principal
 * Inicialização e orquestração da aplicação
 */

class App {
    constructor() {
        this.isInitialized = false;
    }

    /**
     * Inicializa a aplicação
     */
    async init() {
        try {
            console.log('🚀 Inicializando aplicação...');

            // 1. Inicializa banco de dados
            await db.init();
            console.log('✓ Banco de dados inicializado');

            // 2. Inicializa roteador
            Router.init();
            console.log('✓ Roteador inicializado');

            // 3. Configura event listeners
            this._setupEventListeners();
            console.log('✓ Event listeners configurados');

            // 4. Carrega dados iniciais
            await this._loadInitialData();
            console.log('✓ Dados iniciais carregados');

            // 5. Atualiza dashboard
            await Screens.updateHome();

            this.isInitialized = true;
            console.log('✅ Aplicação inicializada com sucesso');

        } catch (error) {
            console.error('❌ Erro ao inicializar aplicação:', error);
            await Modal.alert(`Erro ao inicializar: ${error.message}`, 'error');
        }
    }

    /**
     * Configura event listeners globais
     * @private
     */
    _setupEventListeners() {
        // Botão de sincronização
        document.getElementById('syncBtn').addEventListener('click', () => this._handleSync());

        // Botão de menu
        document.getElementById('menuBtn').addEventListener('click', () => this._handleMenu());

        // Busca de produtos
        document.getElementById('productSearch').addEventListener('input', (e) => {
            Screens.renderProducts(e.target.value);
        });

        // Busca de clientes
        document.getElementById('customerSearch').addEventListener('input', (e) => {
            Screens.renderCustomers(e.target.value);
        });

        // Ações de produtos
        document.addEventListener('click', (e) => {
            if (e.target.closest('[data-action="add-product"]')) {
                this._handleAddProduct();
            }
            if (e.target.closest('[data-action="edit-product"]')) {
                const id = e.target.closest('[data-action="edit-product"]').dataset.id;
                this._handleEditProduct(parseInt(id));
            }
            if (e.target.closest('[data-action="delete-product"]')) {
                const id = e.target.closest('[data-action="delete-product"]').dataset.id;
                this._handleDeleteProduct(parseInt(id));
            }
        });

        // Ações de clientes
        document.addEventListener('click', (e) => {
            if (e.target.closest('[data-action="add-customer"]')) {
                this._handleAddCustomer();
            }
            if (e.target.closest('[data-action="quick-customer"]')) {
                this._handleAddCustomer();
            }
            if (e.target.closest('[data-action="view-customer"]')) {
                const id = e.target.closest('[data-action="view-customer"]').dataset.id;
                this._handleViewCustomer(parseInt(id));
            }
            if (e.target.closest('[data-action="delete-customer"]')) {
                const id = e.target.closest('[data-action="delete-customer"]').dataset.id;
                this._handleDeleteCustomer(parseInt(id));
            }
        });

        // Ações de vendas
        document.addEventListener('click', (e) => {
            if (e.target.closest('[data-action="add-to-cart"]')) {
                this._handleAddToCart();
            }
            if (e.target.closest('[data-action="scan-barcode"]')) {
                this._handleScanBarcode();
            }
            if (e.target.closest('[data-action="complete-sale"]')) {
                this._handleCompleteSale();
            }
            if (e.target.closest('[data-action="cancel-sale"]')) {
                this._handleCancelSale();
            }
            if (e.target.closest('[data-action="receive-payment"]')) {
                const id = e.target.closest('[data-action="receive-payment"]').dataset.id;
                this._handleReceivePayment(parseInt(id));
            }
        });

        // Atualiza total ao mudar desconto
        document.getElementById('saleDiscount').addEventListener('change', () => {
            this._updateSaleTotal();
        });

        // Atualiza total ao mudar tipo de venda
        document.querySelectorAll('input[name="saleType"]').forEach(radio => {
            radio.addEventListener('change', () => {
                const paidGroup = document.getElementById('paidAmountGroup');
                if (radio.value === 'paid') {
                    paidGroup.style.display = 'block';
                } else {
                    paidGroup.style.display = 'none';
                }
            });
        });
    }

    /**
     * Carrega dados iniciais
     * @private
     */
    async _loadInitialData() {
        // Verifica se há dados
        const stats = await db.getStats();
        
        if (stats.products === 0) {
            // Adiciona produtos de exemplo
            await this._addSampleData();
        }
    }

    /**
     * Adiciona dados de exemplo
     * @private
     */
    async _addSampleData() {
        const sampleProducts = [
            {
                name: 'Hidratante Facial',
                brand: 'Natura',
                barcode: '7506307000000',
                costPrice: 25.00,
                sellPrice: 45.00,
                quantity: 10,
                minStock: 3
            },
            {
                name: 'Sérum Vitamina C',
                brand: 'O Boticário',
                barcode: '7506307000001',
                costPrice: 35.00,
                sellPrice: 65.00,
                quantity: 5,
                minStock: 2
            },
            {
                name: 'Protetor Solar',
                brand: 'Eudora',
                barcode: '7506307000002',
                costPrice: 20.00,
                sellPrice: 40.00,
                quantity: 15,
                minStock: 5
            }
        ];

        for (const product of sampleProducts) {
            try {
                await Products.create(product);
            } catch (error) {
                console.warn(`Erro ao adicionar produto de exemplo: ${error.message}`);
            }
        }

        console.log('✓ Dados de exemplo adicionados');
    }

    /**
     * Sincroniza dados
     * @private
     */
    async _handleSync() {
        try {
            const btn = document.getElementById('syncBtn');
            btn.style.animation = 'spin 1s linear infinite';

            // Simula sincronização
            await new Promise(resolve => setTimeout(resolve, 1000));

            await Modal.alert('Dados sincronizados com sucesso!', 'success');
            btn.style.animation = '';
        } catch (error) {
            await Modal.alert(`Erro ao sincronizar: ${error.message}`, 'error');
        }
    }

    /**
     * Abre menu
     * @private
     */
    async _handleMenu() {
        try {
            const result = await Modal.create({
                title: 'Menu',
                content: `
                    <div style="display: flex; flex-direction: column; gap: var(--space-md);">
                        <button class="btn btn-primary btn-large" id="exportBtn">📥 Exportar Dados</button>
                        <button class="btn btn-secondary btn-large" id="importBtn">📤 Importar Dados</button>
                        <button class="btn btn-secondary btn-large" id="clearBtn">🗑️ Limpar Dados</button>
                        <button class="btn btn-secondary btn-large" id="aboutBtn">ℹ️ Sobre</button>
                    </div>
                `,
                size: 'sm'
            });
        } catch (error) {
            // Menu fechado
        }

        // Event listeners do menu
        document.getElementById('exportBtn')?.addEventListener('click', () => this._handleExport());
        document.getElementById('importBtn')?.addEventListener('click', () => this._handleImport());
        document.getElementById('clearBtn')?.addEventListener('click', () => this._handleClear());
        document.getElementById('aboutBtn')?.addEventListener('click', () => this._handleAbout());
    }

    /**
     * Exporta dados
     * @private
     */
    async _handleExport() {
        try {
            const data = await db.exportData();
            const json = JSON.stringify(data, null, 2);
            const blob = new Blob([json], { type: 'application/json' });
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = `cosmetics-backup-${new Date().toISOString().split('T')[0]}.json`;
            a.click();
            URL.revokeObjectURL(url);

            await Modal.alert('Dados exportados com sucesso!', 'success');
        } catch (error) {
            await Modal.alert(`Erro ao exportar: ${error.message}`, 'error');
        }
    }

    /**
     * Importa dados
     * @private
     */
    async _handleImport() {
        try {
            const input = document.createElement('input');
            input.type = 'file';
            input.accept = '.json';
            input.onchange = async (e) => {
                const file = e.target.files[0];
                const text = await file.text();
                const data = JSON.parse(text);

                const confirmed = await Modal.confirm('Isso irá substituir todos os dados. Continuar?');
                if (confirmed) {
                    await db.importData(data);
                    await Modal.alert('Dados importados com sucesso!', 'success');
                    location.reload();
                }
            };
            input.click();
        } catch (error) {
            await Modal.alert(`Erro ao importar: ${error.message}`, 'error');
        }
    }

    /**
     * Limpa dados
     * @private
     */
    async _handleClear() {
        try {
            const confirmed = await Modal.confirm('Isso irá deletar TODOS os dados. Continuar?');
            if (confirmed) {
                await db.clearAll();
                await Modal.alert('Dados deletados com sucesso!', 'success');
                location.reload();
            }
        } catch (error) {
            await Modal.alert(`Erro ao limpar: ${error.message}`, 'error');
        }
    }

    /**
     * Exibe sobre
     * @private
     */
    async _handleAbout() {
        await Modal.alert(
            'Gestor de Cosméticos v1.0\n\nAplicação para gestão de revenda de cosméticos.\n\n© 2024',
            'info'
        );
    }

    /**
     * Adiciona produto
     * @private
     */
    async _handleAddProduct() {
        try {
            const data = await Modal.form('Novo Produto', [
                { label: 'Nome', type: 'text' },
                { label: 'Marca', type: 'text' },
                { label: 'Código de Barras', type: 'text' },
                { label: 'Preço de Custo', type: 'number' },
                { label: 'Preço de Venda', type: 'number' },
                { label: 'Quantidade', type: 'number' },
                { label: 'Estoque Mínimo', type: 'number' }
            ]);

            await Products.create({
                name: data['Nome'],
                brand: data['Marca'],
                barcode: data['Código de Barras'],
                costPrice: data['Preço de Custo'],
                sellPrice: data['Preço de Venda'],
                quantity: data['Quantidade'],
                minStock: data['Estoque Mínimo']
            });

            await Modal.alert('Produto adicionado com sucesso!', 'success');
            await Screens.renderProducts();
        } catch (error) {
            if (error.message !== 'Cancelado') {
                await Modal.alert(`Erro: ${error.message}`, 'error');
            }
        }
    }

    /**
     * Edita produto
     * @private
     */
    async _handleEditProduct(id) {
        try {
            const product = await Products.getById(id);
            if (!product) throw new Error('Produto não encontrado');

            const data = await Modal.form('Editar Produto', [
                { label: 'Nome', type: 'text', value: product.name },
                { label: 'Marca', type: 'text', value: product.brand },
                { label: 'Preço de Custo', type: 'number', value: product.costPrice },
                { label: 'Preço de Venda', type: 'number', value: product.sellPrice },
                { label: 'Estoque Mínimo', type: 'number', value: product.minStock }
            ]);

            await Products.update(id, {
                name: data['Nome'],
                brand: data['Marca'],
                costPrice: data['Preço de Custo'],
                sellPrice: data['Preço de Venda'],
                minStock: data['Estoque Mínimo']
            });

            await Modal.alert('Produto atualizado com sucesso!', 'success');
            await Screens.renderProducts();
        } catch (error) {
            if (error.message !== 'Cancelado') {
                await Modal.alert(`Erro: ${error.message}`, 'error');
            }
        }
    }

    /**
     * Deleta produto
     * @private
     */
    async _handleDeleteProduct(id) {
        try {
            const confirmed = await Modal.confirm('Deseja deletar este produto?');
            if (confirmed) {
                await Products.delete(id);
                await Modal.alert('Produto deletado com sucesso!', 'success');
                await Screens.renderProducts();
            }
        } catch (error) {
            await Modal.alert(`Erro: ${error.message}`, 'error');
        }
    }

    /**
     * Adiciona cliente
     * @private
     */
    async _handleAddCustomer() {
        try {
            const data = await Modal.form('Novo Cliente', [
                { label: 'Nome', type: 'text' },
                { label: 'Telefone', type: 'text' },
                { label: 'Observações', type: 'textarea' }
            ]);

            await Customers.create({
                name: data['Nome'],
                phone: data['Telefone'],
                notes: data['Observações']
            });

            await Modal.alert('Cliente adicionado com sucesso!', 'success');
            await Screens.renderCustomers();
            await Screens.updateCustomerSelect();
        } catch (error) {
            if (error.message !== 'Cancelado') {
                await Modal.alert(`Erro: ${error.message}`, 'error');
            }
        }
    }

    /**
     * Visualiza cliente
     * @private
     */
    async _handleViewCustomer(id) {
        try {
            const customer = await Customers.getById(id);
            const sales = await Customers.getSalesHistory(id);
            const spent = await Customers.getTotalSpent(id);
            const pending = await Customers.getTotalPending(id);

            let salesHTML = '<div style="margin-top: var(--space-md);">';
            if (sales.length > 0) {
                salesHTML += '<h4>Histórico de Compras</h4>';
                salesHTML += sales.map(s => `
                    <div style="padding: var(--space-sm); border-bottom: 1px solid var(--color-border);">
                        <strong>${Format.date(s.saleDate)}</strong> - ${Format.currency(s.finalTotal)}
                        ${s.status === 'pending' ? `<span class="badge badge-warning">Deve: ${Format.currency(s.pendingAmount)}</span>` : ''}
                    </div>
                `).join('');
            } else {
                salesHTML += '<p style="color: var(--color-text-secondary);">Nenhuma compra registrada</p>';
            }
            salesHTML += '</div>';

            await Modal.create({
                title: customer.name,
                content: `
                    <div>
                        <p><strong>Telefone:</strong> ${customer.phone || 'Não informado'}</p>
                        <p><strong>Total Gasto:</strong> ${Format.currency(spent)}</p>
                        <p><strong>Pendente:</strong> ${Format.currency(pending)}</p>
                        ${customer.notes ? `<p><strong>Observações:</strong> ${customer.notes}</p>` : ''}
                        ${salesHTML}
                    </div>
                `,
                buttons: [{ text: 'Fechar', type: 'primary' }],
                size: 'md'
            });
        } catch (error) {
            await Modal.alert(`Erro: ${error.message}`, 'error');
        }
    }

    /**
     * Deleta cliente
     * @private
     */
    async _handleDeleteCustomer(id) {
        try {
            const confirmed = await Modal.confirm('Deseja deletar este cliente?');
            if (confirmed) {
                await Customers.delete(id);
                await Modal.alert('Cliente deletado com sucesso!', 'success');
                await Screens.renderCustomers();
                await Screens.updateCustomerSelect();
            }
        } catch (error) {
            await Modal.alert(`Erro: ${error.message}`, 'error');
        }
    }

    /**
     * Adiciona item ao carrinho
     * @private
     */
    async _handleAddToCart() {
        try {
            const productId = parseInt(document.getElementById('saleProduct').value);
            const quantity = parseInt(document.getElementById('saleQuantity').value);

            if (!productId || quantity <= 0) {
                await Modal.alert('Selecione um produto e quantidade válida', 'warning');
                return;
            }

            const product = await Products.getById(productId);
            if (!product) throw new Error('Produto não encontrado');

            if (product.quantity < quantity) {
                await Modal.alert(`Estoque insuficiente. Disponível: ${product.quantity}`, 'warning');
                return;
            }

            // Adiciona ao carrinho (armazenado em sessão)
            if (!window.saleCart) {
                window.saleCart = [];
            }

            window.saleCart.push({
                productId: product.id,
                name: product.name,
                quantity: quantity,
                price: product.sellPrice,
                subtotal: quantity * product.sellPrice
            });

            this._updateSaleCart();
            document.getElementById('saleProduct').value = '';
            document.getElementById('saleQuantity').value = '1';
        } catch (error) {
            await Modal.alert(`Erro: ${error.message}`, 'error');
        }
    }

    /**
     * Atualiza exibição do carrinho
     * @private
     */
    _updateSaleCart() {
        const cart = window.saleCart || [];
        const container = document.getElementById('saleItemsList');

        if (cart.length === 0) {
            container.innerHTML = '<p style="color: var(--color-text-secondary); text-align: center;">Nenhum item adicionado</p>';
            this._updateSaleTotal();
            return;
        }

        container.innerHTML = cart.map((item, idx) => `
            <div class="item-row">
                <div class="item-info">
                    <div class="item-name">${item.name}</div>
                    <div class="item-details">${item.quantity}x ${Format.currency(item.price)} = ${Format.currency(item.subtotal)}</div>
                </div>
                <button class="btn btn-sm btn-danger" data-action="remove-item" data-index="${idx}">
                    ✕
                </button>
            </div>
        `).join('');

        // Event listeners para remover itens
        container.querySelectorAll('[data-action="remove-item"]').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const idx = parseInt(e.target.closest('[data-action="remove-item"]').dataset.index);
                window.saleCart.splice(idx, 1);
                this._updateSaleCart();
            });
        });

        this._updateSaleTotal();
    }

    /**
     * Atualiza total da venda
     * @private
     */
    _updateSaleTotal() {
        const cart = window.saleCart || [];
        const subtotal = cart.reduce((sum, item) => sum + item.subtotal, 0);
        const discount = parseFloat(document.getElementById('saleDiscount').value) || 0;
        const total = subtotal - discount;

        document.getElementById('saleSubtotal').textContent = Format.currency(subtotal);
        document.getElementById('saleTotal').textContent = Format.currency(Math.max(0, total));
    }

    /**
     * Lê código de barras
     * @private
     */
    async _handleScanBarcode() {
        try {
            if (!BarcodeScanner.isSupported()) {
                await Modal.alert('Câmera não disponível neste navegador', 'warning');
                return;
            }

            const barcode = await BarcodeScanner.scan();
            const product = await Products.getByBarcode(barcode);

            if (product) {
                document.getElementById('saleProduct').value = product.id;
                document.getElementById('saleQuantity').value = '1';
                await Modal.alert(`Produto encontrado: ${product.name}`, 'success');
            } else {
                await Modal.alert('Produto não encontrado', 'warning');
            }
        } catch (error) {
            if (error.message !== 'Leitura cancelada') {
                await Modal.alert(`Erro: ${error.message}`, 'error');
            }
        }
    }

    /**
     * Completa venda
     * @private
     */
    async _handleCompleteSale() {
        try {
            const cart = window.saleCart || [];
            if (cart.length === 0) {
                await Modal.alert('Adicione produtos à venda', 'warning');
                return;
            }

            const customerId = parseInt(document.getElementById('saleCustomer').value) || null;
            const type = document.querySelector('input[name="saleType"]:checked').value;
            const discount = parseFloat(document.getElementById('saleDiscount').value) || 0;
            const subtotal = cart.reduce((sum, item) => sum + item.subtotal, 0);
            const paidAmount = type === 'paid' ? parseFloat(document.getElementById('salePaidAmount').value) || subtotal : 0;

            const saleId = await Sales.create({
                customerId,
                items: cart,
                totalAmount: subtotal,
                discount,
                type,
                paidAmount
            });

            window.saleCart = [];
            this._resetSaleForm();

            await Modal.alert('Venda realizada com sucesso!', 'success');
            Router.navigate('home');
        } catch (error) {
            await Modal.alert(`Erro: ${error.message}`, 'error');
        }
    }

    /**
     * Cancela venda
     * @private
     */
    async _handleCancelSale() {
        try {
            const confirmed = await Modal.confirm('Deseja cancelar esta venda?');
            if (confirmed) {
                window.saleCart = [];
                this._resetSaleForm();
                Router.navigate('home');
            }
        } catch (error) {
            await Modal.alert(`Erro: ${error.message}`, 'error');
        }
    }

    /**
     * Recebe pagamento
     * @private
     */
    async _handleReceivePayment(saleId) {
        try {
            const sale = await Sales.getById(saleId);
            if (!sale) throw new Error('Venda não encontrada');

            const amount = await Modal.prompt('Valor do pagamento:', sale.pendingAmount.toString());
            const parsedAmount = parseFloat(amount);

            if (isNaN(parsedAmount) || parsedAmount <= 0) {
                await Modal.alert('Valor inválido', 'warning');
                return;
            }

            await Payments.record(saleId, parsedAmount);
            await Modal.alert('Pagamento registrado com sucesso!', 'success');
            await Screens.updateFinancial();
        } catch (error) {
            if (error.message !== 'Cancelado') {
                await Modal.alert(`Erro: ${error.message}`, 'error');
            }
        }
    }

    /**
     * Reseta formulário de venda
     * @private
     */
    _resetSaleForm() {
        document.getElementById('saleCustomer').value = '';
        document.getElementById('saleProduct').value = '';
        document.getElementById('saleQuantity').value = '1';
        document.getElementById('saleDiscount').value = '0';
        document.getElementById('salePaidAmount').value = '0';
        document.querySelector('input[name="saleType"][value="paid"]').checked = true;
        document.getElementById('paidAmountGroup').style.display = 'block';
        document.getElementById('saleItemsList').innerHTML = '';
        this._updateSaleTotal();
    }
}

// Inicializa aplicação quando o DOM estiver pronto
document.addEventListener('DOMContentLoaded', async () => {
    const app = new App();
    await app.init();
});
