/**
 * Utilitários de Validação
 * Funções para validar dados de entrada
 */

const Validation = {
    /**
     * Valida se é um email válido
     * @param {string} email - Email
     * @returns {boolean}
     */
    isEmail(email) {
        const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return regex.test(email);
    },

    /**
     * Valida se é um telefone válido
     * @param {string} phone - Telefone
     * @returns {boolean}
     */
    isPhone(phone) {
        const cleaned = phone.replace(/\D/g, '');
        return cleaned.length === 10 || cleaned.length === 11;
    },

    /**
     * Valida se é um CPF válido
     * @param {string} cpf - CPF
     * @returns {boolean}
     */
    isCPF(cpf) {
        const cleaned = cpf.replace(/\D/g, '');

        if (cleaned.length !== 11) {
            return false;
        }

        // Verifica se todos os dígitos são iguais
        if (/^(\d)\1{10}$/.test(cleaned)) {
            return false;
        }

        // Calcula primeiro dígito verificador
        let sum = 0;
        for (let i = 0; i < 9; i++) {
            sum += parseInt(cleaned[i]) * (10 - i);
        }
        let remainder = sum % 11;
        let firstDigit = remainder < 2 ? 0 : 11 - remainder;

        if (parseInt(cleaned[9]) !== firstDigit) {
            return false;
        }

        // Calcula segundo dígito verificador
        sum = 0;
        for (let i = 0; i < 10; i++) {
            sum += parseInt(cleaned[i]) * (11 - i);
        }
        remainder = sum % 11;
        let secondDigit = remainder < 2 ? 0 : 11 - remainder;

        return parseInt(cleaned[10]) === secondDigit;
    },

    /**
     * Valida se é um CNPJ válido
     * @param {string} cnpj - CNPJ
     * @returns {boolean}
     */
    isCNPJ(cnpj) {
        const cleaned = cnpj.replace(/\D/g, '');

        if (cleaned.length !== 14) {
            return false;
        }

        // Verifica se todos os dígitos são iguais
        if (/^(\d)\1{13}$/.test(cleaned)) {
            return false;
        }

        // Calcula primeiro dígito verificador
        let sum = 0;
        let multiplier = 5;
        for (let i = 0; i < 12; i++) {
            sum += parseInt(cleaned[i]) * multiplier;
            multiplier = multiplier === 2 ? 9 : multiplier - 1;
        }
        let remainder = sum % 11;
        let firstDigit = remainder < 2 ? 0 : 11 - remainder;

        if (parseInt(cleaned[12]) !== firstDigit) {
            return false;
        }

        // Calcula segundo dígito verificador
        sum = 0;
        multiplier = 6;
        for (let i = 0; i < 13; i++) {
            sum += parseInt(cleaned[i]) * multiplier;
            multiplier = multiplier === 2 ? 9 : multiplier - 1;
        }
        remainder = sum % 11;
        let secondDigit = remainder < 2 ? 0 : 11 - remainder;

        return parseInt(cleaned[13]) === secondDigit;
    },

    /**
     * Valida se é um número válido
     * @param {any} value - Valor
     * @returns {boolean}
     */
    isNumber(value) {
        return !isNaN(value) && isFinite(value);
    },

    /**
     * Valida se é um número positivo
     * @param {any} value - Valor
     * @returns {boolean}
     */
    isPositive(value) {
        return this.isNumber(value) && value > 0;
    },

    /**
     * Valida se é um número não-negativo
     * @param {any} value - Valor
     * @returns {boolean}
     */
    isNonNegative(value) {
        return this.isNumber(value) && value >= 0;
    },

    /**
     * Valida se é uma string vazia
     * @param {string} value - Valor
     * @returns {boolean}
     */
    isEmpty(value) {
        return !value || value.trim().length === 0;
    },

    /**
     * Valida se é uma string não-vazia
     * @param {string} value - Valor
     * @returns {boolean}
     */
    isNotEmpty(value) {
        return !this.isEmpty(value);
    },

    /**
     * Valida comprimento de string
     * @param {string} value - Valor
     * @param {number} minLength - Comprimento mínimo
     * @param {number} maxLength - Comprimento máximo
     * @returns {boolean}
     */
    isLength(value, minLength = 0, maxLength = Infinity) {
        const length = value.length;
        return length >= minLength && length <= maxLength;
    },

    /**
     * Valida se é uma URL válida
     * @param {string} url - URL
     * @returns {boolean}
     */
    isURL(url) {
        try {
            new URL(url);
            return true;
        } catch {
            return false;
        }
    },

    /**
     * Valida se é uma data válida
     * @param {Date|string|number} date - Data
     * @returns {boolean}
     */
    isDate(date) {
        const dateObj = new Date(date);
        return !isNaN(dateObj.getTime());
    },

    /**
     * Valida se a data é anterior a outra
     * @param {Date|string|number} date1 - Primeira data
     * @param {Date|string|number} date2 - Segunda data
     * @returns {boolean}
     */
    isBefore(date1, date2) {
        return new Date(date1) < new Date(date2);
    },

    /**
     * Valida se a data é posterior a outra
     * @param {Date|string|number} date1 - Primeira data
     * @param {Date|string|number} date2 - Segunda data
     * @returns {boolean}
     */
    isAfter(date1, date2) {
        return new Date(date1) > new Date(date2);
    },

    /**
     * Valida se é um código de barras válido (EAN-13)
     * @param {string} barcode - Código de barras
     * @returns {boolean}
     */
    isBarcode(barcode) {
        const cleaned = barcode.replace(/\D/g, '');
        
        if (cleaned.length !== 13) {
            return false;
        }

        // Calcula dígito verificador
        let sum = 0;
        for (let i = 0; i < 12; i++) {
            sum += parseInt(cleaned[i]) * (i % 2 === 0 ? 1 : 3);
        }
        const checkDigit = (10 - (sum % 10)) % 10;
        
        return parseInt(cleaned[12]) === checkDigit;
    },

    /**
     * Valida se é um objeto vazio
     * @param {object} obj - Objeto
     * @returns {boolean}
     */
    isEmptyObject(obj) {
        return Object.keys(obj).length === 0;
    },

    /**
     * Valida se é um array vazio
     * @param {array} arr - Array
     * @returns {boolean}
     */
    isEmptyArray(arr) {
        return Array.isArray(arr) && arr.length === 0;
    },

    /**
     * Valida se é um array
     * @param {any} value - Valor
     * @returns {boolean}
     */
    isArray(value) {
        return Array.isArray(value);
    },

    /**
     * Valida se é um objeto
     * @param {any} value - Valor
     * @returns {boolean}
     */
    isObject(value) {
        return value !== null && typeof value === 'object' && !Array.isArray(value);
    },

    /**
     * Valida se é uma string
     * @param {any} value - Valor
     * @returns {boolean}
     */
    isString(value) {
        return typeof value === 'string';
    },

    /**
     * Valida se é um booleano
     * @param {any} value - Valor
     * @returns {boolean}
     */
    isBoolean(value) {
        return typeof value === 'boolean';
    },

    /**
     * Valida se contém apenas letras
     * @param {string} value - Valor
     * @returns {boolean}
     */
    isAlpha(value) {
        return /^[a-záéíóúâêôãõç\s]+$/i.test(value);
    },

    /**
     * Valida se contém apenas números
     * @param {string} value - Valor
     * @returns {boolean}
     */
    isNumeric(value) {
        return /^\d+$/.test(value);
    },

    /**
     * Valida se contém apenas alfanuméricos
     * @param {string} value - Valor
     * @returns {boolean}
     */
    isAlphanumeric(value) {
        return /^[a-z0-9]+$/i.test(value);
    },

    /**
     * Valida se é uma cor válida (hex)
     * @param {string} color - Cor
     * @returns {boolean}
     */
    isHexColor(color) {
        return /^#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$/.test(color);
    },

    /**
     * Valida se é um JSON válido
     * @param {string} json - JSON
     * @returns {boolean}
     */
    isJSON(json) {
        try {
            JSON.parse(json);
            return true;
        } catch {
            return false;
        }
    },

    /**
     * Valida múltiplas condições
     * @param {object} data - Dados
     * @param {object} rules - Regras de validação
     * @returns {object} Erros encontrados
     */
    validate(data, rules) {
        const errors = {};

        for (const field in rules) {
            const value = data[field];
            const fieldRules = rules[field];

            for (const rule of fieldRules) {
                const [ruleName, ...params] = rule.split(':');

                switch (ruleName) {
                    case 'required':
                        if (this.isEmpty(value)) {
                            errors[field] = `${field} é obrigatório`;
                        }
                        break;

                    case 'email':
                        if (!this.isEmpty(value) && !this.isEmail(value)) {
                            errors[field] = `${field} deve ser um email válido`;
                        }
                        break;

                    case 'phone':
                        if (!this.isEmpty(value) && !this.isPhone(value)) {
                            errors[field] = `${field} deve ser um telefone válido`;
                        }
                        break;

                    case 'number':
                        if (!this.isEmpty(value) && !this.isNumber(value)) {
                            errors[field] = `${field} deve ser um número`;
                        }
                        break;

                    case 'positive':
                        if (!this.isEmpty(value) && !this.isPositive(value)) {
                            errors[field] = `${field} deve ser um número positivo`;
                        }
                        break;

                    case 'min':
                        const minValue = parseFloat(params[0]);
                        if (!this.isEmpty(value) && parseFloat(value) < minValue) {
                            errors[field] = `${field} deve ser no mínimo ${minValue}`;
                        }
                        break;

                    case 'max':
                        const maxValue = parseFloat(params[0]);
                        if (!this.isEmpty(value) && parseFloat(value) > maxValue) {
                            errors[field] = `${field} deve ser no máximo ${maxValue}`;
                        }
                        break;

                    case 'length':
                        const length = parseInt(params[0]);
                        if (!this.isEmpty(value) && value.length !== length) {
                            errors[field] = `${field} deve ter ${length} caracteres`;
                        }
                        break;

                    case 'minLength':
                        const minLen = parseInt(params[0]);
                        if (!this.isEmpty(value) && value.length < minLen) {
                            errors[field] = `${field} deve ter no mínimo ${minLen} caracteres`;
                        }
                        break;

                    case 'maxLength':
                        const maxLen = parseInt(params[0]);
                        if (!this.isEmpty(value) && value.length > maxLen) {
                            errors[field] = `${field} deve ter no máximo ${maxLen} caracteres`;
                        }
                        break;
                }
            }
        }

        return errors;
    }
};

// Exportar para uso em módulos
if (typeof module !== 'undefined' && module.exports) {
    module.exports = Validation;
}
