/**
 * Módulo de Código de Barras
 * Integração com câmera para leitura de códigos de barras
 */

const BarcodeScanner = {
    /**
     * Verifica se o navegador suporta acesso à câmera
     * @returns {boolean}
     */
    isSupported() {
        return !!(
            navigator.mediaDevices &&
            navigator.mediaDevices.getUserMedia &&
            (typeof BarcodeDetector !== 'undefined' || typeof ZXing !== 'undefined')
        );
    },

    /**
     * Abre modal de câmera para leitura de código de barras
     * @returns {Promise}
     */
    async scan() {
        return new Promise((resolve, reject) => {
            // Verifica suporte
            if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
                reject(new Error('Câmera não disponível neste navegador'));
                return;
            }

            // Cria modal
            const modal = document.createElement('div');
            modal.className = 'barcode-modal';
            modal.innerHTML = `
                <div class="barcode-modal-content">
                    <div class="barcode-modal-header">
                        <h3>Ler Código de Barras</h3>
                        <button class="barcode-modal-close" type="button">✕</button>
                    </div>
                    <div class="barcode-modal-body">
                        <video id="barcodeVideo" autoplay playsinline></video>
                        <canvas id="barcodeCanvas" style="display: none;"></canvas>
                        <div class="barcode-hint">Aponte a câmera para o código de barras</div>
                    </div>
                    <div class="barcode-modal-footer">
                        <button class="btn btn-secondary" id="barcodeCancelBtn">Cancelar</button>
                        <button class="btn btn-primary" id="barcodeManualBtn">Digitar Manualmente</button>
                    </div>
                </div>
            `;

            // Adiciona estilos
            const style = document.createElement('style');
            style.textContent = `
                .barcode-modal {
                    position: fixed;
                    top: 0;
                    left: 0;
                    right: 0;
                    bottom: 0;
                    background-color: rgba(0, 0, 0, 0.9);
                    z-index: var(--z-modal);
                    display: flex;
                    align-items: center;
                    justify-content: center;
                }

                .barcode-modal-content {
                    background-color: var(--color-bg-primary);
                    border-radius: var(--radius-xl);
                    width: 90%;
                    max-width: 500px;
                    overflow: hidden;
                    display: flex;
                    flex-direction: column;
                }

                .barcode-modal-header {
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    padding: var(--space-lg);
                    border-bottom: 1px solid var(--color-border);
                }

                .barcode-modal-header h3 {
                    margin: 0;
                }

                .barcode-modal-close {
                    background: none;
                    border: none;
                    font-size: var(--font-size-xl);
                    cursor: pointer;
                    color: var(--color-text-secondary);
                }

                .barcode-modal-body {
                    padding: var(--space-lg);
                    position: relative;
                    background-color: #000;
                    aspect-ratio: 1;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                }

                #barcodeVideo {
                    width: 100%;
                    height: 100%;
                    object-fit: cover;
                }

                .barcode-hint {
                    position: absolute;
                    bottom: var(--space-lg);
                    left: 0;
                    right: 0;
                    text-align: center;
                    color: var(--color-text-inverse);
                    background-color: rgba(0, 0, 0, 0.5);
                    padding: var(--space-md);
                    font-size: var(--font-size-sm);
                }

                .barcode-modal-footer {
                    display: flex;
                    gap: var(--space-md);
                    padding: var(--space-lg);
                    border-top: 1px solid var(--color-border);
                }

                .barcode-modal-footer .btn {
                    flex: 1;
                }
            `;
            document.head.appendChild(style);

            // Adiciona modal ao DOM
            document.body.appendChild(modal);

            const video = modal.querySelector('#barcodeVideo');
            const canvas = modal.querySelector('#barcodeCanvas');
            const closeBtn = modal.querySelector('.barcode-modal-close');
            const cancelBtn = modal.querySelector('#barcodeCancelBtn');
            const manualBtn = modal.querySelector('#barcodeManualBtn');

            let stream = null;
            let scanning = true;

            // Inicia câmera
            navigator.mediaDevices.getUserMedia({
                video: {
                    facingMode: 'environment',
                    width: { ideal: 1280 },
                    height: { ideal: 720 }
                }
            }).then(mediaStream => {
                stream = mediaStream;
                video.srcObject = stream;

                // Inicia detecção de código de barras
                this._detectBarcode(video, canvas, (barcode) => {
                    if (scanning) {
                        scanning = false;
                        cleanup();
                        resolve(barcode);
                    }
                });
            }).catch(error => {
                cleanup();
                reject(new Error(`Erro ao acessar câmera: ${error.message}`));
            });

            // Limpa recursos
            const cleanup = () => {
                scanning = false;
                if (stream) {
                    stream.getTracks().forEach(track => track.stop());
                }
                modal.remove();
                style.remove();
            };

            // Event listeners
            closeBtn.addEventListener('click', () => {
                cleanup();
                reject(new Error('Leitura cancelada'));
            });

            cancelBtn.addEventListener('click', () => {
                cleanup();
                reject(new Error('Leitura cancelada'));
            });

            manualBtn.addEventListener('click', () => {
                cleanup();
                const barcode = prompt('Digite o código de barras:');
                if (barcode) {
                    resolve(barcode.trim());
                } else {
                    reject(new Error('Leitura cancelada'));
                }
            });
        });
    },

    /**
     * Detecta código de barras usando Canvas
     * @private
     */
    _detectBarcode(video, canvas, callback) {
        const ctx = canvas.getContext('2d');
        const detectionInterval = setInterval(() => {
            try {
                canvas.width = video.videoWidth;
                canvas.height = video.videoHeight;
                ctx.drawImage(video, 0, 0);

                // Tenta usar BarcodeDetector se disponível
                if (typeof BarcodeDetector !== 'undefined') {
                    this._useBarcodeDetector(canvas, callback, detectionInterval);
                } else {
                    // Fallback: extrai dados da imagem para processamento
                    // Em produção, usar biblioteca como ZXing.js
                    console.log('BarcodeDetector não disponível. Use ZXing.js para melhor suporte.');
                }
            } catch (error) {
                console.error('Erro na detecção:', error);
            }
        }, 500);

        return detectionInterval;
    },

    /**
     * Usa BarcodeDetector API
     * @private
     */
    async _useBarcodeDetector(canvas, callback, intervalId) {
        try {
            const detector = new BarcodeDetector({
                formats: ['ean_13', 'ean_8', 'code_128', 'code_39', 'upc_a', 'upc_e']
            });

            const barcodes = await detector.detect(canvas);

            if (barcodes.length > 0) {
                clearInterval(intervalId);
                callback(barcodes[0].rawValue);
            }
        } catch (error) {
            console.error('Erro no BarcodeDetector:', error);
        }
    },

    /**
     * Valida código de barras EAN-13
     * @param {string} barcode - Código de barras
     * @returns {boolean}
     */
    validateEAN13(barcode) {
        const cleaned = barcode.replace(/\D/g, '');
        
        if (cleaned.length !== 13) {
            return false;
        }

        let sum = 0;
        for (let i = 0; i < 12; i++) {
            sum += parseInt(cleaned[i]) * (i % 2 === 0 ? 1 : 3);
        }
        const checkDigit = (10 - (sum % 10)) % 10;
        
        return parseInt(cleaned[12]) === checkDigit;
    }
};

// Exportar para uso em módulos
if (typeof module !== 'undefined' && module.exports) {
    module.exports = BarcodeScanner;
}
