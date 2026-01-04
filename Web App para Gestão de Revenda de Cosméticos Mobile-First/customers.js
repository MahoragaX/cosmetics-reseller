/**
 * Módulo de Clientes
 * Gerencia cadastro e histórico de clientes
 */

const Customers = {
    /**
     * Cria um novo cliente
     * @param {object} data - Dados do cliente
     * @returns {Promise}
     */
    async create(data) {
        // Validação
        if (!data.name) {
            throw new Error('Nome do cliente é obrigatório');
        }

        const customer = {
            name: data.name.trim(),
            phone: data.phone ? data.phone.trim() : null,
            notes: data.notes ? data.notes.trim() : '',
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
        };

        return await db.add('customers', customer);
    },

    /**
     * Atualiza um cliente
     * @param {number} id - ID do cliente
     * @param {object} data - Dados atualizados
     * @returns {Promise}
     */
    async update(id, data) {
        const customer = await db.get('customers', id);
        
        if (!customer) {
            throw new Error('Cliente não encontrado');
        }

        if (data.name) customer.name = data.name.trim();
        if (data.phone !== undefined) customer.phone = data.phone ? data.phone.trim() : null;
        if (data.notes !== undefined) customer.notes = data.notes ? data.notes.trim() : '';

        customer.updatedAt = new Date().toISOString();

        return await db.update('customers', customer);
    },

    /**
     * Deleta um cliente
     * @param {number} id - ID do cliente
     * @returns {Promise}
     */
    async delete(id) {
        return await db.delete('customers', id);
    },

    /**
     * Obtém um cliente por ID
     * @param {number} id - ID do cliente
     * @returns {Promise}
     */
    async getById(id) {
        return await db.get('customers', id);
    },

    /**
     * Obtém todos os clientes
     * @returns {Promise}
     */
    async getAll() {
        return await db.getAll('customers');
    },

    /**
     * Busca clientes por nome
     * @param {string} name - Nome do cliente
     * @returns {Promise}
     */
    async searchByName(name) {
        const customers = await this.getAll();
        const searchTerm = name.toLowerCase();
        return customers.filter(c => c.name.toLowerCase().includes(searchTerm));
    },

    /**
     * Busca cliente por telefone
     * @param {string} phone - Telefone
     * @returns {Promise}
     */
    async getByPhone(phone) {
        return await db.getOneByIndex('customers', 'phone', phone);
    },

    /**
     * Obtém histórico de vendas de um cliente
     * @param {number} customerId - ID do cliente
     * @returns {Promise}
     */
    async getSalesHistory(customerId) {
        const sales = await db.getByIndex('sales', 'customerId', customerId);
        return sales.sort((a, b) => new Date(b.saleDate) - new Date(a.saleDate));
    },

    /**
     * Obtém total gasto por um cliente
     * @param {number} customerId - ID do cliente
     * @returns {Promise}
     */
    async getTotalSpent(customerId) {
        const sales = await this.getSalesHistory(customerId);
        return sales.reduce((total, sale) => total + sale.totalAmount, 0);
    },

    /**
     * Obtém total em aberto para um cliente
     * @param {number} customerId - ID do cliente
     * @returns {Promise}
     */
    async getTotalPending(customerId) {
        const sales = await this.getSalesHistory(customerId);
        return sales
            .filter(sale => sale.status === 'pending')
            .reduce((total, sale) => total + sale.pendingAmount, 0);
    },

    /**
     * Obtém número de compras de um cliente
     * @param {number} customerId - ID do cliente
     * @returns {Promise}
     */
    async getPurchaseCount(customerId) {
        const sales = await this.getSalesHistory(customerId);
        return sales.length;
    },

    /**
     * Obtém última compra de um cliente
     * @param {number} customerId - ID do cliente
     * @returns {Promise}
     */
    async getLastPurchase(customerId) {
        const sales = await this.getSalesHistory(customerId);
        return sales.length > 0 ? sales[0] : null;
    },

    /**
     * Obtém clientes com vendas pendentes
     * @returns {Promise}
     */
    async getWithPendingSales() {
        const customers = await this.getAll();
        const customersWithPending = [];

        for (const customer of customers) {
            const pending = await this.getTotalPending(customer.id);
            if (pending > 0) {
                customersWithPending.push({
                    ...customer,
                    pendingAmount: pending
                });
            }
        }

        return customersWithPending;
    },

    /**
     * Obtém clientes mais frequentes
     * @param {number} limit - Limite de resultados
     * @returns {Promise}
     */
    async getTopCustomers(limit = 10) {
        const customers = await this.getAll();
        const customersWithStats = await Promise.all(
            customers.map(async (customer) => ({
                ...customer,
                purchaseCount: await this.getPurchaseCount(customer.id),
                totalSpent: await this.getTotalSpent(customer.id)
            }))
        );

        return customersWithStats
            .sort((a, b) => b.totalSpent - a.totalSpent)
            .slice(0, limit);
    },

    /**
     * Obtém estatísticas de clientes
     * @returns {Promise}
     */
    async getStats() {
        const customers = await this.getAll();
        const allSales = await db.getAll('sales');

        const customersWithPending = await this.getWithPendingSales();
        const totalSpent = allSales.reduce((sum, sale) => sum + sale.totalAmount, 0);
        const totalPending = allSales
            .filter(sale => sale.status === 'pending')
            .reduce((sum, sale) => sum + sale.pendingAmount, 0);

        return {
            total: customers.length,
            withPendingSales: customersWithPending.length,
            totalSpent,
            totalPending,
            averageSpent: customers.length > 0 ? totalSpent / customers.length : 0
        };
    },

    /**
     * Adiciona nota a um cliente
     * @param {number} id - ID do cliente
     * @param {string} note - Nota
     * @returns {Promise}
     */
    async addNote(id, note) {
        const customer = await this.getById(id);
        
        if (!customer) {
            throw new Error('Cliente não encontrado');
        }

        const timestamp = new Date().toLocaleString('pt-BR');
        customer.notes = customer.notes 
            ? `${customer.notes}\n[${timestamp}] ${note}`
            : `[${timestamp}] ${note}`;

        return await db.update('customers', customer);
    }
};

// Exportar para uso em módulos
if (typeof module !== 'undefined' && module.exports) {
    module.exports = Customers;
}
