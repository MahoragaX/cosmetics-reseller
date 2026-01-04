/**
 * Módulo de Telas
 * Renderização e atualização de conteúdo das telas
 */

const Screens = {
    /**
     * Atualiza dashboard
     */
    async updateHome() {
        try {
            const stats = await Sales.getStats();
            const productStats = await Products.getStats();
            const lowStock = await Products.getLowStock();

            // Atualiza totais
            document.getElementById('totalSold').textContent = Format.currency(stats.totalAmount);
            document.getElementById('totalReceived').textContent = Format.currency(stats.totalReceived);
            document.getElementById('totalPending').textContent = Format.currency(stats.totalPending);
            document.getElementById('totalProducts').textContent = productStats.total;

            // Alerta de estoque baixo
            const alertElement = document.getElementById('lowStockAlert');
            if (lowStock.length > 0) {
                alertElement.style.display = 'block';
                const message = lowStock.map(p => `${p.name} (${p.quantity}/${p.minStock})`).join(', ');
                document.getElementById('lowStockMessage').textContent = `${lowStock.length} produto(s) com estoque baixo: ${message}`;
            } else {
                alertElement.style.display = 'none';
            }
        } catch (error) {
            console.error('Erro ao atualizar dashboard:', error);
        }
    },

    /**
     * Renderiza lista de produtos
     */
    async renderProducts(searchTerm = '') {
        try {
            let products = await Products.getAll();

            if (searchTerm) {
                products = await Products.searchByName(searchTerm);
            }

            const container = document.getElementById('productsList');

            if (products.length === 0) {
                container.innerHTML = `
                    <div class="empty-state">
                        <div class="empty-state-icon">📦</div>
                        <div class="empty-state-text">Nenhum produto encontrado</div>
                    </div>
                `;
                return;
            }

            container.innerHTML = products.map(product => {
                const isLowStock = product.quantity <= product.minStock;
                const stockClass = isLowStock ? 'badge-warning' : 'badge-success';
                const stockText = isLowStock ? '⚠️ Baixo' : '✓ OK';

                return `
                    <div class="product-item">
                        <div class="product-info">
                            <div class="product-name">${product.name}</div>
                            <div class="product-details">
                                <span>${product.brand}</span> • 
                                <span>${Format.currency(product.sellPrice)}</span> • 
                                <span class="badge ${stockClass}">${stockText} (${product.quantity})</span>
                            </div>
                        </div>
                        <div class="product-actions">
                            <button class="btn btn-sm btn-secondary" data-action="edit-product" data-id="${product.id}">
                                ✎ Editar
                            </button>
                            <button class="btn btn-sm btn-danger" data-action="delete-product" data-id="${product.id}">
                                🗑️ Deletar
                            </button>
                        </div>
                    </div>
                `;
            }).join('');
        } catch (error) {
            console.error('Erro ao renderizar produtos:', error);
        }
    },

    /**
     * Renderiza lista de clientes
     */
    async renderCustomers(searchTerm = '') {
        try {
            let customers = await Customers.getAll();

            if (searchTerm) {
                customers = await Customers.searchByName(searchTerm);
            }

            const container = document.getElementById('customersList');

            if (customers.length === 0) {
                container.innerHTML = `
                    <div class="empty-state">
                        <div class="empty-state-icon">👥</div>
                        <div class="empty-state-text">Nenhum cliente encontrado</div>
                    </div>
                `;
                return;
            }

            container.innerHTML = await Promise.all(customers.map(async (customer) => {
                const pending = await Customers.getTotalPending(customer.id);
                const spent = await Customers.getTotalSpent(customer.id);

                return `
                    <div class="customer-item">
                        <div class="customer-info">
                            <div class="customer-name">${customer.name}</div>
                            <div class="customer-details">
                                ${customer.phone ? `<span>📱 ${Format.phone(customer.phone)}</span> • ` : ''}
                                <span>Gasto: ${Format.currency(spent)}</span>
                                ${pending > 0 ? `<span class="badge badge-warning">Deve: ${Format.currency(pending)}</span>` : ''}
                            </div>
                        </div>
                        <div class="customer-actions">
                            <button class="btn btn-sm btn-secondary" data-action="view-customer" data-id="${customer.id}">
                                👁️ Ver
                            </button>
                            <button class="btn btn-sm btn-danger" data-action="delete-customer" data-id="${customer.id}">
                                🗑️ Deletar
                            </button>
                        </div>
                    </div>
                `;
            })).then(items => items.join(''));
        } catch (error) {
            console.error('Erro ao renderizar clientes:', error);
        }
    },

    /**
     * Renderiza lista de vendas pendentes
     */
    async renderPendingSales() {
        try {
            const sales = await Sales.getPending();
            const container = document.getElementById('pendingSalesList');

            if (sales.length === 0) {
                container.innerHTML = `
                    <div class="empty-state">
                        <div class="empty-state-icon">✓</div>
                        <div class="empty-state-text">Nenhuma venda pendente</div>
                    </div>
                `;
                return;
            }

            container.innerHTML = await Promise.all(sales.map(async (sale) => {
                const customer = sale.customerId ? await Customers.getById(sale.customerId) : null;

                return `
                    <div class="sale-item">
                        <div class="sale-info">
                            <div class="sale-title">
                                ${customer ? customer.name : 'Cliente não identificado'}
                            </div>
                            <div class="sale-details">
                                <span>Data: ${Format.date(sale.saleDate)}</span> • 
                                <span>Deve: ${Format.currency(sale.pendingAmount)}</span>
                            </div>
                        </div>
                        <div class="sale-actions">
                            <button class="btn btn-sm btn-success" data-action="receive-payment" data-id="${sale.id}">
                                💰 Receber
                            </button>
                        </div>
                    </div>
                `;
            })).then(items => items.join(''));
        } catch (error) {
            console.error('Erro ao renderizar vendas pendentes:', error);
        }
    },

    /**
     * Atualiza seletor de clientes
     */
    async updateCustomerSelect() {
        try {
            const customers = await Customers.getAll();
            const select = document.getElementById('saleCustomer');

            select.innerHTML = '<option value="">Selecione um cliente...</option>' +
                customers.map(c => `<option value="${c.id}">${c.name}</option>`).join('');
        } catch (error) {
            console.error('Erro ao atualizar seletor de clientes:', error);
        }
    },

    /**
     * Atualiza seletor de produtos
     */
    async updateProductSelect() {
        try {
            const products = await Products.getAll();
            const select = document.getElementById('saleProduct');

            select.innerHTML = '<option value="">Selecione um produto...</option>' +
                products.map(p => `<option value="${p.id}">${p.name} - ${Format.currency(p.sellPrice)}</option>`).join('');
        } catch (error) {
            console.error('Erro ao atualizar seletor de produtos:', error);
        }
    },

    /**
     * Atualiza financeiro
     */
    async updateFinancial() {
        try {
            const stats = await Sales.getStats();

            document.getElementById('finTotalSold').textContent = Format.currency(stats.totalAmount);
            document.getElementById('finTotalReceived').textContent = Format.currency(stats.totalReceived);
            document.getElementById('finTotalPending').textContent = Format.currency(stats.totalPending);

            await this.renderPendingSales();
        } catch (error) {
            console.error('Erro ao atualizar financeiro:', error);
        }
    }
};

// Callbacks de entrada de tela
async function onHomeEnter() {
    await Screens.updateHome();
}

async function onProductsEnter() {
    await Screens.renderProducts();
}

async function onCustomersEnter() {
    await Screens.renderCustomers();
}

async function onSalesEnter() {
    await Screens.updateCustomerSelect();
    await Screens.updateProductSelect();
}

async function onFinancialEnter() {
    await Screens.updateFinancial();
}

// Exportar para uso em módulos
if (typeof module !== 'undefined' && module.exports) {
    module.exports = Screens;
}
