/**
 * Módulo para controles de zoom e pan do mapa - Versão Limites Triplicados
 * Zoom ultra fluido com interpolação suave + Pan com limites expandidos (3x)
 */

class ZoomControls {
    constructor() {
        this.mapWrapper = document.getElementById('map-wrapper');
        this.mapImage = document.getElementById('mapa-pernambuco');
        this.municipiosLayer = document.getElementById('municipios-layer');
        
        this.scale = 1;
        this.minScale = 0.3;
        this.maxScale = 5;
        this.scaleStep = 0.15; // Menor para mais fluidez
        
        this.translateX = 0;
        this.translateY = 0;
        
        this.isDragging = false;
        this.lastMouseX = 0;
        this.lastMouseY = 0;
        
        // Otimizações para fluidez
        this.isAnimating = false;
        this.animationFrame = null;
        this.targetScale = 1;
        this.targetTranslateX = 0;
        this.targetTranslateY = 0;
        
        // Throttling para eventos
        this.wheelTimeout = null;
        this.lastWheelTime = 0;
        
        // NOVO: Fator de expansão dos limites (3x mais liberdade)
        this.limitExpansionFactor = 3;
        
        this.init();
    }
    
    init() {
        this.setupEventListeners();
        this.updateTransform();
        this.setupOptimizations();
        
        console.log('🎯 ZoomControls inicializado com limites triplicados!');
        console.log(`📏 Fator de expansão: ${this.limitExpansionFactor}x`);
    }
    
    setupOptimizations() {
        // Otimizar elementos para performance
        if (this.mapImage) {
            this.mapImage.style.willChange = 'transform';
            this.mapImage.style.backfaceVisibility = 'hidden';
            this.mapImage.style.perspective = '1000px';
        }
        
        if (this.municipiosLayer) {
            this.municipiosLayer.style.willChange = 'transform';
            this.municipiosLayer.style.backfaceVisibility = 'hidden';
        }
        
        if (this.mapWrapper) {
            this.mapWrapper.style.transformStyle = 'preserve-3d';
        }
    }
    
    setupEventListeners() {
        // Botões de zoom
        const zoomInBtn = document.getElementById('zoom-in');
        const zoomOutBtn = document.getElementById('zoom-out');
        const resetZoomBtn = document.getElementById('reset-zoom');
        
        if (zoomInBtn) zoomInBtn.addEventListener('click', () => this.zoomInSmooth());
        if (zoomOutBtn) zoomOutBtn.addEventListener('click', () => this.zoomOutSmooth());
        if (resetZoomBtn) resetZoomBtn.addEventListener('click', () => this.resetZoomSmooth());
        
        // Zoom com scroll do mouse - otimizado
        if (this.mapWrapper) {
            this.mapWrapper.addEventListener('wheel', (e) => this.handleWheelOptimized(e), { passive: false });
            
            // Pan com mouse - otimizado
            this.mapWrapper.addEventListener('mousedown', (e) => this.handleMouseDown(e));
            document.addEventListener('mousemove', (e) => this.handleMouseMoveOptimized(e));
            document.addEventListener('mouseup', () => this.handleMouseUp());
            
            // Touch events otimizados
            this.mapWrapper.addEventListener('touchstart', (e) => this.handleTouchStart(e), { passive: false });
            this.mapWrapper.addEventListener('touchmove', (e) => this.handleTouchMoveOptimized(e), { passive: false });
            this.mapWrapper.addEventListener('touchend', () => this.handleTouchEnd());
            
            // Prevenir seleção
            this.mapWrapper.addEventListener('selectstart', (e) => e.preventDefault());
            this.mapWrapper.addEventListener('dragstart', (e) => e.preventDefault());
        }
    }
    
    // Zoom suave com interpolação
    zoomInSmooth() {
        this.animateToScale(this.scale + this.scaleStep);
    }
    
    zoomOutSmooth() {
        this.animateToScale(this.scale - this.scaleStep);
    }
    
    resetZoomSmooth() {
        this.animateToTransform(1, 0, 0);
    }
    
    animateToScale(newScale) {
        const clampedScale = Math.max(this.minScale, Math.min(this.maxScale, newScale));
        
        if (clampedScale === this.scale) return;
        
        const rect = this.mapWrapper.getBoundingClientRect();
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        
        // Calcular nova posição para manter o centro
        const scaleFactor = clampedScale / this.scale;
        const newTranslateX = centerX - (centerX - this.translateX) * scaleFactor;
        const newTranslateY = centerY - (centerY - this.translateY) * scaleFactor;
        
        this.animateToTransform(clampedScale, newTranslateX, newTranslateY);
    }
    
    animateToTransform(targetScale, targetX, targetY) {
        this.targetScale = targetScale;
        this.targetTranslateX = targetX;
        this.targetTranslateY = targetY;
        
        if (!this.isAnimating) {
            this.startAnimation();
        }
    }
    
    startAnimation() {
        this.isAnimating = true;
        
        const animate = () => {
            const speed = 0.15; // Velocidade da interpolação (0.1 = mais suave, 0.3 = mais rápido)
            
            // Interpolação suave
            const scaleDistance = this.targetScale - this.scale;
            const xDistance = this.targetTranslateX - this.translateX;
            const yDistance = this.targetTranslateY - this.translateY;
            
            // Aplicar interpolação
            this.scale += scaleDistance * speed;
            this.translateX += xDistance * speed;
            this.translateY += yDistance * speed;
            
            // Verificar se chegou próximo o suficiente
            const threshold = 0.001;
            if (Math.abs(scaleDistance) < threshold && 
                Math.abs(xDistance) < threshold && 
                Math.abs(yDistance) < threshold) {
                
                // Finalizar animação
                this.scale = this.targetScale;
                this.translateX = this.targetTranslateX;
                this.translateY = this.targetTranslateY;
                this.isAnimating = false;
            }
            
            // APLICAR LIMITES TRIPLICADOS
            this.constrainTranslationExpanded();
            this.updateTransformOptimized();
            
            if (this.isAnimating) {
                this.animationFrame = requestAnimationFrame(animate);
            }
        };
        
        animate();
    }
    
    handleWheelOptimized(e) {
        e.preventDefault();
        
        const now = Date.now();
        if (now - this.lastWheelTime < 16) return; // Throttle para 60fps
        this.lastWheelTime = now;
        
        const rect = this.mapWrapper.getBoundingClientRect();
        const mouseX = e.clientX - rect.left;
        const mouseY = e.clientY - rect.top;
        
        // Zoom mais suave com menor incremento
        const zoomDelta = e.deltaY > 0 ? -this.scaleStep * 0.5 : this.scaleStep * 0.5;
        const newScale = Math.max(this.minScale, Math.min(this.maxScale, this.scale + zoomDelta));
        
        if (newScale !== this.scale) {
            // Zoom direcionado ao cursor com interpolação
            const scaleFactor = newScale / this.scale;
            const newTranslateX = mouseX - (mouseX - this.translateX) * scaleFactor;
            const newTranslateY = mouseY - (mouseY - this.translateY) * scaleFactor;
            
            // Usar animação suave em vez de mudança instantânea
            this.animateToTransform(newScale, newTranslateX, newTranslateY);
        }
    }
    
    handleMouseDown(e) {
        if (e.button === 0) { // Botão esquerdo
            this.isDragging = true;
            this.lastMouseX = e.clientX;
            this.lastMouseY = e.clientY;
            this.mapWrapper.style.cursor = 'grabbing';
            
            // Parar animação durante drag
            if (this.isAnimating) {
                this.isAnimating = false;
                if (this.animationFrame) {
                    cancelAnimationFrame(this.animationFrame);
                }
            }
        }
    }
    
    handleMouseMoveOptimized(e) {
        if (!this.isDragging) return;
        
        const deltaX = e.clientX - this.lastMouseX;
        const deltaY = e.clientY - this.lastMouseY;
        
        this.translateX += deltaX;
        this.translateY += deltaY;
        
        this.lastMouseX = e.clientX;
        this.lastMouseY = e.clientY;
        
        // APLICAR LIMITES TRIPLICADOS
        this.constrainTranslationExpanded();
        this.updateTransformOptimized();
    }
    
    handleMouseUp() {
        this.isDragging = false;
        this.mapWrapper.style.cursor = 'grab';
    }
    
    handleTouchStart(e) {
        if (e.touches.length === 1) {
            const touch = e.touches[0];
            this.isDragging = true;
            this.lastMouseX = touch.clientX;
            this.lastMouseY = touch.clientY;
            
            // Parar animação durante touch
            if (this.isAnimating) {
                this.isAnimating = false;
                if (this.animationFrame) {
                    cancelAnimationFrame(this.animationFrame);
                }
            }
        }
    }
    
    handleTouchMoveOptimized(e) {
        e.preventDefault();
        
        if (this.isDragging && e.touches.length === 1) {
            const touch = e.touches[0];
            const deltaX = touch.clientX - this.lastMouseX;
            const deltaY = touch.clientY - this.lastMouseY;
            
            this.translateX += deltaX;
            this.translateY += deltaY;
            
            this.lastMouseX = touch.clientX;
            this.lastMouseY = touch.clientY;
            
            // APLICAR LIMITES TRIPLICADOS
            this.constrainTranslationExpanded();
            this.updateTransformOptimized();
        }
    }
    
    handleTouchEnd() {
        this.isDragging = false;
    }
    
    // MÉTODO PRINCIPAL: Limites triplicados (conservador mas mais livre)
    constrainTranslationExpanded() {
        const rect = this.mapWrapper.getBoundingClientRect();
        const imageWidth = rect.width * this.scale;
        const imageHeight = rect.height * this.scale;
        
        // CALCULAR LIMITES ORIGINAIS
        const originalMaxTranslateX = Math.max(0, (imageWidth - rect.width) / 2);
        const originalMaxTranslateY = Math.max(0, (imageHeight - rect.height) / 2);
        
        // TRIPLICAR OS LIMITES (3x mais liberdade)
        const expandedMaxTranslateX = originalMaxTranslateX * this.limitExpansionFactor;
        const expandedMaxTranslateY = originalMaxTranslateY * this.limitExpansionFactor;
        
        // Aplicar limites expandidos
        const minTranslateX = -expandedMaxTranslateX;
        const maxTranslateX = expandedMaxTranslateX;
        this.translateX = Math.max(minTranslateX, Math.min(maxTranslateX, this.translateX));
        
        const minTranslateY = -expandedMaxTranslateY;
        const maxTranslateY = expandedMaxTranslateY;
        this.translateY = Math.max(minTranslateY, Math.min(maxTranslateY, this.translateY));
        
        // Log para debug (opcional - remover em produção)
        // console.log(`📏 Limites: X(${minTranslateX.toFixed(0)} a ${maxTranslateX.toFixed(0)}) Y(${minTranslateY.toFixed(0)} a ${maxTranslateY.toFixed(0)})`);
    }
    
    // Manter método original para compatibilidade (não usado)
    constrainTranslation() {
        // Este método não é mais usado, mas mantido para compatibilidade
        this.constrainTranslationExpanded();
    }
    
    updateTransformOptimized() {
        // Usar transform3d para aceleração GPU
        const transform = `translate3d(${this.translateX}px, ${this.translateY}px, 0) scale(${this.scale})`;
        
        if (this.mapImage) {
            this.mapImage.style.transform = transform;
        }
        
        if (this.municipiosLayer) {
            this.municipiosLayer.style.transform = transform;
        }
        
        // Atualizar estado dos botões
        this.updateButtonStates();
    }
    
    updateTransform() {
        this.updateTransformOptimized();
    }
    
    updateButtonStates() {
        const zoomInBtn = document.getElementById('zoom-in');
        const zoomOutBtn = document.getElementById('zoom-out');
        
        if (zoomInBtn) {
            zoomInBtn.disabled = this.scale >= this.maxScale;
            zoomInBtn.style.opacity = zoomInBtn.disabled ? '0.5' : '1';
            zoomInBtn.style.cursor = zoomInBtn.disabled ? 'not-allowed' : 'pointer';
        }
        
        if (zoomOutBtn) {
            zoomOutBtn.disabled = this.scale <= this.minScale;
            zoomOutBtn.style.opacity = zoomOutBtn.disabled ? '0.5' : '1';
            zoomOutBtn.style.cursor = zoomOutBtn.disabled ? 'not-allowed' : 'pointer';
        }
    }
    
    // Método público para zoom em um ponto específico com animação
    zoomToPoint(x, y, targetScale = 2) {
        const rect = this.mapWrapper.getBoundingClientRect();
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        
        const clampedScale = Math.max(this.minScale, Math.min(this.maxScale, targetScale));
        const newTranslateX = centerX - x * clampedScale;
        const newTranslateY = centerY - y * clampedScale;
        
        this.animateToTransform(clampedScale, newTranslateX, newTranslateY);
    }
    
    // Métodos públicos para compatibilidade
    zoomIn() {
        this.zoomInSmooth();
    }
    
    zoomOut() {
        this.zoomOutSmooth();
    }
    
    resetZoom() {
        this.resetZoomSmooth();
    }
    
    // Método para obter coordenadas transformadas
    getTransformedCoordinates(x, y) {
        return {
            x: x * this.scale + this.translateX,
            y: y * this.scale + this.translateY
        };
    }
    
    // Método para obter coordenadas originais
    getOriginalCoordinates(transformedX, transformedY) {
        return {
            x: (transformedX - this.translateX) / this.scale,
            y: (transformedY - this.translateY) / this.scale
        };
    }
    
    // NOVO: Método para ajustar fator de expansão dinamicamente
    setLimitExpansionFactor(factor) {
        this.limitExpansionFactor = Math.max(1, factor); // Mínimo 1x (original)
        console.log(`📏 Fator de expansão alterado para: ${this.limitExpansionFactor}x`);
        
        // Reaplicar limites com novo fator
        this.constrainTranslationExpanded();
        this.updateTransformOptimized();
    }
    
    // NOVO: Método para obter informações dos limites atuais
    getLimitsInfo() {
        const rect = this.mapWrapper.getBoundingClientRect();
        const imageWidth = rect.width * this.scale;
        const imageHeight = rect.height * this.scale;
        
        const originalMaxX = Math.max(0, (imageWidth - rect.width) / 2);
        const originalMaxY = Math.max(0, (imageHeight - rect.height) / 2);
        
        const expandedMaxX = originalMaxX * this.limitExpansionFactor;
        const expandedMaxY = originalMaxY * this.limitExpansionFactor;
        
        return {
            expansionFactor: this.limitExpansionFactor,
            original: {
                maxX: originalMaxX,
                maxY: originalMaxY,
                rangeX: originalMaxX * 2,
                rangeY: originalMaxY * 2
            },
            expanded: {
                maxX: expandedMaxX,
                maxY: expandedMaxY,
                rangeX: expandedMaxX * 2,
                rangeY: expandedMaxY * 2
            },
            current: {
                translateX: this.translateX,
                translateY: this.translateY,
                scale: this.scale
            }
        };
    }
    
    // Cleanup
    destroy() {
        if (this.animationFrame) {
            cancelAnimationFrame(this.animationFrame);
        }
        
        if (this.wheelTimeout) {
            clearTimeout(this.wheelTimeout);
        }
    }
}

// Exportar para uso global
window.ZoomControls = ZoomControls;

// Comandos de debug para console
window.debugLimitesTriplicados = {
    info: () => {
        if (window.zoomControls) {
            return window.zoomControls.getLimitsInfo();
        }
        return 'ZoomControls não inicializado';
    },
    
    setFactor: (factor) => {
        if (window.zoomControls) {
            window.zoomControls.setLimitExpansionFactor(factor);
            return `Fator alterado para ${factor}x`;
        }
        return 'ZoomControls não inicializado';
    },
    
    test2x: () => window.debugLimitesTriplicados.setFactor(2),
    test3x: () => window.debugLimitesTriplicados.setFactor(3),
    test5x: () => window.debugLimitesTriplicados.setFactor(5),
    test10x: () => window.debugLimitesTriplicados.setFactor(10)
};

console.log('🎯 ZoomControls com limites triplicados carregado!');
console.log('📏 Comandos disponíveis:');
console.log('- debugLimitesTriplicados.info() - Ver informações dos limites');
console.log('- debugLimitesTriplicados.setFactor(n) - Alterar fator de expansão');
console.log('- debugLimitesTriplicados.test3x() - Testar 3x');
console.log('- debugLimitesTriplicados.test5x() - Testar 5x');
