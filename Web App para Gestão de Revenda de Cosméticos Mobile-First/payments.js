/**
 * Módulo de Pagamentos
 * Gerencia registro de pagamentos e recebimentos
 */

const Payments = {
    /**
     * Registra um pagamento
     * @param {number} saleId - ID da venda
     * @param {number} amount - Valor do pagamento
     * @param {Date|string} paymentDate - Data do pagamento
     * @returns {Promise}
     */
    async record(saleId, amount, paymentDate = new Date().toISOString()) {
        const sale = await db.get('sales', saleId);
        
        if (!sale) {
            throw new Error('Venda não encontrada');
        }

        if (amount <= 0) {
            throw new Error('Valor do pagamento deve ser positivo');
        }

        // Valida se o pagamento não ultrapassa o valor devido
        if (amount > sale.pendingAmount) {
            throw new Error(`Valor do pagamento não pode exceder o valor devido (R$ ${sale.pendingAmount.toFixed(2)})`);
        }

        const payment = {
            saleId: saleId,
            amount: parseFloat(amount),
            paymentDate: paymentDate,
            createdAt: new Date().toISOString()
        };

        const paymentId = await db.add('payments', payment);

        // Atualiza venda
        sale.paidAmount += amount;
        sale.pendingAmount -= amount;
        
        if (sale.pendingAmount <= 0.01) { // Margem de erro para arredondamento
            sale.status = 'paid';
            sale.paymentDate = new Date().toISOString();
            sale.pendingAmount = 0;
        }

        await db.update('sales', sale);

        return paymentId;
    },

    /**
     * Obtém um pagamento por ID
     * @param {number} id - ID do pagamento
     * @returns {Promise}
     */
    async getById(id) {
        return await db.get('payments', id);
    },

    /**
     * Obtém todos os pagamentos
     * @returns {Promise}
     */
    async getAll() {
        return await db.getAll('payments');
    },

    /**
     * Obtém pagamentos de uma venda
     * @param {number} saleId - ID da venda
     * @returns {Promise}
     */
    async getBySale(saleId) {
        const payments = await db.getByIndex('payments', 'saleId', saleId);
        return payments.sort((a, b) => new Date(b.paymentDate) - new Date(a.paymentDate));
    },

    /**
     * Obtém pagamentos por período
     * @param {Date|string} startDate - Data inicial
     * @param {Date|string} endDate - Data final
     * @returns {Promise}
     */
    async getByPeriod(startDate, endDate) {
        const payments = await this.getAll();
        const start = new Date(startDate).getTime();
        const end = new Date(endDate).getTime();

        return payments.filter(p => {
            const paymentTime = new Date(p.paymentDate).getTime();
            return paymentTime >= start && paymentTime <= end;
        });
    },

    /**
     * Obtém pagamentos do dia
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
     * Obtém total de pagamentos
     * @returns {Promise}
     */
    async getTotal() {
        const payments = await this.getAll();
        return payments.reduce((sum, p) => sum + p.amount, 0);
    },

    /**
     * Obtém total de pagamentos do dia
     * @returns {Promise}
     */
    async getTodayTotal() {
        const payments = await this.getToday();
        return payments.reduce((sum, p) => sum + p.amount, 0);
    },

    /**
     * Obtém total de pagamentos por período
     * @param {Date|string} startDate - Data inicial
     * @param {Date|string} endDate - Data final
     * @returns {Promise}
     */
    async getTotalByPeriod(startDate, endDate) {
        const payments = await this.getByPeriod(startDate, endDate);
        return payments.reduce((sum, p) => sum + p.amount, 0);
    },

    /**
     * Deleta um pagamento (revertendo a venda)
     * @param {number} id - ID do pagamento
     * @returns {Promise}
     */
    async delete(id) {
        const payment = await this.getById(id);
        
        if (!payment) {
            throw new Error('Pagamento não encontrado');
        }

        const sale = await db.get('sales', payment.saleId);
        
        if (sale) {
            sale.paidAmount -= payment.amount;
            sale.pendingAmount += payment.amount;
            sale.status = 'pending';
            
            await db.update('sales', sale);
        }

        return await db.delete('payments', id);
    },

    /**
     * Obtém estatísticas de pagamentos
     * @returns {Promise}
     */
    async getStats() {
        const payments = await this.getAll();
        const today = await this.getToday();

        return {
            total: payments.length,
            totalAmount: await this.getTotal(),
            todayCount: today.length,
            todayAmount: await this.getTodayTotal()
        };
    },

    /**
     * Obtém resumo financeiro
     * @returns {Promise}
     */
    async getFinancialSummary() {
        const sales = await Sales.getAll();
        const payments = await this.getAll();

        const totalSold = sales.reduce((sum, s) => sum + s.finalTotal, 0);
        const totalReceived = payments.reduce((sum, p) => sum + p.amount, 0);
        const totalPending = sales.reduce((sum, s) => sum + s.pendingAmount, 0);

        return {
            totalSold,
            totalReceived,
            totalPending,
            receivedPercentage: totalSold > 0 ? (totalReceived / totalSold) * 100 : 0
        };
    }
};

// Exportar para uso em módulos
if (typeof module !== 'undefined' && module.exports) {
    module.exports = Payments;
}
