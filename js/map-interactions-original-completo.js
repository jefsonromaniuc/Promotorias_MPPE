/**
 * Map Interactions - Versão Original Completa
 * Integração correta com zoom-controls.js para funcionalidades completas
 */

class MapInteractionsOriginalCompleto {
    constructor() {
        this.municipiosData = null;
        this.municipiosPoints = new Map();
        this.selectedMunicipio = null;
        this.tooltip = null;
        this.zoomControls = null;
        this.isInitialized = false;
    }

    async init() {
        console.log('🗺️ Inicializando Map Interactions Original Completo...');
        
        try {
            // Aguardar carregamento dos dados
            await window.dataLoader.loadData();
            this.municipiosData = window.dataLoader.municipiosData;
            
            // Inicializar zoom controls PRIMEIRO
            this.initZoomControls();
            
            // Configurar elementos
            this.setupElements();
            
            // Criar pontos dos municípios
            this.createMunicipiosPoints();
            
            // Configurar eventos
            this.setupEventListeners();
            
            // Ocultar loading
            this.hideLoading();
            
            this.isInitialized = true;
            console.log('✅ Map Interactions inicializado com sucesso!');
            console.log(`📊 ${Object.keys(this.municipiosData).length} municípios carregados`);
            
        } catch (error) {
            console.error('❌ Erro na inicialização:', error);
            this.showError('Erro ao inicializar o mapa interativo');
        }
    }
    
    initZoomControls() {
        // Inicializar controles de zoom
        this.zoomControls = new ZoomControls();
        console.log('🔍 Zoom controls inicializados');
        
        // Configurar cursor do mapa
        const mapWrapper = document.getElementById('map-wrapper');
        if (mapWrapper) {
            mapWrapper.style.cursor = 'grab';
        }
    }
    
    setupElements() {
        // Configurar tooltip
        this.tooltip = document.getElementById('tooltip');
        if (!this.tooltip) {
            this.tooltip = document.createElement('div');
            this.tooltip.id = 'tooltip';
            this.tooltip.className = 'tooltip';
            document.body.appendChild(this.tooltip);
        }
        
        // Configurar painel de informações
        this.setupInfoPanel();
    }
    
    setupInfoPanel() {
        const closeBtn = document.getElementById('close-info');
        if (closeBtn) {
            closeBtn.addEventListener('click', () => {
                this.clearSelection();
            });
        }
    }
    
    createMunicipiosPoints() {
        const municipiosLayer = document.getElementById('municipios-layer');
        if (!municipiosLayer || !this.municipiosData) return;
        
        // Limpar pontos existentes
        municipiosLayer.innerHTML = '';
        this.municipiosPoints.clear();
        
        console.log('📍 Criando pontos dos municípios...');
        
        Object.entries(this.municipiosData).forEach(([municipio, dados]) => {
            const point = this.createMunicipioPoint(municipio, dados);
            if (point) {
                municipiosLayer.appendChild(point);
                this.municipiosPoints.set(municipio, point);
            }
        });
        
        console.log(`✅ ${this.municipiosPoints.size} pontos criados`);
    }
    
    createMunicipioPoint(municipio, dados) {
        const point = document.createElement('div');
        point.className = 'municipio-point';
        point.dataset.municipio = municipio;
        
        // Determinar cor baseado nas promotorias
        const hasPromotorias = dados.promotorias && dados.promotorias.length > 0;
        const color = hasPromotorias ? '#10b981' : '#f59e0b'; // Verde ou laranja
        
        // Posicionamento
        point.style.position = 'absolute';
        point.style.left = `${dados.coordenadas.x}%`;
        point.style.top = `${dados.coordenadas.y}%`;
        point.style.width = '8px';
        point.style.height = '8px';
        point.style.backgroundColor = color;
        point.style.borderRadius = '50%';
        point.style.border = '2px solid white';
        point.style.boxShadow = '0 2px 4px rgba(0,0,0,0.3)';
        point.style.cursor = 'pointer';
        point.style.transform = 'translate(-50%, -50%)';
        point.style.transition = 'all 0.3s ease';
        point.style.zIndex = '10';
        
        // Eventos
        point.addEventListener('mouseenter', (e) => this.handlePointHover(e, municipio, dados));
        point.addEventListener('mouseleave', () => this.hideTooltip());
        point.addEventListener('click', (e) => this.handlePointClick(e, municipio, dados));
        
        return point;
    }
    
    handlePointHover(e, municipio, dados) {
        // Efeito visual no ponto
        const point = e.target;
        point.style.transform = 'translate(-50%, -50%) scale(1.5)';
        point.style.zIndex = '20';
        
        // Mostrar tooltip
        this.showTooltip(e, municipio, dados);
    }
    
    showTooltip(e, municipio, dados) {
        if (!this.tooltip) return;
        
        const hasPromotorias = dados.promotorias && dados.promotorias.length > 0;
        const info = hasPromotorias 
            ? `${dados.promotorias.length} promotoria${dados.promotorias.length !== 1 ? 's' : ''}`
            : 'Termo de outra Promotoria';
        
        this.tooltip.innerHTML = `
            <div style="font-weight: 600; margin-bottom: 0.25rem;">${municipio}</div>
            <div style="font-size: 0.875rem; color: #6b7280;">${info}</div>
        `;
        
        this.tooltip.style.display = 'block';
        this.tooltip.style.left = `${e.pageX + 10}px`;
        this.tooltip.style.top = `${e.pageY - 10}px`;
    }
    
    hideTooltip() {
        if (this.tooltip) {
            this.tooltip.style.display = 'none';
        }
        
        // Resetar pontos não selecionados
        this.municipiosPoints.forEach((point, municipio) => {
            if (municipio !== this.selectedMunicipio) {
                point.style.transform = 'translate(-50%, -50%) scale(1)';
                point.style.zIndex = '10';
            }
        });
    }
    
    handlePointClick(e, municipio, dados) {
        e.stopPropagation();
        this.selectMunicipio(municipio, dados);
    }
    
    selectMunicipio(municipio, dados) {
        // Limpar seleção anterior
        this.clearSelection();
        
        // Marcar como selecionado
        this.selectedMunicipio = municipio;
        
        // Efeito visual no ponto
        const point = this.municipiosPoints.get(municipio);
        if (point) {
            point.style.backgroundColor = '#dc2626'; // Vermelho
            point.style.transform = 'translate(-50%, -50%) scale(2)';
            point.style.zIndex = '30';
            point.style.animation = 'pulse 2s infinite';
        }
        
        // Mostrar informações
        this.showMunicipioInfo(municipio, dados);
        
        // Ocultar tooltip
        this.hideTooltip();
        
        console.log(`📍 Município selecionado: ${municipio}`);
    }
    
    showMunicipioInfo(municipio, dados) {
        const infoPanel = document.getElementById('info-panel');
        const infoMunicipio = document.getElementById('info-municipio');
        const infoContent = document.getElementById('info-content');
        
        if (!infoPanel || !infoMunicipio || !infoContent) return;
        
        // Atualizar título
        infoMunicipio.textContent = municipio;
        
        // Gerar conteúdo
        let content = '';
        
        if (dados.promotorias && dados.promotorias.length > 0) {
            // Agrupar por entrância
            const porEntrancia = {};
            dados.promotorias.forEach(promotoria => {
                const entrancia = promotoria.entrancia;
                if (!porEntrancia[entrancia]) {
                    porEntrancia[entrancia] = [];
                }
                porEntrancia[entrancia].push(promotoria);
            });
            
            content += `<div class="municipio-info">`;
            content += `<h4 style="margin: 0 0 1rem 0; color: #059669;">📊 Informações Gerais</h4>`;
            content += `<p><strong>Total de Promotorias:</strong> ${dados.promotorias.length}</p>`;
            content += `</div>`;
            
            // Mostrar por entrância
            Object.keys(porEntrancia).sort().forEach(entrancia => {
                const promotorias = porEntrancia[entrancia];
                content += `<div class="entrancia-group">`;
                content += `<h4>${entrancia}ª Entrância (${promotorias.length} promotoria${promotorias.length !== 1 ? 's' : ''})</h4>`;
                content += `<ul class="promotorias-list">`;
                promotorias.forEach(promotoria => {
                    content += `<li>${promotoria.cargo}</li>`;
                });
                content += `</ul>`;
                content += `</div>`;
            });
        } else {
            content += `<div class="municipio-info">`;
            content += `<h4 style="margin: 0 0 1rem 0; color: #f59e0b;">📍 Termo de Outra Promotoria</h4>`;
            content += `<p>Este município não possui promotorias próprias e é atendido por promotorias de outros municípios.</p>`;
            content += `</div>`;
        }
        
        infoContent.innerHTML = content;
        infoPanel.style.display = 'block';
    }
    
    clearSelection() {
        if (this.selectedMunicipio) {
            const point = this.municipiosPoints.get(this.selectedMunicipio);
            if (point) {
                // Restaurar cor original
                const dados = this.municipiosData[this.selectedMunicipio];
                const hasPromotorias = dados.promotorias && dados.promotorias.length > 0;
                const color = hasPromotorias ? '#10b981' : '#f59e0b';
                
                point.style.backgroundColor = color;
                point.style.transform = 'translate(-50%, -50%) scale(1)';
                point.style.zIndex = '10';
                point.style.animation = '';
            }
            
            this.selectedMunicipio = null;
        }
        
        // Ocultar painel
        const infoPanel = document.getElementById('info-panel');
        if (infoPanel) {
            infoPanel.style.display = 'none';
        }
    }
    
    highlightMunicipio(municipio) {
        if (!this.municipiosData[municipio]) {
            console.warn(`Município não encontrado: ${municipio}`);
            return;
        }
        
        const dados = this.municipiosData[municipio];
        this.selectMunicipio(municipio, dados);
        
        // Zoom para o município se necessário
        if (this.zoomControls) {
            const x = (dados.coordenadas.x / 100) * this.zoomControls.mapWrapper.offsetWidth;
            const y = (dados.coordenadas.y / 100) * this.zoomControls.mapWrapper.offsetHeight;
            this.zoomControls.zoomToPoint(x, y, 2);
        }
    }
    
    filterMunicipiosByEntrancia(entrancia) {
        if (!this.municipiosData) return;
        
        this.municipiosPoints.forEach((point, municipio) => {
            const dados = this.municipiosData[municipio];
            let shouldShow = true;
            
            if (entrancia) {
                shouldShow = dados.promotorias && 
                           dados.promotorias.some(p => p.entrancia === entrancia);
            }
            
            point.style.display = shouldShow ? 'block' : 'none';
        });
        
        console.log(`🔍 Filtro aplicado: ${entrancia ? entrancia + 'ª Entrância' : 'Todos'}`);
    }
    
    setupEventListeners() {
        // Click no mapa para limpar seleção
        const mapWrapper = document.getElementById('map-wrapper');
        if (mapWrapper) {
            mapWrapper.addEventListener('click', (e) => {
                if (e.target === mapWrapper || e.target.id === 'mapa-pernambuco') {
                    this.clearSelection();
                }
            });
        }
        
        // Tecla ESC para limpar seleção
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                this.clearSelection();
            }
        });
    }
    
    hideLoading() {
        const loading = document.getElementById('loading');
        if (loading) {
            loading.style.display = 'none';
        }
    }
    
    showError(message) {
        const loading = document.getElementById('loading');
        if (loading) {
            loading.innerHTML = `
                <div style="color: #dc2626; text-align: center;">
                    <h3>❌ ${message}</h3>
                    <p>Tente recarregar a página</p>
                </div>
            `;
        }
    }
    
    // Métodos públicos para integração
    zoomIn() {
        if (this.zoomControls) {
            this.zoomControls.zoomIn();
        }
    }
    
    zoomOut() {
        if (this.zoomControls) {
            this.zoomControls.zoomOut();
        }
    }
    
    resetZoom() {
        if (this.zoomControls) {
            this.zoomControls.resetZoom();
        }
    }
    
    getStats() {
        if (!this.municipiosData) return { municipios: 0, promotorias: 0 };
        
        const municipios = Object.keys(this.municipiosData).length;
        const promotorias = Object.values(this.municipiosData)
            .reduce((total, municipio) => total + municipio.promotorias.length, 0);
        
        return { municipios, promotorias };
    }
}

// Instância global
window.mapInteractions = new MapInteractionsOriginalCompleto();
