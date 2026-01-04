/**
 * Módulo de Vendas
 * Gerencia registro e processamento de vendas
 */

const Sales = {
    /**
     * Cria uma nova venda
     * @param {object} data - Dados da venda
     * @returns {Promise}
     */
    async create(data) {
        // Validação
        if (!data.items || data.items.length === 0) {
            throw new Error('Venda deve conter pelo menos um item');
        }

        if (data.totalAmount <= 0) {
            throw new Error('Valor total deve ser positivo');
        }

        // Valida tipo de venda
        if (!['paid', 'pending'].includes(data.type)) {
            throw new Error('Tipo de venda inválido');
        }

        // Calcula valores
        const totalAmount = parseFloat(data.totalAmount);
        const discount = parseFloat(data.discount) || 0;
        const finalTotal = totalAmount - discount;
        
        let paidAmount = 0;
        let pendingAmount = 0;
        let status = 'paid';

        if (data.type === 'paid') {
            paidAmount = parseFloat(data.paidAmount) || finalTotal;
            pendingAmount = Math.max(0, finalTotal - paidAmount);
            status = pendingAmount > 0 ? 'pending' : 'paid';
        } else {
            pendingAmount = finalTotal;
            status = 'pending';
        }

        // Reduz estoque dos produtos
        for (const item of data.items) {
            try {
                await Products.decreaseStock(item.productId, item.quantity, 'venda');
            } catch (error) {
                throw new Error(`Erro ao atualizar estoque: ${error.message}`);
            }
        }

        const sale = {
            customerId: data.customerId || null,
            items: data.items,
            totalAmount: totalAmount,
            discount: discount,
            finalTotal: finalTotal,
            paidAmount: paidAmount,
            pendingAmount: pendingAmount,
            status: status,
            saleDate: new Date().toISOString(),
            paymentDate: status === 'paid' ? new Date().toISOString() : null,
            notes: data.notes || ''
        };

        const saleId = await db.add('sales', sale);

        // Se há pagamento, registra no histórico
        if (paidAmount > 0) {
            await Payments.record(saleId, paidAmount, new Date().toISOString());
        }

        return saleId;
    },

    /**
     * Atualiza uma venda
     * @param {number} id - ID da venda
     * @param {object} data - Dados atualizados
     * @returns {Promise}
     */
    async update(id, data) {
        const sale = await db.get('sales', id);
        
        if (!sale) {
            throw new Error('Venda não encontrada');
        }

        if (data.notes !== undefined) sale.notes = data.notes;
        if (data.customerId !== undefined) sale.customerId = data.customerId;

        return await db.update('sales', sale);
    },

    /**
     * Deleta uma venda (revertendo estoque)
     * @param {number} id - ID da venda
     * @returns {Promise}
     */
    async delete(id) {
        const sale = await db.get('sales', id);
        
        if (!sale) {
            throw new Error('Venda não encontrada');
        }

        // Reverte estoque
        for (const item of sale.items) {
            try {
                await Products.increaseStock(item.productId, item.quantity, 'devolução');
            } catch (error) {
                console.error(`Erro ao reverter estoque: ${error.message}`);
            }
        }

        // Deleta pagamentos associados
        const payments = await db.getByIndex('payments', 'saleId', id);
        for (const payment of payments) {
            await db.delete('payments', payment.id);
        }

        return await db.delete('sales', id);
    },

    /**
     * Obtém uma venda por ID
     * @param {number} id - ID da venda
     * @returns {Promise}
     */
    async getById(id) {
        return await db.get('sales', id);
    },

    /**
     * Obtém todas as vendas
     * @returns {Promise}
     */
    async getAll() {
        return await db.getAll('sales');
    },

    /**
     * Obtém vendas de um cliente
     * @param {number} customerId - ID do cliente
     * @returns {Promise}
     */
    async getByCustomer(customerId) {
        return await db.getByIndex('sales', 'customerId', customerId);
    },

    /**
     * Obtém vendas pendentes (fiadas)
     * @returns {Promise}
     */
    async getPending() {
        const sales = await this.getAll();
        return sales.filter(s => s.status === 'pending').sort((a, b) => 
            new Date(b.saleDate) - new Date(a.saleDate)
        );
    },

    /**
     * Obtém vendas pagas
     * @returns {Promise}
     */
    async getPaid() {
        const sales = await this.getAll();
        return sales.filter(s => s.status === 'paid').sort((a, b) => 
            new Date(b.saleDate) - new Date(a.saleDate)
        );
    },

    /**
     * Obtém vendas por período
     * @param {Date|string} startDate - Data inicial
     * @param {Date|string} endDate - Data final
     * @returns {Promise}
     */
    async getByPeriod(startDate, endDate) {
        const sales = await this.getAll();
        const start = new Date(startDate).getTime();
        const end = new Date(endDate).getTime();

        return sales.filter(s => {
            const saleTime = new Date(s.saleDate).getTime();
            return saleTime >= start && saleTime <= end;
        });
    },

    /**
     * Obtém vendas do dia
     * @returns {Promise}
     */
    async getToday() {
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        
        const tomorrow = new Date(today);
        tomorrow.setDate(tomorrow.getDate() + 1);

        return await this.getByPeriod(today, tomorrow);
    },

    /**
     * Obtém total de vendas
     * @returns {Promise}
     */
    async getTotal() {
        const sales = await this.getAll();
        return sales.reduce((sum, sale) => sum + sale.finalTotal, 0);
    },

    /**
     * Obtém total recebido
     * @returns {Promise}
     */
    async getTotalReceived() {
        const sales = await this.getAll();
        return sales.reduce((sum, sale) => sum + sale.paidAmount, 0);
    },

    /**
     * Obtém total pendente
     * @returns {Promise}
     */
    async getTotalPending() {
        const sales = await this.getAll();
        return sales.reduce((sum, sale) => sum + sale.pendingAmount, 0);
    },

    /**
     * Obtém estatísticas de vendas
     * @returns {Promise}
     */
    async getStats() {
        const sales = await this.getAll();
        const today = await this.getToday();
        const pending = await this.getPending();

        return {
            total: sales.length,
            totalAmount: await this.getTotal(),
            totalReceived: await this.getTotalReceived(),
            totalPending: await this.getTotalPending(),
            todayCount: today.length,
            todayAmount: today.reduce((sum, s) => sum + s.finalTotal, 0),
            pendingCount: pending.length,
            pendingAmount: pending.reduce((sum, s) => sum + s.pendingAmount, 0)
        };
    },

    /**
     * Obtém produtos mais vendidos
     * @param {number} limit - Limite de resultados
     * @returns {Promise}
     */
    async getTopProducts(limit = 10) {
        const sales = await this.getAll();
        const productSales = {};

        for (const sale of sales) {
            for (const item of sale.items) {
                if (!productSales[item.productId]) {
                    productSales[item.productId] = {
                        productId: item.productId,
                        quantity: 0,
                        revenue: 0
                    };
                }
                productSales[item.productId].quantity += item.quantity;
                productSales[item.productId].revenue += item.quantity * item.price;
            }
        }

        return Object.values(productSales)
            .sort((a, b) => b.revenue - a.revenue)
            .slice(0, limit);
    }
};

// Exportar para uso em módulos
if (typeof module !== 'undefined' && module.exports) {
    module.exports = Sales;
}
