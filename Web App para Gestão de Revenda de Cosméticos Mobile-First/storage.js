/**
 * Utilitários de Armazenamento
 * Funções auxiliares para persistência de dados
 */

const Storage = {
    /**
     * Salva dados no LocalStorage
     * @param {string} key - Chave
     * @param {any} value - Valor
     */
    set(key, value) {
        try {
            localStorage.setItem(key, JSON.stringify(value));
        } catch (error) {
            console.error(`Erro ao salvar ${key}:`, error);
        }
    },

    /**
     * Obtém dados do LocalStorage
     * @param {string} key - Chave
     * @param {any} defaultValue - Valor padrão
     * @returns {any}
     */
    get(key, defaultValue = null) {
        try {
            const value = localStorage.getItem(key);
            return value ? JSON.parse(value) : defaultValue;
        } catch (error) {
            console.error(`Erro ao obter ${key}:`, error);
            return defaultValue;
        }
    },

    /**
     * Remove dados do LocalStorage
     * @param {string} key - Chave
     */
    remove(key) {
        try {
            localStorage.removeItem(key);
        } catch (error) {
            console.error(`Erro ao remover ${key}:`, error);
        }
    },

    /**
     * Limpa todo o LocalStorage
     */
    clear() {
        try {
            localStorage.clear();
        } catch (error) {
            console.error('Erro ao limpar LocalStorage:', error);
        }
    },

    /**
     * Verifica se LocalStorage está disponível
     * @returns {boolean}
     */
    isAvailable() {
        try {
            const test = '__storage_test__';
            localStorage.setItem(test, test);
            localStorage.removeItem(test);
            return true;
        } catch {
            return false;
        }
    },

    /**
     * Obtém tamanho do LocalStorage
     * @returns {number} Tamanho em bytes
     */
    getSize() {
        let size = 0;
        for (let key in localStorage) {
            if (localStorage.hasOwnProperty(key)) {
                size += localStorage[key].length + key.length;
            }
        }
        return size;
    },

    /**
     * Obtém todas as chaves
     * @returns {array}
     */
    getAllKeys() {
        const keys = [];
        for (let i = 0; i < localStorage.length; i++) {
            keys.push(localStorage.key(i));
        }
        return keys;
    }
};

// Exportar para uso em módulos
if (typeof module !== 'undefined' && module.exports) {
    module.exports = Storage;
}
