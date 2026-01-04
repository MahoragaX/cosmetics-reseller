/**
 * Módulo de Roteamento
 * Gerencia navegação entre telas
 */

const Router = {
    currentScreen: 'home',
    history: [],

    /**
     * Inicializa o roteador
     */
    init() {
        // Event listeners para navegação
        document.addEventListener('click', (e) => {
            const screenBtn = e.target.closest('[data-screen]');
            if (screenBtn) {
                const screen = screenBtn.dataset.screen;
                this.navigate(screen);
            }
        });

        // Navegação por botão de voltar
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && this.currentScreen !== 'home') {
                this.back();
            }
        });

        console.log('Router inicializado');
    },

    /**
     * Navega para uma tela
     * @param {string} screen - Nome da tela
     */
    navigate(screen) {
        if (screen === this.currentScreen) {
            return;
        }

        // Adiciona ao histórico
        if (this.currentScreen !== 'home') {
            this.history.push(this.currentScreen);
        }

        // Oculta tela atual
        const currentElement = document.getElementById(`screen-${this.currentScreen}`);
        if (currentElement) {
            currentElement.classList.remove('active');
        }

        // Atualiza nav ativa
        document.querySelectorAll('.nav-item').forEach(item => {
            item.classList.remove('active');
            if (item.dataset.screen === screen) {
                item.classList.add('active');
            }
        });

        // Mostra nova tela
        const newElement = document.getElementById(`screen-${screen}`);
        if (newElement) {
            newElement.classList.add('active');
            this.currentScreen = screen;

            // Callback de tela (se existir)
            const screenName = screen.charAt(0).toUpperCase() + screen.slice(1);
            if (typeof window[`on${screenName}Enter`] === 'function') {
                window[`on${screenName}Enter`]();
            }

            console.log(`Navegado para: ${screen}`);
        }
    },

    /**
     * Volta para tela anterior
     */
    back() {
        if (this.history.length > 0) {
            const previousScreen = this.history.pop();
            this.navigate(previousScreen);
        } else {
            this.navigate('home');
        }
    },

    /**
     * Obtém tela atual
     * @returns {string}
     */
    getCurrent() {
        return this.currentScreen;
    }
};

// Exportar para uso em módulos
if (typeof module !== 'undefined' && module.exports) {
    module.exports = Router;
}
