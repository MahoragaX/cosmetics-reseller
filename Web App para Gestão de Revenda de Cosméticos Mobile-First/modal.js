/**
 * Módulo de Modal
 * Gerencia modais e diálogos da aplicação
 */

const Modal = {
    /**
     * Cria e exibe um modal
     * @param {object} options - Opções do modal
     * @returns {Promise}
     */
    create(options = {}) {
        return new Promise((resolve, reject) => {
            const {
                title = 'Diálogo',
                content = '',
                buttons = [{ text: 'OK', type: 'primary' }],
                onClose = null,
                size = 'md'
            } = options;

            // Cria estrutura do modal
            const modal = document.createElement('div');
            modal.className = `modal modal-${size}`;
            modal.innerHTML = `
                <div class="modal-overlay"></div>
                <div class="modal-content">
                    <div class="modal-header">
                        <h2 class="modal-title">${title}</h2>
                        <button class="modal-close" type="button" aria-label="Fechar">
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                <line x1="18" y1="6" x2="6" y2="18"></line>
                                <line x1="6" y1="6" x2="18" y2="18"></line>
                            </svg>
                        </button>
                    </div>
                    <div class="modal-body">
                        ${content}
                    </div>
                    <div class="modal-footer">
                        ${buttons.map((btn, idx) => `
                            <button class="btn btn-${btn.type || 'secondary'} btn-modal" data-index="${idx}">
                                ${btn.text}
                            </button>
                        `).join('')}
                    </div>
                </div>
            `;

            // Adiciona estilos se não existirem
            if (!document.querySelector('style[data-modal-styles]')) {
                const style = document.createElement('style');
                style.setAttribute('data-modal-styles', '');
                style.textContent = `
                    .modal {
                        position: fixed;
                        top: 0;
                        left: 0;
                        right: 0;
                        bottom: 0;
                        z-index: var(--z-modal);
                        display: flex;
                        align-items: center;
                        justify-content: center;
                        animation: fadeIn var(--transition-base);
                    }

                    .modal-overlay {
                        position: absolute;
                        top: 0;
                        left: 0;
                        right: 0;
                        bottom: 0;
                        background-color: rgba(0, 0, 0, 0.5);
                        cursor: pointer;
                    }

                    .modal-content {
                        position: relative;
                        background-color: var(--color-bg-primary);
                        border-radius: var(--radius-xl);
                        box-shadow: var(--shadow-xl);
                        display: flex;
                        flex-direction: column;
                        max-height: 90vh;
                        overflow: hidden;
                        animation: slideUp var(--transition-base);
                    }

                    .modal-sm .modal-content {
                        width: 90%;
                        max-width: 400px;
                    }

                    .modal-md .modal-content {
                        width: 90%;
                        max-width: 600px;
                    }

                    .modal-lg .modal-content {
                        width: 90%;
                        max-width: 800px;
                    }

                    .modal-header {
                        display: flex;
                        justify-content: space-between;
                        align-items: center;
                        padding: var(--space-lg);
                        border-bottom: 1px solid var(--color-border);
                        flex-shrink: 0;
                    }

                    .modal-title {
                        margin: 0;
                        font-size: var(--font-size-xl);
                    }

                    .modal-close {
                        background: none;
                        border: none;
                        cursor: pointer;
                        color: var(--color-text-secondary);
                        display: flex;
                        align-items: center;
                        justify-content: center;
                        width: 40px;
                        height: 40px;
                        border-radius: var(--radius-md);
                        transition: background-color var(--transition-base);
                    }

                    .modal-close:hover {
                        background-color: var(--color-bg-secondary);
                    }

                    .modal-body {
                        padding: var(--space-lg);
                        overflow-y: auto;
                        flex: 1;
                    }

                    .modal-footer {
                        display: flex;
                        gap: var(--space-md);
                        padding: var(--space-lg);
                        border-top: 1px solid var(--color-border);
                        flex-shrink: 0;
                    }

                    .btn-modal {
                        flex: 1;
                    }

                    @keyframes slideUp {
                        from {
                            opacity: 0;
                            transform: translateY(20px);
                        }
                        to {
                            opacity: 1;
                            transform: translateY(0);
                        }
                    }

                    @keyframes fadeIn {
                        from {
                            opacity: 0;
                        }
                        to {
                            opacity: 1;
                        }
                    }
                `;
                document.head.appendChild(style);
            }

            // Adiciona ao DOM
            const container = document.getElementById('modalContainer') || document.body;
            container.appendChild(modal);

            // Event listeners
            const closeBtn = modal.querySelector('.modal-close');
            const overlay = modal.querySelector('.modal-overlay');
            const buttonElements = modal.querySelectorAll('.btn-modal');

            const cleanup = () => {
                modal.remove();
                if (onClose) onClose();
            };

            closeBtn.addEventListener('click', () => {
                cleanup();
                reject(new Error('Modal fechado'));
            });

            overlay.addEventListener('click', () => {
                cleanup();
                reject(new Error('Modal fechado'));
            });

            buttonElements.forEach((btn, idx) => {
                btn.addEventListener('click', () => {
                    cleanup();
                    resolve(idx);
                });
            });

            // Fecha com ESC
            const handleEscape = (e) => {
                if (e.key === 'Escape') {
                    document.removeEventListener('keydown', handleEscape);
                    cleanup();
                    reject(new Error('Modal fechado'));
                }
            };
            document.addEventListener('keydown', handleEscape);
        });
    },

    /**
     * Exibe um alerta
     * @param {string} message - Mensagem
     * @param {string} type - Tipo (info, success, warning, error)
     * @returns {Promise}
     */
    alert(message, type = 'info') {
        const icons = {
            info: 'ℹ️',
            success: '✓',
            warning: '⚠️',
            error: '✕'
        };

        return this.create({
            title: type.charAt(0).toUpperCase() + type.slice(1),
            content: `<p style="margin: 0; color: var(--color-text-secondary);">${icons[type]} ${message}</p>`,
            buttons: [{ text: 'OK', type: 'primary' }],
            size: 'sm'
        });
    },

    /**
     * Exibe uma confirmação
     * @param {string} message - Mensagem
     * @returns {Promise}
     */
    confirm(message) {
        return this.create({
            title: 'Confirmação',
            content: `<p style="margin: 0; color: var(--color-text-secondary);">${message}</p>`,
            buttons: [
                { text: 'Cancelar', type: 'secondary' },
                { text: 'Confirmar', type: 'primary' }
            ],
            size: 'sm'
        }).then(result => result === 1);
    },

    /**
     * Exibe um prompt
     * @param {string} message - Mensagem
     * @param {string} defaultValue - Valor padrão
     * @returns {Promise}
     */
    prompt(message, defaultValue = '') {
        const inputId = `prompt-input-${Date.now()}`;
        
        return this.create({
            title: 'Entrada',
            content: `
                <label for="${inputId}" style="display: block; margin-bottom: var(--space-md); color: var(--color-text-secondary);">
                    ${message}
                </label>
                <input type="text" id="${inputId}" class="input-text" value="${defaultValue}" style="width: 100%;">
            `,
            buttons: [
                { text: 'Cancelar', type: 'secondary' },
                { text: 'OK', type: 'primary' }
            ],
            size: 'sm'
        }).then(result => {
            if (result === 1) {
                return document.getElementById(inputId).value;
            }
            throw new Error('Cancelado');
        });
    },

    /**
     * Exibe um formulário
     * @param {string} title - Título
     * @param {array} fields - Campos do formulário
     * @returns {Promise}
     */
    form(title, fields) {
        const formId = `form-${Date.now()}`;
        let formHTML = `<form id="${formId}" style="display: flex; flex-direction: column; gap: var(--space-md);">`;

        fields.forEach((field, idx) => {
            const fieldId = `field-${idx}`;
            formHTML += `
                <div class="form-group">
                    <label for="${fieldId}">${field.label}</label>
                    ${this._renderFormField(fieldId, field)}
                </div>
            `;
        });

        formHTML += '</form>';

        return this.create({
            title: title,
            content: formHTML,
            buttons: [
                { text: 'Cancelar', type: 'secondary' },
                { text: 'Salvar', type: 'primary' }
            ],
            size: 'md'
        }).then(result => {
            if (result === 1) {
                const form = document.getElementById(formId);
                const formData = new FormData(form);
                const data = {};
                formData.forEach((value, key) => {
                    data[key] = value;
                });
                return data;
            }
            throw new Error('Cancelado');
        });
    },

    /**
     * Renderiza campo de formulário
     * @private
     */
    _renderFormField(id, field) {
        const { type = 'text', value = '', options = [] } = field;

        switch (type) {
            case 'select':
                return `
                    <select id="${id}" name="${id}" class="input-select">
                        <option value="">Selecione...</option>
                        ${options.map(opt => `
                            <option value="${opt.value}" ${opt.value === value ? 'selected' : ''}>
                                ${opt.label}
                            </option>
                        `).join('')}
                    </select>
                `;

            case 'textarea':
                return `<textarea id="${id}" name="${id}" class="input-text" style="min-height: 100px;">${value}</textarea>`;

            case 'number':
                return `<input type="number" id="${id}" name="${id}" class="input-text" value="${value}" step="0.01">`;

            default:
                return `<input type="${type}" id="${id}" name="${id}" class="input-text" value="${value}">`;
        }
    }
};

// Exportar para uso em módulos
if (typeof module !== 'undefined' && module.exports) {
    module.exports = Modal;
}
