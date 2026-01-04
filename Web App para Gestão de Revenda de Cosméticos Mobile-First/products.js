/**
 * Módulo de Produtos
 * Gerencia cadastro, estoque e operações com produtos
 */

const Products = {
    /**
     * Cria um novo produto
     * @param {object} data - Dados do produto
     * @returns {Promise}
     */
    async create(data) {
        // Validação
        if (!data.name || !data.brand || !data.sellPrice) {
            throw new Error('Nome, marca e preço de venda são obrigatórios');
        }

        if (data.costPrice < 0 || data.sellPrice < 0) {
            throw new Error('Preços não podem ser negativos');
        }

        if (data.sellPrice < data.costPrice) {
            throw new Error('Preço de venda deve ser maior que o preço de custo');
        }

        const product = {
            name: data.name.trim(),
            brand: data.brand.trim(),
            barcode: data.barcode ? data.barcode.trim() : null,
            costPrice: parseFloat(data.costPrice),
            sellPrice: parseFloat(data.sellPrice),
            quantity: parseInt(data.quantity) || 0,
            minStock: parseInt(data.minStock) || 5,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
        };

        // Verifica se código de barras já existe
        if (product.barcode) {
            const existing = await db.getOneByIndex('products', 'barcode', product.barcode);
            if (existing) {
                throw new Error('Código de barras já cadastrado');
            }
        }

        return await db.add('products', product);
    },

    /**
     * Atualiza um produto
     * @param {number} id - ID do produto
     * @param {object} data - Dados atualizados
     * @returns {Promise}
     */
    async update(id, data) {
        const product = await db.get('products', id);
        
        if (!product) {
            throw new Error('Produto não encontrado');
        }

        // Atualiza campos
        if (data.name) product.name = data.name.trim();
        if (data.brand) product.brand = data.brand.trim();
        if (data.barcode !== undefined) product.barcode = data.barcode ? data.barcode.trim() : null;
        if (data.costPrice !== undefined) product.costPrice = parseFloat(data.costPrice);
        if (data.sellPrice !== undefined) product.sellPrice = parseFloat(data.sellPrice);
        if (data.minStock !== undefined) product.minStock = parseInt(data.minStock);

        // Validações
        if (product.costPrice < 0 || product.sellPrice < 0) {
            throw new Error('Preços não podem ser negativos');
        }

        if (product.sellPrice < product.costPrice) {
            throw new Error('Preço de venda deve ser maior que o preço de custo');
        }

        product.updatedAt = new Date().toISOString();

        return await db.update('products', product);
    },

    /**
     * Deleta um produto
     * @param {number} id - ID do produto
     * @returns {Promise}
     */
    async delete(id) {
        return await db.delete('products', id);
    },

    /**
     * Obtém um produto por ID
     * @param {number} id - ID do produto
     * @returns {Promise}
     */
    async getById(id) {
        return await db.get('products', id);
    },

    /**
     * Obtém todos os produtos
     * @returns {Promise}
     */
    async getAll() {
        return await db.getAll('products');
    },

    /**
     * Busca produtos por nome
     * @param {string} name - Nome do produto
     * @returns {Promise}
     */
    async searchByName(name) {
        const products = await this.getAll();
        const searchTerm = name.toLowerCase();
        return products.filter(p => 
            p.name.toLowerCase().includes(searchTerm) ||
            p.brand.toLowerCase().includes(searchTerm)
        );
    },

    /**
     * Busca produto por código de barras
     * @param {string} barcode - Código de barras
     * @returns {Promise}
     */
    async getByBarcode(barcode) {
        return await db.getOneByIndex('products', 'barcode', barcode);
    },

    /**
     * Obtém produtos com estoque baixo
     * @returns {Promise}
     */
    async getLowStock() {
        const products = await this.getAll();
        return products.filter(p => p.quantity <= p.minStock);
    },

    /**
     * Obtém produtos sem estoque
     * @returns {Promise}
     */
    async getOutOfStock() {
        const products = await this.getAll();
        return products.filter(p => p.quantity === 0);
    },

    /**
     * Aumenta quantidade em estoque
     * @param {number} id - ID do produto
     * @param {number} quantity - Quantidade a adicionar
     * @param {string} reason - Motivo (entrada, devolução, etc)
     * @returns {Promise}
     */
    async increaseStock(id, quantity, reason = 'entrada') {
        const product = await this.getById(id);
        
        if (!product) {
            throw new Error('Produto não encontrado');
        }

        if (quantity <= 0) {
            throw new Error('Quantidade deve ser positiva');
        }

        product.quantity += quantity;
        product.updatedAt = new Date().toISOString();

        await db.update('products', product);

        // Log de movimentação (opcional)
        console.log(`Estoque aumentado: ${product.name} (+${quantity}) - ${reason}`);

        return product;
    },

    /**
     * Diminui quantidade em estoque
     * @param {number} id - ID do produto
     * @param {number} quantity - Quantidade a remover
     * @param {string} reason - Motivo (venda, devolução, etc)
     * @returns {Promise}
     */
    async decreaseStock(id, quantity, reason = 'venda') {
        const product = await this.getById(id);
        
        if (!product) {
            throw new Error('Produto não encontrado');
        }

        if (quantity <= 0) {
            throw new Error('Quantidade deve ser positiva');
        }

        if (product.quantity < quantity) {
            throw new Error(`Estoque insuficiente. Disponível: ${product.quantity}`);
        }

        product.quantity -= quantity;
        product.updatedAt = new Date().toISOString();

        await db.update('products', product);

        // Log de movimentação (opcional)
        console.log(`Estoque diminuído: ${product.name} (-${quantity}) - ${reason}`);

        return product;
    },

    /**
     * Define quantidade exata em estoque
     * @param {number} id - ID do produto
     * @param {number} quantity - Quantidade
     * @returns {Promise}
     */
    async setStock(id, quantity) {
        const product = await this.getById(id);
        
        if (!product) {
            throw new Error('Produto não encontrado');
        }

        if (quantity < 0) {
            throw new Error('Quantidade não pode ser negativa');
        }

        product.quantity = quantity;
        product.updatedAt = new Date().toISOString();

        return await db.update('products', product);
    },

    /**
     * Calcula margem de lucro
     * @param {number} id - ID do produto
     * @returns {number} Margem em percentual
     */
    async getMargin(id) {
        const product = await this.getById(id);
        
        if (!product || product.costPrice === 0) {
            return 0;
        }

        return ((product.sellPrice - product.costPrice) / product.costPrice) * 100;
    },

    /**
     * Obtém valor total em estoque
     * @returns {Promise}
     */
    async getTotalStockValue() {
        const products = await this.getAll();
        return products.reduce((total, p) => total + (p.quantity * p.costPrice), 0);
    },

    /**
     * Obtém estatísticas de produtos
     * @returns {Promise}
     */
    async getStats() {
        const products = await this.getAll();
        const lowStock = await this.getLowStock();
        const outOfStock = await this.getOutOfStock();

        return {
            total: products.length,
            lowStock: lowStock.length,
            outOfStock: outOfStock.length,
            totalValue: await this.getTotalStockValue(),
            averagePrice: products.length > 0 
                ? products.reduce((sum, p) => sum + p.sellPrice, 0) / products.length 
                : 0
        };
    }
};

// Exportar para uso em módulos
if (typeof module !== 'undefined' && module.exports) {
    module.exports = Products;
}
