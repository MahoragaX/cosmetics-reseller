/**
 * Camada de Dados - IndexedDB
 * Gerencia persistência de dados no navegador
 */

class Database {
    constructor(dbName = 'CosmeticsReseller', version = 1) {
        this.dbName = dbName;
        this.version = version;
        this.db = null;
        this.stores = ['products', 'customers', 'sales', 'payments'];
    }

    /**
     * Inicializa o banco de dados
     * @returns {Promise}
     */
    async init() {
        return new Promise((resolve, reject) => {
            const request = indexedDB.open(this.dbName, this.version);

            request.onerror = () => {
                console.error('Erro ao abrir banco de dados:', request.error);
                reject(request.error);
            };

            request.onsuccess = () => {
                this.db = request.result;
                console.log('Banco de dados inicializado com sucesso');
                resolve(this.db);
            };

            request.onupgradeneeded = (event) => {
                this.db = event.target.result;
                this._createStores();
            };
        });
    }

    /**
     * Cria as object stores
     * @private
     */
    _createStores() {
        // Products Store
        if (!this.db.objectStoreNames.contains('products')) {
            const productsStore = this.db.createObjectStore('products', { keyPath: 'id', autoIncrement: true });
            productsStore.createIndex('barcode', 'barcode', { unique: true });
            productsStore.createIndex('name', 'name', { unique: false });
            productsStore.createIndex('brand', 'brand', { unique: false });
            console.log('Store "products" criada');
        }

        // Customers Store
        if (!this.db.objectStoreNames.contains('customers')) {
            const customersStore = this.db.createObjectStore('customers', { keyPath: 'id', autoIncrement: true });
            customersStore.createIndex('name', 'name', { unique: false });
            customersStore.createIndex('phone', 'phone', { unique: false });
            console.log('Store "customers" criada');
        }

        // Sales Store
        if (!this.db.objectStoreNames.contains('sales')) {
            const salesStore = this.db.createObjectStore('sales', { keyPath: 'id', autoIncrement: true });
            salesStore.createIndex('customerId', 'customerId', { unique: false });
            salesStore.createIndex('status', 'status', { unique: false });
            salesStore.createIndex('saleDate', 'saleDate', { unique: false });
            console.log('Store "sales" criada');
        }

        // Payments Store
        if (!this.db.objectStoreNames.contains('payments')) {
            const paymentsStore = this.db.createObjectStore('payments', { keyPath: 'id', autoIncrement: true });
            paymentsStore.createIndex('saleId', 'saleId', { unique: false });
            paymentsStore.createIndex('paymentDate', 'paymentDate', { unique: false });
            console.log('Store "payments" criada');
        }
    }

    /**
     * Adiciona um registro
     * @param {string} storeName - Nome da store
     * @param {object} data - Dados
     * @returns {Promise}
     */
    async add(storeName, data) {
        return new Promise((resolve, reject) => {
            const transaction = this.db.transaction([storeName], 'readwrite');
            const store = transaction.objectStore(storeName);
            const request = store.add(data);

            request.onerror = () => reject(request.error);
            request.onsuccess = () => resolve(request.result);
        });
    }

    /**
     * Atualiza um registro
     * @param {string} storeName - Nome da store
     * @param {object} data - Dados (deve incluir id)
     * @returns {Promise}
     */
    async update(storeName, data) {
        return new Promise((resolve, reject) => {
            const transaction = this.db.transaction([storeName], 'readwrite');
            const store = transaction.objectStore(storeName);
            const request = store.put(data);

            request.onerror = () => reject(request.error);
            request.onsuccess = () => resolve(request.result);
        });
    }

    /**
     * Deleta um registro
     * @param {string} storeName - Nome da store
     * @param {number} id - ID do registro
     * @returns {Promise}
     */
    async delete(storeName, id) {
        return new Promise((resolve, reject) => {
            const transaction = this.db.transaction([storeName], 'readwrite');
            const store = transaction.objectStore(storeName);
            const request = store.delete(id);

            request.onerror = () => reject(request.error);
            request.onsuccess = () => resolve();
        });
    }

    /**
     * Obtém um registro por ID
     * @param {string} storeName - Nome da store
     * @param {number} id - ID do registro
     * @returns {Promise}
     */
    async get(storeName, id) {
        return new Promise((resolve, reject) => {
            const transaction = this.db.transaction([storeName], 'readonly');
            const store = transaction.objectStore(storeName);
            const request = store.get(id);

            request.onerror = () => reject(request.error);
            request.onsuccess = () => resolve(request.result);
        });
    }

    /**
     * Obtém todos os registros
     * @param {string} storeName - Nome da store
     * @returns {Promise}
     */
    async getAll(storeName) {
        return new Promise((resolve, reject) => {
            const transaction = this.db.transaction([storeName], 'readonly');
            const store = transaction.objectStore(storeName);
            const request = store.getAll();

            request.onerror = () => reject(request.error);
            request.onsuccess = () => resolve(request.result);
        });
    }

    /**
     * Busca por índice
     * @param {string} storeName - Nome da store
     * @param {string} indexName - Nome do índice
     * @param {any} value - Valor a buscar
     * @returns {Promise}
     */
    async getByIndex(storeName, indexName, value) {
        return new Promise((resolve, reject) => {
            const transaction = this.db.transaction([storeName], 'readonly');
            const store = transaction.objectStore(storeName);
            const index = store.index(indexName);
            const request = index.getAll(value);

            request.onerror = () => reject(request.error);
            request.onsuccess = () => resolve(request.result);
        });
    }

    /**
     * Busca um registro por índice (único)
     * @param {string} storeName - Nome da store
     * @param {string} indexName - Nome do índice
     * @param {any} value - Valor a buscar
     * @returns {Promise}
     */
    async getOneByIndex(storeName, indexName, value) {
        return new Promise((resolve, reject) => {
            const transaction = this.db.transaction([storeName], 'readonly');
            const store = transaction.objectStore(storeName);
            const index = store.index(indexName);
            const request = index.get(value);

            request.onerror = () => reject(request.error);
            request.onsuccess = () => resolve(request.result);
        });
    }

    /**
     * Limpa todos os registros de uma store
     * @param {string} storeName - Nome da store
     * @returns {Promise}
     */
    async clear(storeName) {
        return new Promise((resolve, reject) => {
            const transaction = this.db.transaction([storeName], 'readwrite');
            const store = transaction.objectStore(storeName);
            const request = store.clear();

            request.onerror = () => reject(request.error);
            request.onsuccess = () => resolve();
        });
    }

    /**
     * Limpa todas as stores
     * @returns {Promise}
     */
    async clearAll() {
        const promises = this.stores.map(store => this.clear(store));
        return Promise.all(promises);
    }

    /**
     * Conta registros em uma store
     * @param {string} storeName - Nome da store
     * @returns {Promise}
     */
    async count(storeName) {
        return new Promise((resolve, reject) => {
            const transaction = this.db.transaction([storeName], 'readonly');
            const store = transaction.objectStore(storeName);
            const request = store.count();

            request.onerror = () => reject(request.error);
            request.onsuccess = () => resolve(request.result);
        });
    }

    /**
     * Exporta dados para JSON
     * @returns {Promise}
     */
    async exportData() {
        const data = {};
        
        for (const store of this.stores) {
            data[store] = await this.getAll(store);
        }
        
        return data;
    }

    /**
     * Importa dados de JSON
     * @param {object} data - Dados
     * @returns {Promise}
     */
    async importData(data) {
        for (const store in data) {
            if (this.stores.includes(store)) {
                await this.clear(store);
                
                for (const record of data[store]) {
                    // Remove o ID para deixar autoincrement funcionar
                    const { id, ...recordData } = record;
                    await this.add(store, recordData);
                }
            }
        }
    }

    /**
     * Obtém estatísticas do banco
     * @returns {Promise}
     */
    async getStats() {
        const stats = {};
        
        for (const store of this.stores) {
            stats[store] = await this.count(store);
        }
        
        return stats;
    }
}

// Instância global do banco de dados
const db = new Database();

// Exportar para uso em módulos
if (typeof module !== 'undefined' && module.exports) {
    module.exports = Database;
}
