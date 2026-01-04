/**
 * Utilitários de Formatação
 * Funções para formatar moeda, data, hora e outros dados
 */

const Format = {
    /**
     * Formata valor em moeda brasileira (R$)
     * @param {number} value - Valor a formatar
     * @returns {string} Valor formatado
     */
    currency(value) {
        return new Intl.NumberFormat('pt-BR', {
            style: 'currency',
            currency: 'BRL',
        }).format(value);
    },

    /**
     * Formata número com separadores
     * @param {number} value - Valor a formatar
     * @param {number} decimals - Casas decimais
     * @returns {string} Número formatado
     */
    number(value, decimals = 2) {
        return new Intl.NumberFormat('pt-BR', {
            minimumFractionDigits: decimals,
            maximumFractionDigits: decimals,
        }).format(value);
    },

    /**
     * Formata data para formato brasileiro
     * @param {Date|string|number} date - Data a formatar
     * @param {string} format - Formato: 'short', 'long', 'time'
     * @returns {string} Data formatada
     */
    date(date, format = 'short') {
        const dateObj = new Date(date);
        
        if (isNaN(dateObj.getTime())) {
            return 'Data inválida';
        }

        const options = {
            short: { year: 'numeric', month: '2-digit', day: '2-digit' },
            long: { year: 'numeric', month: 'long', day: 'numeric' },
            time: { hour: '2-digit', minute: '2-digit' },
            datetime: { year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit' }
        };

        return new Intl.DateTimeFormat('pt-BR', options[format] || options.short).format(dateObj);
    },

    /**
     * Formata hora
     * @param {Date|string|number} date - Data/hora a formatar
     * @returns {string} Hora formatada (HH:mm)
     */
    time(date) {
        return this.date(date, 'time');
    },

    /**
     * Formata data e hora
     * @param {Date|string|number} date - Data/hora a formatar
     * @returns {string} Data e hora formatadas
     */
    datetime(date) {
        return this.date(date, 'datetime');
    },

    /**
     * Formata percentual
     * @param {number} value - Valor (0-100)
     * @param {number} decimals - Casas decimais
     * @returns {string} Percentual formatado
     */
    percent(value, decimals = 0) {
        return `${this.number(value, decimals)}%`;
    },

    /**
     * Formata telefone brasileiro
     * @param {string} phone - Telefone
     * @returns {string} Telefone formatado
     */
    phone(phone) {
        const cleaned = phone.replace(/\D/g, '');
        
        if (cleaned.length === 11) {
            return `(${cleaned.slice(0, 2)}) ${cleaned.slice(2, 7)}-${cleaned.slice(7)}`;
        } else if (cleaned.length === 10) {
            return `(${cleaned.slice(0, 2)}) ${cleaned.slice(2, 6)}-${cleaned.slice(6)}`;
        }
        
        return phone;
    },

    /**
     * Formata CPF
     * @param {string} cpf - CPF
     * @returns {string} CPF formatado
     */
    cpf(cpf) {
        const cleaned = cpf.replace(/\D/g, '');
        
        if (cleaned.length === 11) {
            return `${cleaned.slice(0, 3)}.${cleaned.slice(3, 6)}.${cleaned.slice(6, 9)}-${cleaned.slice(9)}`;
        }
        
        return cpf;
    },

    /**
     * Formata CNPJ
     * @param {string} cnpj - CNPJ
     * @returns {string} CNPJ formatado
     */
    cnpj(cnpj) {
        const cleaned = cnpj.replace(/\D/g, '');
        
        if (cleaned.length === 14) {
            return `${cleaned.slice(0, 2)}.${cleaned.slice(2, 5)}.${cleaned.slice(5, 8)}/${cleaned.slice(8, 12)}-${cleaned.slice(12)}`;
        }
        
        return cnpj;
    },

    /**
     * Trunca texto
     * @param {string} text - Texto
     * @param {number} length - Comprimento máximo
     * @param {string} suffix - Sufixo (padrão: '...')
     * @returns {string} Texto truncado
     */
    truncate(text, length = 50, suffix = '...') {
        if (text.length <= length) {
            return text;
        }
        return text.slice(0, length) + suffix;
    },

    /**
     * Capitaliza primeira letra
     * @param {string} text - Texto
     * @returns {string} Texto capitalizado
     */
    capitalize(text) {
        return text.charAt(0).toUpperCase() + text.slice(1).toLowerCase();
    },

    /**
     * Converte para título (cada palavra capitalizada)
     * @param {string} text - Texto
     * @returns {string} Texto em título
     */
    toTitle(text) {
        return text
            .split(' ')
            .map(word => this.capitalize(word))
            .join(' ');
    },

    /**
     * Formata tamanho de arquivo
     * @param {number} bytes - Tamanho em bytes
     * @returns {string} Tamanho formatado
     */
    fileSize(bytes) {
        const units = ['B', 'KB', 'MB', 'GB'];
        let size = bytes;
        let unitIndex = 0;

        while (size >= 1024 && unitIndex < units.length - 1) {
            size /= 1024;
            unitIndex++;
        }

        return `${this.number(size, 2)} ${units[unitIndex]}`;
    },

    /**
     * Formata duração em milissegundos
     * @param {number} ms - Duração em milissegundos
     * @returns {string} Duração formatada
     */
    duration(ms) {
        const seconds = Math.floor(ms / 1000);
        const minutes = Math.floor(seconds / 60);
        const hours = Math.floor(minutes / 60);

        if (hours > 0) {
            return `${hours}h ${minutes % 60}m`;
        } else if (minutes > 0) {
            return `${minutes}m ${seconds % 60}s`;
        } else {
            return `${seconds}s`;
        }
    },

    /**
     * Formata quantidade com unidade
     * @param {number} quantity - Quantidade
     * @param {string} unit - Unidade (ex: 'un', 'ml', 'g')
     * @returns {string} Quantidade formatada
     */
    quantity(quantity, unit = 'un') {
        return `${this.number(quantity, 0)} ${unit}`;
    },

    /**
     * Formata status com emoji
     * @param {string} status - Status
     * @returns {string} Status formatado
     */
    status(status) {
        const statusMap = {
            'paid': '✓ Pago',
            'pending': '⏳ Pendente',
            'cancelled': '✗ Cancelado',
            'active': '● Ativo',
            'inactive': '○ Inativo',
            'low_stock': '⚠️ Estoque Baixo',
            'out_of_stock': '✗ Sem Estoque'
        };

        return statusMap[status] || status;
    }
};

// Exportar para uso em módulos
if (typeof module !== 'undefined' && module.exports) {
    module.exports = Format;
}
