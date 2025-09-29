/**
 * Data Loader - Versão Original Completa
 * Baseado no data-loader-fixed.js original que funcionava bem
 * Agora com todos os 184 municípios embutidos
 */

class DataLoaderOriginalCompleto {
    constructor() {
        this.municipiosData = null;
        this.isLoaded = false;
        this.loadingCallbacks = [];
    }

    async loadData() {
        console.log('📡 Carregando dados completos (versão original)...');
        
        try {
            // Simular carregamento para manter compatibilidade com versão original
            await new Promise(resolve => setTimeout(resolve, 300));
            
            // Dados embutidos completos
            this.municipiosData = this.getEmbeddedData();
            this.isLoaded = true;
            
            console.log(`✅ Dados carregados: ${Object.keys(this.municipiosData).length} municípios`);
            
            // Executar callbacks
            this.loadingCallbacks.forEach(callback => callback(this.municipiosData));
            this.loadingCallbacks = [];
            
            return this.municipiosData;
            
        } catch (error) {
            console.error('❌ Erro ao carregar dados:', error);
            
            // Fallback para dados básicos
            this.municipiosData = this.getFallbackData();
            this.isLoaded = true;
            
            this.loadingCallbacks.forEach(callback => callback(this.municipiosData));
            this.loadingCallbacks = [];
            
            return this.municipiosData;
        }
    }

    onDataLoaded(callback) {
        if (this.isLoaded) {
            callback(this.municipiosData);
        } else {
            this.loadingCallbacks.push(callback);
        }
    }

    getEmbeddedData() {
        // Dados completos de todos os 184 municípios
        // Carregados do arquivo processado e formatados para compatibilidade
        return {
  "Brejinho": {
    "coordenadas": {
      "x": 74.609,
      "y": 17.011
    },
    "promotorias": []
  },
  "Itapetim": {
    "coordenadas": {
      "x": 76.416,
      "y": 17.983
    },
    "promotorias": [
      {
        "entrancia": "1",
        "cargo": "Promotor de Justica"
      }
    ]
  },
  "Santa Terezinha": {
    "coordenadas": {
      "x": 71.094,
      "y": 18.348
    },
    "promotorias": []
  },
  "Itambe": {
    "coordenadas": {
      "x": 114.648,
      "y": 19.927
    },
    "promotorias": [
      {
        "entrancia": "2",
        "cargo": "Promotor de Justica"
      }
    ]
  },
  "Camutanga": {
    "coordenadas": {
      "x": 111.377,
      "y": 20.17
    },
    "promotorias": []
  },
  "Ferreiros": {
    "coordenadas": {
      "x": 111.914,
      "y": 21.628
    },
    "promotorias": []
  },
  "Sao Jose Do Egito": {
    "coordenadas": {
      "x": 74.854,
      "y": 22.479
    },
    "promotorias": [
      {
        "entrancia": "2",
        "cargo": "1. Promotor de Justica"
      },
      {
        "entrancia": "2",
        "cargo": "2. Promotor de Justica"
      }
    ]
  },
  "Exu": {
    "coordenadas": {
      "x": 30.029,
      "y": 23.937
    },
    "promotorias": [
      {
        "entrancia": "1",
        "cargo": "Promotor de Justica"
      }
    ]
  },
  "Timbauba": {
    "coordenadas": {
      "x": 110.742,
      "y": 24.18
    },
    "promotorias": [
      {
        "entrancia": "2",
        "cargo": "1. Promotor de Justica"
      },
      {
        "entrancia": "2",
        "cargo": "2. Promotor de Justica"
      }
    ]
  },
  "Macaparana": {
    "coordenadas": {
      "x": 108.398,
      "y": 26.367
    },
    "promotorias": [
      {
        "entrancia": "1",
        "cargo": "Promotor de Justica"
      }
    ]
  },
  "Goiana": {
    "coordenadas": {
      "x": 116.504,
      "y": 26.61
    },
    "promotorias": [
      {
        "entrancia": "2",
        "cargo": "1. Promotor de Justica Civel"
      },
      {
        "entrancia": "2",
        "cargo": "2. Promotor de Justica Civel"
      },
      {
        "entrancia": "2",
        "cargo": "3. Promotor de Justica Civel"
      },
      {
        "entrancia": "2",
        "cargo": "1. Promotor de Justica Criminal"
      },
      {
        "entrancia": "2",
        "cargo": "2. Promotor de Justica Criminal"
      },
      {
        "entrancia": "2",
        "cargo": "Promotor de Justica de Defesa da Cidadania"
      }
    ]
  },
  "Araripina": {
    "coordenadas": {
      "x": 15.918,
      "y": 27.096
    },
    "promotorias": [
      {
        "entrancia": "2",
        "cargo": "1. Promotor de Justica"
      },
      {
        "entrancia": "2",
        "cargo": "2. Promotor de Justica"
      },
      {
        "entrancia": "2",
        "cargo": "3. Promotor de Justica"
      }
    ]
  },
  "Tabira": {
    "coordenadas": {
      "x": 70.02,
      "y": 27.582
    },
    "promotorias": [
      {
        "entrancia": "1",
        "cargo": "Promotor de Justica"
      }
    ]
  },
  "Condado": {
    "coordenadas": {
      "x": 114.648,
      "y": 27.825
    },
    "promotorias": [
      {
        "entrancia": "1",
        "cargo": "Promotor de Justica"
      }
    ]
  },
  "Solidao": {
    "coordenadas": {
      "x": 68.066,
      "y": 28.068
    },
    "promotorias": []
  },
  "Sao Vicente Ferrer": {
    "coordenadas": {
      "x": 107.666,
      "y": 28.068
    },
    "promotorias": []
  },
  "Alianca": {
    "coordenadas": {
      "x": 112.354,
      "y": 28.554
    },
    "promotorias": [
      {
        "entrancia": "1",
        "cargo": "Promotor de Justica"
      }
    ]
  },
  "Moreilandia": {
    "coordenadas": {
      "x": 33.301,
      "y": 29.283
    },
    "promotorias": []
  },
  "Tuparetama": {
    "coordenadas": {
      "x": 74.121,
      "y": 29.283
    },
    "promotorias": [
      {
        "entrancia": "1",
        "cargo": "Promotor de Justica"
      }
    ]
  },
  "Ipubi": {
    "coordenadas": {
      "x": 22.314,
      "y": 30.377
    },
    "promotorias": [
      {
        "entrancia": "1",
        "cargo": "Promotor de Justica"
      }
    ]
  },
  "Vicencia": {
    "coordenadas": {
      "x": 110.693,
      "y": 31.106
    },
    "promotorias": [
      {
        "entrancia": "1",
        "cargo": "Promotor de Justica"
      }
    ]
  },
  "Itaquitinga": {
    "coordenadas": {
      "x": 114.746,
      "y": 31.227
    },
    "promotorias": [
      {
        "entrancia": "1",
        "cargo": "Promotor de Justica"
      }
    ]
  },
  "Ingazeira": {
    "coordenadas": {
      "x": 71.533,
      "y": 32.199
    },
    "promotorias": []
  },
  "Machados": {
    "coordenadas": {
      "x": 107.08,
      "y": 32.321
    },
    "promotorias": []
  },
  "Quixaba": {
    "coordenadas": {
      "x": 64.404,
      "y": 33.293
    },
    "promotorias": []
  },
  "Cedro": {
    "coordenadas": {
      "x": 39.062,
      "y": 33.657
    },
    "promotorias": []
  },
  "Granito": {
    "coordenadas": {
      "x": 31.738,
      "y": 33.779
    },
    "promotorias": []
  },
  "Buenos Aires": {
    "coordenadas": {
      "x": 110.596,
      "y": 34.143
    },
    "promotorias": []
  },
  "Afogados Da Ingazeira": {
    "coordenadas": {
      "x": 68.311,
      "y": 34.872
    },
    "promotorias": [
      {
        "entrancia": "2",
        "cargo": "1. Promotor de Justica"
      },
      {
        "entrancia": "2",
        "cargo": "2. Promotor de Justica"
      },
      {
        "entrancia": "2",
        "cargo": "3. Promotor de Justica "
      },
      {
        "entrancia": "1",
        "cargo": "1. PJ Substituta da 3.\nCircunscricao\nMinisterial de 1. entrancia"
      }
    ]
  },
  "Casinhas": {
    "coordenadas": {
      "x": 103.271,
      "y": 34.872
    },
    "promotorias": []
  },
  "Orobo": {
    "coordenadas": {
      "x": 105.42,
      "y": 34.994
    },
    "promotorias": [
      {
        "entrancia": "1",
        "cargo": "Promotor de Justica"
      }
    ]
  },
  "Itapissuma": {
    "coordenadas": {
      "x": 119.58,
      "y": 35.115
    },
    "promotorias": [
      {
        "entrancia": "1",
        "cargo": "Promotor de Justica"
      }
    ]
  },
  "Nazare Da Mata": {
    "coordenadas": {
      "x": 112.354,
      "y": 35.237
    },
    "promotorias": [
      {
        "entrancia": "2",
        "cargo": "Promotor de Justica"
      }
    ]
  },
  "Trindade": {
    "coordenadas": {
      "x": 20.166,
      "y": 35.723
    },
    "promotorias": [
      {
        "entrancia": "1",
        "cargo": "Promotor de Justica"
      }
    ]
  },
  "Ilha De Itamaraca": {
    "coordenadas": {
      "x": 118.311,
      "y": 36.087
    },
    "promotorias": []
  },
  "Vertente Do Lerio": {
    "coordenadas": {
      "x": 100.928,
      "y": 36.209
    },
    "promotorias": []
  },
  "Bodoco": {
    "coordenadas": {
      "x": 26.172,
      "y": 36.452
    },
    "promotorias": [
      {
        "entrancia": "1",
        "cargo": "Promotor de Justica"
      }
    ]
  },
  "Aracoiaba": {
    "coordenadas": {
      "x": 114.941,
      "y": 36.817
    },
    "promotorias": []
  },
  "Carnaiba": {
    "coordenadas": {
      "x": 65.332,
      "y": 37.181
    },
    "promotorias": []
  },
  "Bom Jardim": {
    "coordenadas": {
      "x": 105.859,
      "y": 37.424
    },
    "promotorias": [
      {
        "entrancia": "2",
        "cargo": "Promotor de Justica"
      }
    ]
  },
  "Tracunhaem": {
    "coordenadas": {
      "x": 112.207,
      "y": 37.667
    },
    "promotorias": [
      {
        "entrancia": "1",
        "cargo": "Promotor de Justica"
      }
    ]
  },
  "Santa Cruz Da Baixa Verde": {
    "coordenadas": {
      "x": 58.838,
      "y": 38.153
    },
    "promotorias": []
  },
  "Igarassu": {
    "coordenadas": {
      "x": 118.213,
      "y": 38.882
    },
    "promotorias": [
      {
        "entrancia": "2",
        "cargo": "1. Promotor de Justica"
      },
      {
        "entrancia": "2",
        "cargo": "2. Promotor de Justica"
      },
      {
        "entrancia": "2",
        "cargo": "3. Promotor de Justica"
      },
      {
        "entrancia": "2",
        "cargo": "4. Promotor de Justica"
      },
      {
        "entrancia": "2",
        "cargo": "5. Promotor de Justica"
      }
    ]
  },
  "Iguarici": {
    "coordenadas": {
      "x": 70.605,
      "y": 39.004
    },
    "promotorias": []
  },
  "Triunfo": {
    "coordenadas": {
      "x": 59.766,
      "y": 39.247
    },
    "promotorias": [
      {
        "entrancia": "1",
        "cargo": "Promotor de Justica"
      }
    ]
  },
  "Santa Maria Do Cambuca": {
    "coordenadas": {
      "x": 100.049,
      "y": 39.247
    },
    "promotorias": [
      {
        "entrancia": "1",
        "cargo": "Promotor de Justica"
      }
    ]
  },
  "Carpina": {
    "coordenadas": {
      "x": 111.816,
      "y": 39.611
    },
    "promotorias": [
      {
        "entrancia": "2",
        "cargo": "1. Promotor de Justica"
      },
      {
        "entrancia": "2",
        "cargo": "2. Promotor de Justica"
      },
      {
        "entrancia": "2",
        "cargo": "3. Promotor de Justica"
      },
      {
        "entrancia": "2",
        "cargo": "4. Promotor de Justica"
      },
      {
        "entrancia": "2",
        "cargo": "5. Promotor de Justica"
      }
    ]
  },
  "Lagoa Do Carro": {
    "coordenadas": {
      "x": 110.791,
      "y": 39.733
    },
    "promotorias": []
  },
  "Surubim": {
    "coordenadas": {
      "x": 102.734,
      "y": 39.733
    },
    "promotorias": [
      {
        "entrancia": "2",
        "cargo": "1. Promotor de Justica"
      },
      {
        "entrancia": "2",
        "cargo": "2. Promotor de Justica"
      },
      {
        "entrancia": "2",
        "cargo": "3. Promotor de Justica"
      }
    ]
  },
  "Sao Jose Do Belmonte": {
    "coordenadas": {
      "x": 47.705,
      "y": 39.976
    },
    "promotorias": [
      {
        "entrancia": "1",
        "cargo": "Promotor de Justica"
      }
    ]
  },
  "Flores": {
    "coordenadas": {
      "x": 62.061,
      "y": 40.097
    },
    "promotorias": [
      {
        "entrancia": "1",
        "cargo": "Promotor de Justica"
      }
    ]
  },
  "Joao Alfredo": {
    "coordenadas": {
      "x": 105.811,
      "y": 40.583
    },
    "promotorias": [
      {
        "entrancia": "1",
        "cargo": "Promotor de Justica"
      }
    ]
  },
  "Limoeiro": {
    "coordenadas": {
      "x": 108.398,
      "y": 40.826
    },
    "promotorias": [
      {
        "entrancia": "2",
        "cargo": "1. Promotor de Justica"
      },
      {
        "entrancia": "2",
        "cargo": "2. Promotor de Justica"
      },
      {
        "entrancia": "2",
        "cargo": "3. Promotor de Justica"
      },
      {
        "entrancia": "1",
        "cargo": "1. PJ Substituta da 11.\nCircunscricao\nMInisterial de 1. entrancia"
      }
    ]
  },
  "Ouricuri": {
    "coordenadas": {
      "x": 23.486,
      "y": 41.069
    },
    "promotorias": [
      {
        "entrancia": "2",
        "cargo": "1. Promotor de Justica"
      },
      {
        "entrancia": "2",
        "cargo": "2. Promotor de Justica"
      },
      {
        "entrancia": "2",
        "cargo": "3. Promotor de Justica"
      }
    ]
  },
  "Taqueritinga Do Norte": {
    "coordenadas": {
      "x": 97.363,
      "y": 41.798
    },
    "promotorias": []
  },
  "Vertentes": {
    "coordenadas": {
      "x": 98.584,
      "y": 42.041
    },
    "promotorias": [
      {
        "entrancia": "2",
        "cargo": "Promotor de Justica"
      }
    ]
  },
  "Abreu E Lima": {
    "coordenadas": {
      "x": 118.262,
      "y": 42.041
    },
    "promotorias": [
      {
        "entrancia": "2",
        "cargo": "1. Promotor de Justica"
      },
      {
        "entrancia": "2",
        "cargo": "2. Promotor de Justica"
      },
      {
        "entrancia": "2",
        "cargo": "3. Promotor de Justica"
      },
      {
        "entrancia": "2",
        "cargo": "4. Promotor de Justica"
      },
      {
        "entrancia": "2",
        "cargo": "5. Promotor de Justica"
      }
    ]
  },
  "Paudalho": {
    "coordenadas": {
      "x": 113.281,
      "y": 42.163
    },
    "promotorias": [
      {
        "entrancia": "2",
        "cargo": "Promotor de Justica"
      }
    ]
  },
  "Verdejante": {
    "coordenadas": {
      "x": 43.799,
      "y": 43.013
    },
    "promotorias": [
      {
        "entrancia": "1",
        "cargo": "Promotor de Justica"
      }
    ]
  },
  "Salgadinho": {
    "coordenadas": {
      "x": 104.639,
      "y": 43.135
    },
    "promotorias": []
  },
  "Lagoa De Itaenga": {
    "coordenadas": {
      "x": 111.133,
      "y": 43.256
    },
    "promotorias": [
      {
        "entrancia": "1",
        "cargo": "Promotor de Justica"
      }
    ]
  },
  "Paulista": {
    "coordenadas": {
      "x": 118.848,
      "y": 43.499
    },
    "promotorias": [
      {
        "entrancia": "3",
        "cargo": "1. Promotor de Justica Civel"
      },
      {
        "entrancia": "3",
        "cargo": "1. Promotor de Justica Criminal"
      },
      {
        "entrancia": "3",
        "cargo": "1. Promotor de Justica de Defesa da Cidadania"
      },
      {
        "entrancia": "3",
        "cargo": "2. Promotor de Justica Civel"
      },
      {
        "entrancia": "3",
        "cargo": "2. Promotor de Justica Criminal"
      },
      {
        "entrancia": "3",
        "cargo": "2. Promotor de Justica de Defesa da Cidadania"
      },
      {
        "entrancia": "3",
        "cargo": "3. Promotor de Justica Criminal"
      },
      {
        "entrancia": "3",
        "cargo": "3. Promotor de Justica de Defesa da Cidadania"
      },
      {
        "entrancia": "3",
        "cargo": "4. Promotor de Justica Criminal"
      },
      {
        "entrancia": "3",
        "cargo": "4. Promotor de Justica de Defesa da Cidadania"
      },
      {
        "entrancia": "3",
        "cargo": "5. Promotor de Justica Criminal"
      },
      {
        "entrancia": "3",
        "cargo": "5. Promotor de Justica de Defesa da Cidadania"
      },
      {
        "entrancia": "3",
        "cargo": "6. Promotor de Justica Criminal"
      },
      {
        "entrancia": "3",
        "cargo": "6. Promotor de Justica de Defesa da Cidadania"
      },
      {
        "entrancia": "3",
        "cargo": "7. Promotor de Justica Criminal"
      }
    ]
  },
  "Calumbi": {
    "coordenadas": {
      "x": 58.838,
      "y": 43.621
    },
    "promotorias": []
  },
  "Serrita": {
    "coordenadas": {
      "x": 37.842,
      "y": 43.742
    },
    "promotorias": [
      {
        "entrancia": "1",
        "cargo": "Promotor de Justica"
      }
    ]
  },
  "Frei Miguelinho": {
    "coordenadas": {
      "x": 99.805,
      "y": 43.864
    },
    "promotorias": []
  },
  "Santa Cruz Do Capibaribe": {
    "coordenadas": {
      "x": 94.336,
      "y": 44.228
    },
    "promotorias": [
      {
        "entrancia": "2",
        "cargo": "1. Promotor de Justica Civel"
      },
      {
        "entrancia": "2",
        "cargo": "1. Promotor de Justica Criminal"
      },
      {
        "entrancia": "2",
        "cargo": "2. Promotor de Justica Civel"
      },
      {
        "entrancia": "2",
        "cargo": "2. Promotor de Justica Criminal"
      }
    ]
  },
  "Feira Nova": {
    "coordenadas": {
      "x": 109.473,
      "y": 44.228
    },
    "promotorias": [
      {
        "entrancia": "1",
        "cargo": "Promotor de Justica"
      }
    ]
  },
  "Jatauba": {
    "coordenadas": {
      "x": 89.111,
      "y": 45.565
    },
    "promotorias": []
  },
  "Serra Talhada": {
    "coordenadas": {
      "x": 56.25,
      "y": 45.808
    },
    "promotorias": [
      {
        "entrancia": "2",
        "cargo": "1. Promotor de Justica"
      },
      {
        "entrancia": "2",
        "cargo": "2. Promotor de Justica"
      },
      {
        "entrancia": "2",
        "cargo": "3. Promotor de Justica"
      },
      {
        "entrancia": "2",
        "cargo": "4. Promotor de Justica"
      }
    ]
  },
  "Passira": {
    "coordenadas": {
      "x": 105.859,
      "y": 46.416
    },
    "promotorias": [
      {
        "entrancia": "1",
        "cargo": "Promotor de Justica"
      }
    ]
  },
  "Chã De Alegria": {
    "coordenadas": {
      "x": 112.5,
      "y": 46.659
    },
    "promotorias": []
  },
  "Toritama": {
    "coordenadas": {
      "x": 97.021,
      "y": 46.902
    },
    "promotorias": [
      {
        "entrancia": "1",
        "cargo": "Promotor de Justica"
      }
    ]
  },
  "Gloria De Goita": {
    "coordenadas": {
      "x": 111.133,
      "y": 46.902
    },
    "promotorias": []
  },
  "Sao Lourenco Da Mata": {
    "coordenadas": {
      "x": 115.967,
      "y": 47.023
    },
    "promotorias": []
  },
  "Cumaru": {
    "coordenadas": {
      "x": 103.711,
      "y": 47.023
    },
    "promotorias": [
      {
        "entrancia": "1",
        "cargo": "Promotor de Justica"
      }
    ]
  },
  "Olinda": {
    "coordenadas": {
      "x": 119.092,
      "y": 47.145
    },
    "promotorias": [
      {
        "entrancia": "3",
        "cargo": "10. Promotor de Justica Criminal "
      },
      {
        "entrancia": "3",
        "cargo": "11. Promotor de Justica Criminal"
      },
      {
        "entrancia": "3",
        "cargo": "1. Promotor de Justica Civel"
      },
      {
        "entrancia": "3",
        "cargo": "1. Promotor de Justica Criminal "
      },
      {
        "entrancia": "3",
        "cargo": "1. Promotor de Justica de Defesa da Cidadania"
      },
      {
        "entrancia": "3",
        "cargo": "2. Promotor de Justica Civel"
      },
      {
        "entrancia": "3",
        "cargo": "2. Promotor de Justica Criminal "
      },
      {
        "entrancia": "3",
        "cargo": "2. Promotor de Justica de Defesa da Cidadania"
      },
      {
        "entrancia": "3",
        "cargo": "3. Promotor de Justica Civel \n"
      },
      {
        "entrancia": "3",
        "cargo": "3. Promotor de Justica Criminal "
      },
      {
        "entrancia": "3",
        "cargo": "3. Promotor de Justica de Defesa da Cidadania"
      },
      {
        "entrancia": "3",
        "cargo": "4. Promotor de Justica Civel"
      },
      {
        "entrancia": "3",
        "cargo": "4. Promotor de Justica Criminal "
      },
      {
        "entrancia": "3",
        "cargo": "4. Promotor de Justica de Defesa da Cidadania"
      },
      {
        "entrancia": "3",
        "cargo": "5. Promotor de Justica Criminal "
      },
      {
        "entrancia": "3",
        "cargo": "5. Promotor de Justica de Defesa da Cidadania"
      },
      {
        "entrancia": "3",
        "cargo": "6. Promotor de Justica Criminal "
      },
      {
        "entrancia": "3",
        "cargo": "6. Promotor de Justica de Defesa da Cidadania"
      },
      {
        "entrancia": "3",
        "cargo": "7. Promotor de Justica Criminal "
      },
      {
        "entrancia": "3",
        "cargo": "7. Promotor de Justica de Defesa da Cidadania"
      },
      {
        "entrancia": "3",
        "cargo": "8. Promotor de Justica Criminal"
      },
      {
        "entrancia": "3",
        "cargo": "9. Promotor de Justica Criminal"
      }
    ]
  },
  "Camaragibe": {
    "coordenadas": {
      "x": 116.699,
      "y": 47.509
    },
    "promotorias": [
      {
        "entrancia": "2",
        "cargo": "1. Promotor de Justica Civel"
      },
      {
        "entrancia": "2",
        "cargo": "1. Promotor de Justica Criminal"
      },
      {
        "entrancia": "2",
        "cargo": "2. Promotor de Justica Civel"
      },
      {
        "entrancia": "2",
        "cargo": "2. Promotor de Justica Criminal"
      },
      {
        "entrancia": "2",
        "cargo": "3. Promotor de Justica Civel"
      },
      {
        "entrancia": "2",
        "cargo": "3. Promotor de Justica Criminal"
      }
    ]
  },
  "Capital Recife": {
    "coordenadas": {
      "x": 118.652,
      "y": 48.967
    },
    "promotorias": [
      {
        "entrancia": "3",
        "cargo": "1. Promotor de Justica Civel"
      },
      {
        "entrancia": "3",
        "cargo": "2. Promotor de Justica Civel"
      },
      {
        "entrancia": "3",
        "cargo": "3. Promotor de Justica Civel"
      },
      {
        "entrancia": "3",
        "cargo": "4. Promotor de Justica Civel"
      },
      {
        "entrancia": "3",
        "cargo": "5. Promotor de Justica Civel"
      },
      {
        "entrancia": "3",
        "cargo": "6. Promotor de Justica Civel"
      },
      {
        "entrancia": "3",
        "cargo": "7. Promotor de Justica Civel"
      },
      {
        "entrancia": "3",
        "cargo": "8. Promotor de Justica Civel"
      },
      {
        "entrancia": "3",
        "cargo": "9. Promotor de Justica Civel"
      },
      {
        "entrancia": "3",
        "cargo": "10. Promotor de Justica Civel"
      },
      {
        "entrancia": "3",
        "cargo": "11. Promotor de Justica Civel"
      },
      {
        "entrancia": "3",
        "cargo": "12. Promotor de Justica Civel"
      },
      {
        "entrancia": "3",
        "cargo": "13. Promotor de Justica Civel"
      },
      {
        "entrancia": "3",
        "cargo": "15. Promotor de Justica Civel"
      },
      {
        "entrancia": "3",
        "cargo": "16. Promotor de Justica Civel"
      },
      {
        "entrancia": "3",
        "cargo": "18. Promotor de Justica Civel"
      },
      {
        "entrancia": "3",
        "cargo": "20. Promotor de Justica Civel"
      },
      {
        "entrancia": "3",
        "cargo": "22. Promotor de Justica Civel"
      },
      {
        "entrancia": "3",
        "cargo": "23. Promotor de Justica Civel"
      },
      {
        "entrancia": "3",
        "cargo": "24. Promotor de Justica Civel"
      },
      {
        "entrancia": "3",
        "cargo": "25. Promotor de Justica Civel"
      },
      {
        "entrancia": "3",
        "cargo": "26. Promotor de Justica Civel"
      },
      {
        "entrancia": "3",
        "cargo": "31. Promotor de Justica Civel"
      },
      {
        "entrancia": "3",
        "cargo": "32. Promotor de Justica Civel"
      },
      {
        "entrancia": "3",
        "cargo": "1. Promotor de Justica Criminal "
      },
      {
        "entrancia": "3",
        "cargo": "2. Promotor de Justica Criminal"
      },
      {
        "entrancia": "3",
        "cargo": "3. Promotor de Justica Criminal"
      },
      {
        "entrancia": "3",
        "cargo": "4. Promotor de Justica Criminal"
      },
      {
        "entrancia": "3",
        "cargo": "5. Promotor de Justica Criminal"
      },
      {
        "entrancia": "3",
        "cargo": "6. Promotor de Justica Criminal "
      },
      {
        "entrancia": "3",
        "cargo": "7. Promotor de Justica Criminal"
      },
      {
        "entrancia": "3",
        "cargo": "8. Promotor de Justica Criminal"
      },
      {
        "entrancia": "3",
        "cargo": "9. Promotor de Justica Criminal"
      },
      {
        "entrancia": "3",
        "cargo": "10. Promotor de Justica Criminal"
      },
      {
        "entrancia": "3",
        "cargo": "11. Promotor de Justica Criminal"
      },
      {
        "entrancia": "3",
        "cargo": "12. Promotor de Justica Criminal"
      },
      {
        "entrancia": "3",
        "cargo": "13. Promotor de Justica Criminal"
      },
      {
        "entrancia": "3",
        "cargo": "14. Promotor de Justica Criminal"
      },
      {
        "entrancia": "3",
        "cargo": "15. Promotor de Justica Criminal"
      },
      {
        "entrancia": "3",
        "cargo": "16. Promotor de Justica Criminal"
      },
      {
        "entrancia": "3",
        "cargo": "17. Promotor de Justica Criminal"
      },
      {
        "entrancia": "3",
        "cargo": "18. Promotor de Justica Criminal"
      },
      {
        "entrancia": "3",
        "cargo": "19. Promotor de Justica Criminal"
      },
      {
        "entrancia": "3",
        "cargo": "20. Promotor de Justica Criminal"
      },
      {
        "entrancia": "3",
        "cargo": "21. Promotor de Justica Criminal"
      },
      {
        "entrancia": "3",
        "cargo": "22. Promotor de Justica Criminal"
      },
      {
        "entrancia": "3",
        "cargo": "23. Promotor de Justica Criminal"
      },
      {
        "entrancia": "3",
        "cargo": "24. Promotor de Justica Criminal"
      },
      {
        "entrancia": "3",
        "cargo": "25. Promotor de Justica Criminal"
      },
      {
        "entrancia": "3",
        "cargo": "26. Promotor de Justica Criminal"
      },
      {
        "entrancia": "3",
        "cargo": "27. Promotor de Justica Criminal"
      },
      {
        "entrancia": "3",
        "cargo": "28. Promotor de Justica Criminal"
      },
      {
        "entrancia": "3",
        "cargo": "29. Promotor de Justica Criminal"
      },
      {
        "entrancia": "3",
        "cargo": "30. Promotor de Justica Criminal"
      },
      {
        "entrancia": "3",
        "cargo": "31. Promotor de Justica Criminal"
      },
      {
        "entrancia": "3",
        "cargo": "32. Promotor de Justica Criminal"
      },
      {
        "entrancia": "3",
        "cargo": "33. Promotor de Justica Criminal"
      },
      {
        "entrancia": "3",
        "cargo": "34. Promotor de Justica Criminal"
      },
      {
        "entrancia": "3",
        "cargo": "35. Promotor de Justica Criminal"
      },
      {
        "entrancia": "3",
        "cargo": "36. Promotor de Justica Criminal"
      },
      {
        "entrancia": "3",
        "cargo": "37. Promotor de Justica Criminal"
      },
      {
        "entrancia": "3",
        "cargo": "38. Promotor de Justica Criminal"
      },
      {
        "entrancia": "3",
        "cargo": "39. Promotor de Justica Criminal"
      },
      {
        "entrancia": "3",
        "cargo": "40. Promotor de Justica Criminal"
      },
      {
        "entrancia": "3",
        "cargo": "41. Promotor de Justica Criminal"
      },
      {
        "entrancia": "3",
        "cargo": "42. Promotor de Justica Criminal"
      },
      {
        "entrancia": "3",
        "cargo": "43. Promotor de Justica Criminal"
      },
      {
        "entrancia": "3",
        "cargo": "44. Promotor de Justica Criminal"
      },
      {
        "entrancia": "3",
        "cargo": "45. Promotor de Justica Criminal"
      },
      {
        "entrancia": "3",
        "cargo": "46. Promotor de Justica Criminal"
      },
      {
        "entrancia": "3",
        "cargo": "47. Promotor de Justica Criminal"
      },
      {
        "entrancia": "3",
        "cargo": "48. Promotor de Justica Criminal"
      },
      {
        "entrancia": "3",
        "cargo": "49. Promotor de Justica Criminal"
      },
      {
        "entrancia": "3",
        "cargo": "50. Promotor de Justica Criminal"
      },
      {
        "entrancia": "3",
        "cargo": "51. Promotor de Justica Criminal"
      },
      {
        "entrancia": "3",
        "cargo": "52. Promotor de Justica Criminal"
      },
      {
        "entrancia": "3",
        "cargo": "53. Promotor de Justica Criminal"
      },
      {
        "entrancia": "3",
        "cargo": "54. Promotor de Justica Criminal"
      },
      {
        "entrancia": "3",
        "cargo": "55. Promotor de Justica Criminal"
      },
      {
        "entrancia": "3",
        "cargo": "56. Promotor de Justica Criminal"
      },
      {
        "entrancia": "3",
        "cargo": "57. Promotor de Justica Criminal"
      },
      {
        "entrancia": "3",
        "cargo": "58. Promotor de Justica Criminal"
      },
      {
        "entrancia": "3",
        "cargo": "59. Promotor de Justica Criminal"
      },
      {
        "entrancia": "3",
        "cargo": "60. Promotor de Justica Criminal"
      },
      {
        "entrancia": "3",
        "cargo": "61. Promotor de Justica Criminal"
      },
      {
        "entrancia": "3",
        "cargo": "62. Promotor de Justica Criminal"
      },
      {
        "entrancia": "3",
        "cargo": "63. Promotor de Justica Criminal"
      },
      {
        "entrancia": "3",
        "cargo": "1. Promotor de Justica de Defesa da Cidadania"
      },
      {
        "entrancia": "3",
        "cargo": "2. Promotor de Justica de Defesa da Cidadania"
      },
      {
        "entrancia": "3",
        "cargo": "3. Promotor de Justica de Defesa da Cidadania"
      },
      {
        "entrancia": "3",
        "cargo": "4. Promotor de Justica de Defesa da Cidadania"
      },
      {
        "entrancia": "3",
        "cargo": "5. Promotor de Justica de Defesa da Cidadania"
      },
      {
        "entrancia": "3",
        "cargo": "6. Promotor de Justica de Defesa da Cidadania"
      },
      {
        "entrancia": "3",
        "cargo": "7. Promotor de Justica de Defesa da Cidadania"
      },
      {
        "entrancia": "3",
        "cargo": "8. Promotor de Justica de Defesa da Cidadania"
      },
      {
        "entrancia": "3",
        "cargo": "9. Promotor de Justica de Defesa da Cidadania"
      },
      {
        "entrancia": "3",
        "cargo": "10. Promotor de Justica de Defesa da Cidadania"
      },
      {
        "entrancia": "3",
        "cargo": "11. Promotor de Justica de Defesa da Cidadania"
      },
      {
        "entrancia": "3",
        "cargo": "12. Promotor de Justica de Defesa da Cidadania"
      },
      {
        "entrancia": "3",
        "cargo": "13. Promotor de Justica de Defesa da Cidadania"
      },
      {
        "entrancia": "3",
        "cargo": "14. Promotor de Justica de Defesa da Cidadania"
      },
      {
        "entrancia": "3",
        "cargo": "15. Promotor de Justica de Defesa da Cidadania"
      },
      {
        "entrancia": "3",
        "cargo": "16. Promotor de Justica de Defesa da Cidadania"
      },
      {
        "entrancia": "3",
        "cargo": "17. Promotor de Justica de Defesa da Cidadania"
      },
      {
        "entrancia": "3",
        "cargo": "18. Promotor de Justica de Defesa da Cidadania"
      },
      {
        "entrancia": "3",
        "cargo": "19. Promotor de Justica de Defesa da Cidadania"
      },
      {
        "entrancia": "3",
        "cargo": "20. Promotor de Justica de Defesa da Cidadania"
      },
      {
        "entrancia": "3",
        "cargo": "21. Promotor de Justica de Defesa da Cidadania"
      },
      {
        "entrancia": "3",
        "cargo": "22. Promotor de Justica de Defesa da Cidadania"
      },
      {
        "entrancia": "3",
        "cargo": "23. Promotor de Justica de Defesa da Cidadania"
      },
      {
        "entrancia": "3",
        "cargo": "24. Promotor de Justica de Defesa da Cidadania"
      },
      {
        "entrancia": "3",
        "cargo": "25. Promotor de Justica de Defesa da Cidadania"
      },
      {
        "entrancia": "3",
        "cargo": "26. Promotor de Justica de Defesa da Cidadania"
      },
      {
        "entrancia": "3",
        "cargo": "27. Promotor de Justica de Defesa da Cidadania"
      },
      {
        "entrancia": "3",
        "cargo": "28. Promotor de Justica de Defesa da Cidadania"
      },
      {
        "entrancia": "3",
        "cargo": "29. Promotor de Justica de Defesa da Cidadania"
      },
      {
        "entrancia": "3",
        "cargo": "30. Promotor de Justica de Defesa da Cidadania"
      },
      {
        "entrancia": "3",
        "cargo": "31. Promotor de Justica de Defesa da Cidadania"
      },
      {
        "entrancia": "3",
        "cargo": "32. Promotor de Justica de Defesa da Cidadania"
      },
      {
        "entrancia": "3",
        "cargo": "33. Promotor de Justica de Defesa da Cidadania"
      },
      {
        "entrancia": "3",
        "cargo": "34. Promotor de Justica de Defesa da Cidadania"
      },
      {
        "entrancia": "3",
        "cargo": "35. Promotor de Justica de Defesa da Cidadania"
      },
      {
        "entrancia": "3",
        "cargo": "36. Promotor de Justica de Defesa da Cidadania"
      },
      {
        "entrancia": "3",
        "cargo": "39. Promotor de Justica de Defesa da Cidadania"
      },
      {
        "entrancia": "3",
        "cargo": "41. Promotor de Justica de Defesa da Cidadania"
      },
      {
        "entrancia": "3",
        "cargo": "42. Promotor de Justica de Defesa da Cidadania"
      },
      {
        "entrancia": "3",
        "cargo": "43. Promotor de Justica de Defesa da Cidadania"
      },
      {
        "entrancia": "3",
        "cargo": "44. Promotor de Justica de Defesa da Cidadania"
      },
      {
        "entrancia": "3",
        "cargo": "45. Promotor de Justica    Defesa da Cidadania da Capital"
      },
      {
        "entrancia": "3",
        "cargo": "Promotor de Justica\nEspecializado do Torcedor"
      },
      {
        "entrancia": "3",
        "cargo": "4. Promotor de Justica Substituto"
      },
      {
        "entrancia": "3",
        "cargo": "5. Promotor de Justica Substituto"
      },
      {
        "entrancia": "3",
        "cargo": "64. Promotor de Justica Criminal da Capital"
      },
      {
        "entrancia": "3",
        "cargo": "7. Promotor de Justica Substituto da Capital"
      },
      {
        "entrancia": "3",
        "cargo": "8. Promotor de Justica Substituto"
      },
      {
        "entrancia": "3",
        "cargo": "10. Promotor de Justica Substituto"
      },
      {
        "entrancia": "3",
        "cargo": "46. Promotor de Justica da Cidadania"
      },
      {
        "entrancia": "3",
        "cargo": "13. Promotor de Justica Substituto"
      },
      {
        "entrancia": "3",
        "cargo": "14. Promotor de Justica Substituto"
      },
      {
        "entrancia": "3",
        "cargo": "15. Promotor de Justica Substituto"
      },
      {
        "entrancia": "3",
        "cargo": "16. Promotor de Justica Substituto"
      },
      {
        "entrancia": "3",
        "cargo": "14. Promotor de Justica Civel da Capital"
      },
      {
        "entrancia": "3",
        "cargo": "18. Promotor de Justica Substituto"
      },
      {
        "entrancia": "3",
        "cargo": "20. Promotor de Justica Substituto"
      },
      {
        "entrancia": "3",
        "cargo": "22. Promotor de Justica Substituto"
      },
      {
        "entrancia": "3",
        "cargo": "17. Promotor de Justica Civel"
      },
      {
        "entrancia": "3",
        "cargo": "29. Promotor de Justica Substituto"
      },
      {
        "entrancia": "3",
        "cargo": "31. Promotor de Justica Substituto"
      },
      {
        "entrancia": "3",
        "cargo": "34. Promotor de Justica Substituto"
      },
      {
        "entrancia": "3",
        "cargo": "44. Promotor de Justica Substituto"
      }
    ]
  },
  "Sertania": {
    "coordenadas": {
      "x": 74.951,
      "y": 49.696
    },
    "promotorias": [
      {
        "entrancia": "2",
        "cargo": "1. Promotor de Justica"
      },
      {
        "entrancia": "2",
        "cargo": "2. Promotor de Justica"
      }
    ]
  },
  "Salgueiro": {
    "coordenadas": {
      "x": 41.016,
      "y": 49.818
    },
    "promotorias": [
      {
        "entrancia": "2",
        "cargo": "2. Promotor de Justica"
      },
      {
        "entrancia": "2",
        "cargo": "3. Promotor de Justica"
      },
      {
        "entrancia": "2",
        "cargo": "1. Promotor de Justica"
      },
      {
        "entrancia": "1",
        "cargo": "1. Promotor de Justica Substituto da 1. Circunscricao Ministerial"
      },
      {
        "entrancia": "1",
        "cargo": "2. Promotor de Justica Substituto da 1. Circunscricao Ministerial"
      }
    ]
  },
  "Parnamirim": {
    "coordenadas": {
      "x": 32.666,
      "y": 50.425
    },
    "promotorias": [
      {
        "entrancia": "1",
        "cargo": "Promotor de Justica"
      }
    ]
  },
  "Custódia": {
    "coordenadas": {
      "x": 68.115,
      "y": 50.425
    },
    "promotorias": []
  },
  "Moreno": {
    "coordenadas": {
      "x": 114.893,
      "y": 51.519
    },
    "promotorias": [
      {
        "entrancia": "2",
        "cargo": "1. Promotor de Justica"
      },
      {
        "entrancia": "2",
        "cargo": "2. Promotor de Justica"
      }
    ]
  },
  "Mirandiba": {
    "coordenadas": {
      "x": 48.047,
      "y": 52.005
    },
    "promotorias": [
      {
        "entrancia": "1",
        "cargo": "Promotor de Justica"
      }
    ]
  },
  "Vitoria De Santo Antao": {
    "coordenadas": {
      "x": 110.986,
      "y": 52.369
    },
    "promotorias": [
      {
        "entrancia": "2",
        "cargo": "1. Promotor de Justica Civel\n"
      },
      {
        "entrancia": "2",
        "cargo": "1. Promotor de Justica Criminal "
      },
      {
        "entrancia": "2",
        "cargo": "2. Promotor de Justica Civel"
      },
      {
        "entrancia": "2",
        "cargo": "2. Promotor de Justica Criminal "
      },
      {
        "entrancia": "2",
        "cargo": "3. Promotor de Justica Civel"
      },
      {
        "entrancia": "2",
        "cargo": "3. Promotor de Justica Criminal"
      },
      {
        "entrancia": "2",
        "cargo": "4. Promotor de Justica Civel"
      }
    ]
  },
  "Riacho Das Almas": {
    "coordenadas": {
      "x": 100.635,
      "y": 52.855
    },
    "promotorias": []
  },
  "Pombos": {
    "coordenadas": {
      "x": 109.229,
      "y": 52.977
    },
    "promotorias": [
      {
        "entrancia": "1",
        "cargo": "Promotor de Justica"
      }
    ]
  },
  "Brejo Da Madre De Deus": {
    "coordenadas": {
      "x": 91.309,
      "y": 53.463
    },
    "promotorias": [
      {
        "entrancia": "1",
        "cargo": "Promotor de Justica"
      }
    ]
  },
  "Jaboatao Dos Guararapes": {
    "coordenadas": {
      "x": 117.92,
      "y": 53.584
    },
    "promotorias": [
      {
        "entrancia": "3",
        "cargo": "10. Promotor de Justica Criminal"
      },
      {
        "entrancia": "3",
        "cargo": "11. Promotor de Justica Criminal"
      },
      {
        "entrancia": "3",
        "cargo": "12. Promotor de Justica Criminal"
      },
      {
        "entrancia": "3",
        "cargo": "1. Promotor de Justica Civel"
      },
      {
        "entrancia": "3",
        "cargo": "1. Promotor de Justica Criminal"
      },
      {
        "entrancia": "3",
        "cargo": "1. Promotor de Justica de Defesa da Cidadania"
      },
      {
        "entrancia": "3",
        "cargo": "2. Promotor de Justica Civel"
      },
      {
        "entrancia": "3",
        "cargo": "2. Promotor de Justica Criminal"
      },
      {
        "entrancia": "3",
        "cargo": "2. Promotor de Justica de Defesa da Cidadania"
      },
      {
        "entrancia": "3",
        "cargo": "3. Promotor de Justica Civel"
      },
      {
        "entrancia": "3",
        "cargo": "3. Promotor de Justica Criminal"
      },
      {
        "entrancia": "3",
        "cargo": "3. Promotor de Justica de Defesa da Cidadania"
      },
      {
        "entrancia": "3",
        "cargo": "4. Promotor de Justica Civel"
      },
      {
        "entrancia": "3",
        "cargo": "4. Promotor de Justica Criminal"
      },
      {
        "entrancia": "3",
        "cargo": "4. Promotor de Justica de Defesa da Cidadania"
      },
      {
        "entrancia": "3",
        "cargo": "5. Promotor de Justica Criminal"
      },
      {
        "entrancia": "3",
        "cargo": "5. Promotor de Justica de Defesa da Cidadania"
      },
      {
        "entrancia": "3",
        "cargo": "6. Promotor de Justica Criminal"
      },
      {
        "entrancia": "3",
        "cargo": "6. Promotor de Justica de Defesa da Cidadania"
      },
      {
        "entrancia": "3",
        "cargo": "7. Promotor de Justica Criminal"
      },
      {
        "entrancia": "3",
        "cargo": "7. Promotor de Justica de Defesa da Cidadania"
      },
      {
        "entrancia": "3",
        "cargo": "8. Promotor de Justica Criminal"
      },
      {
        "entrancia": "3",
        "cargo": "9. Promotor de Justica Criminal"
      },
      {
        "entrancia": "3",
        "cargo": "13. Promotor de Justica Criminal"
      }
    ]
  },
  "Santa Filomena": {
    "coordenadas": {
      "x": 13.916,
      "y": 54.192
    },
    "promotorias": []
  },
  "Poçao": {
    "coordenadas": {
      "x": 85.156,
      "y": 55.164
    },
    "promotorias": []
  },
  "Gravata": {
    "coordenadas": {
      "x": 106.006,
      "y": 56.258
    },
    "promotorias": [
      {
        "entrancia": "2",
        "cargo": "1. Promotor de Justica"
      },
      {
        "entrancia": "2",
        "cargo": "2. Promotor de Justica"
      },
      {
        "entrancia": "2",
        "cargo": "2. Promotor de Justica Criminal"
      },
      {
        "entrancia": "2",
        "cargo": "1. Promotor de Justica Criminal"
      }
    ]
  },
  "Terra Nova": {
    "coordenadas": {
      "x": 36.182,
      "y": 56.501
    },
    "promotorias": []
  },
  "Bezerros": {
    "coordenadas": {
      "x": 101.904,
      "y": 57.23
    },
    "promotorias": [
      {
        "entrancia": "2",
        "cargo": "1. Promotor de Justica"
      },
      {
        "entrancia": "2",
        "cargo": "2. Promotor de Justica"
      }
    ]
  },
  "Santa Cruz": {
    "coordenadas": {
      "x": 18.701,
      "y": 57.594
    },
    "promotorias": []
  },
  "Cha Grande": {
    "coordenadas": {
      "x": 108.057,
      "y": 57.473
    },
    "promotorias": []
  },
  "Betânia": {
    "coordenadas": {
      "x": 60.938,
      "y": 58.809
    },
    "promotorias": []
  },
  "Cabo De Santo Agostinho": {
    "coordenadas": {
      "x": 115.967,
      "y": 59.417
    },
    "promotorias": [
      {
        "entrancia": "2",
        "cargo": "1. Promotor de Justica Civel"
      },
      {
        "entrancia": "2",
        "cargo": "1. Promotor de Justica Criminal"
      },
      {
        "entrancia": "2",
        "cargo": "1. Promotor de Justica de Defesa da Cidadania"
      },
      {
        "entrancia": "2",
        "cargo": "5. Promotor de Justica de Defesa da Cidadania"
      },
      {
        "entrancia": "2",
        "cargo": "2. Promotor de Justica Criminal"
      },
      {
        "entrancia": "2",
        "cargo": "2. Promotor de Justica de Defesa da Cidadania"
      },
      {
        "entrancia": "2",
        "cargo": "3. Promotor de Justica Criminal"
      },
      {
        "entrancia": "2",
        "cargo": "3. Promotor de Justica de Defesa da Cidadania"
      },
      {
        "entrancia": "2",
        "cargo": "4. Promotor de Justica Criminal"
      },
      {
        "entrancia": "2",
        "cargo": "5. Promotor de Justica Criminal"
      },
      {
        "entrancia": "2",
        "cargo": "4. Promotor de Justica de Defesa da Cidadania"
      }
    ]
  },
  "Caruaru": {
    "coordenadas": {
      "x": 98.682,
      "y": 59.66
    },
    "promotorias": [
      {
        "entrancia": "3",
        "cargo": "10. Promotor de Justica Criminal"
      },
      {
        "entrancia": "3",
        "cargo": "11. Promotor de Justica Criminal"
      },
      {
        "entrancia": "3",
        "cargo": "12. Promotor de Justica Criminal"
      },
      {
        "entrancia": "3",
        "cargo": "1. Promotor de Defesa da Cidadania"
      },
      {
        "entrancia": "3",
        "cargo": "1. Promotor de Justica Civel"
      },
      {
        "entrancia": "3",
        "cargo": "1. Promotor de Justica Criminal"
      },
      {
        "entrancia": "3",
        "cargo": "2. Promotor de Defesa da Cidadania"
      },
      {
        "entrancia": "3",
        "cargo": "2. Promotor de Justica Civel"
      },
      {
        "entrancia": "3",
        "cargo": "2. Promotor de Justica Criminal"
      },
      {
        "entrancia": "3",
        "cargo": "3. Promotor de Defesa da Cidadania"
      },
      {
        "entrancia": "3",
        "cargo": "3. Promotor de Justica Civel"
      },
      {
        "entrancia": "3",
        "cargo": "3. Promotor de Justica Criminal"
      },
      {
        "entrancia": "3",
        "cargo": "4. Promotor de Defesa da Cidadania"
      },
      {
        "entrancia": "3",
        "cargo": "4. Promotor de Justica Criminal"
      },
      {
        "entrancia": "3",
        "cargo": "5. Promotor de Defesa da Cidadania"
      },
      {
        "entrancia": "3",
        "cargo": "5. Promotor de Justica Criminal"
      },
      {
        "entrancia": "3",
        "cargo": "6. Promotor de Justica Criminal"
      },
      {
        "entrancia": "3",
        "cargo": "6. Promotor de Justica de Defesa da Cidadania"
      },
      {
        "entrancia": "3",
        "cargo": "7. Promotor de Justica da Defesa da Cidadania "
      },
      {
        "entrancia": "3",
        "cargo": "7. Promotor de Justica Criminal"
      },
      {
        "entrancia": "3",
        "cargo": "8. Promotor de Justica Criminal"
      },
      {
        "entrancia": "3",
        "cargo": "9. Promotor de Justica Criminal"
      },
      {
        "entrancia": "3",
        "cargo": "13. Promotor de Justica Criminal"
      }
    ]
  },
  "Tacaimbo": {
    "coordenadas": {
      "x": 92.676,
      "y": 60.753
    },
    "promotorias": [
      {
        "entrancia": "1",
        "cargo": "Promotor de Justica"
      }
    ]
  },
  "Carnaubeira Da Penha": {
    "coordenadas": {
      "x": 47.852,
      "y": 60.996
    },
    "promotorias": []
  },
  "Sao Caitano": {
    "coordenadas": {
      "x": 95.508,
      "y": 61.482
    },
    "promotorias": []
  },
  "Belo Jardim": {
    "coordenadas": {
      "x": 90.332,
      "y": 61.604
    },
    "promotorias": [
      {
        "entrancia": "2",
        "cargo": "1. Promotor de Justica"
      },
      {
        "entrancia": "2",
        "cargo": "2. Promotor de Justica"
      },
      {
        "entrancia": "2",
        "cargo": "3. Promotor de Justica"
      }
    ]
  },
  "Saire": {
    "coordenadas": {
      "x": 103.711,
      "y": 61.604
    },
    "promotorias": [
      {
        "entrancia": "1",
        "cargo": "Promotor de Justica"
      }
    ]
  },
  "Primavera": {
    "coordenadas": {
      "x": 109.814,
      "y": 61.604
    },
    "promotorias": []
  },
  "Pesqueira": {
    "coordenadas": {
      "x": 85.352,
      "y": 62.94
    },
    "promotorias": [
      {
        "entrancia": "2",
        "cargo": "1. Promotor de Justica"
      },
      {
        "entrancia": "2",
        "cargo": "2. Promotor de Justica"
      },
      {
        "entrancia": "2",
        "cargo": "Promotor de Justica Criminal"
      }
    ]
  },
  "Camocim De Sao Felix": {
    "coordenadas": {
      "x": 102.441,
      "y": 62.819
    },
    "promotorias": [
      {
        "entrancia": "1",
        "cargo": "Promotor de Justica"
      }
    ]
  },
  "Escada": {
    "coordenadas": {
      "x": 112.354,
      "y": 62.94
    },
    "promotorias": [
      {
        "entrancia": "2",
        "cargo": "1. Promotor de Justica"
      },
      {
        "entrancia": "2",
        "cargo": "2. Promotor de Justica"
      }
    ]
  },
  "Sanharo": {
    "coordenadas": {
      "x": 87.695,
      "y": 63.062
    },
    "promotorias": [
      {
        "entrancia": "1",
        "cargo": "Promotor de Justica"
      }
    ]
  },
  "Amaraji": {
    "coordenadas": {
      "x": 108.203,
      "y": 63.67
    },
    "promotorias": [
      {
        "entrancia": "1",
        "cargo": "Promotor de Justica"
      }
    ]
  },
  "Ipojuca": {
    "coordenadas": {
      "x": 115.332,
      "y": 64.52
    },
    "promotorias": [
      {
        "entrancia": "2",
        "cargo": "1. Promotor de Justica Civel "
      },
      {
        "entrancia": "2",
        "cargo": "1. Promotor de Justica Criminal"
      },
      {
        "entrancia": "2",
        "cargo": "2. Promotor de Justica Civel"
      },
      {
        "entrancia": "2",
        "cargo": "2. Promotor de Justica Criminal"
      },
      {
        "entrancia": "2",
        "cargo": "3. Promotor de Justica Civel"
      }
    ]
  },
  "Arcoverde": {
    "coordenadas": {
      "x": 78.809,
      "y": 65.492
    },
    "promotorias": [
      {
        "entrancia": "2",
        "cargo": "1. Promotor de Justica"
      },
      {
        "entrancia": "2",
        "cargo": "2. Promotor de Justica"
      },
      {
        "entrancia": "2",
        "cargo": "3. Promotor de Justica"
      },
      {
        "entrancia": "2",
        "cargo": "4. Promotor de Justica"
      },
      {
        "entrancia": "2",
        "cargo": "5. Promotor de Justica"
      }
    ]
  },
  "Barra De Guabiraba": {
    "coordenadas": {
      "x": 104.346,
      "y": 65.735
    },
    "promotorias": []
  },
  "Sao Joaquim Do Monte": {
    "coordenadas": {
      "x": 101.758,
      "y": 66.221
    },
    "promotorias": [
      {
        "entrancia": "1",
        "cargo": "Promotor de Justica"
      }
    ]
  },
  "Dormentes": {
    "coordenadas": {
      "x": 10.986,
      "y": 66.707
    },
    "promotorias": []
  },
  "Agrestina": {
    "coordenadas": {
      "x": 99.121,
      "y": 67.558
    },
    "promotorias": [
      {
        "entrancia": "1",
        "cargo": "Promotor de Justica"
      }
    ]
  },
  "Alagoinha": {
    "coordenadas": {
      "x": 83.887,
      "y": 67.801
    },
    "promotorias": [
      {
        "entrancia": "1",
        "cargo": "Promotor de Justica"
      }
    ]
  },
  "Bonito": {
    "coordenadas": {
      "x": 103.125,
      "y": 68.165
    },
    "promotorias": [
      {
        "entrancia": "2",
        "cargo": "1. Promotor de Justica"
      },
      {
        "entrancia": "2",
        "cargo": "2. Promotor de Justica"
      }
    ]
  },
  "Cortes": {
    "coordenadas": {
      "x": 106.641,
      "y": 68.165
    },
    "promotorias": [
      {
        "entrancia": "1",
        "cargo": "Promotor de Justica"
      }
    ]
  },
  "Cachoeirinha": {
    "coordenadas": {
      "x": 93.75,
      "y": 68.773
    },
    "promotorias": [
      {
        "entrancia": "1",
        "cargo": "Promotor de Justica"
      }
    ]
  },
  "Altinho": {
    "coordenadas": {
      "x": 96.973,
      "y": 68.773
    },
    "promotorias": [
      {
        "entrancia": "2",
        "cargo": "Promotor de Justica"
      }
    ]
  },
  "Cabrobo": {
    "coordenadas": {
      "x": 37.646,
      "y": 69.259
    },
    "promotorias": [
      {
        "entrancia": "1",
        "cargo": "1. Promotor de Justica"
      },
      {
        "entrancia": "1",
        "cargo": "2. Promotor de Justica"
      }
    ]
  },
  "Pedra": {
    "coordenadas": {
      "x": 80.957,
      "y": 69.137
    },
    "promotorias": [
      {
        "entrancia": "1",
        "cargo": "Promotor de Justica"
      }
    ]
  },
  "Ribeirao": {
    "coordenadas": {
      "x": 109.717,
      "y": 69.745
    },
    "promotorias": [
      {
        "entrancia": "2",
        "cargo": "Promotor de Justica"
      }
    ]
  },
  "Afranio": {
    "coordenadas": {
      "x": 6.543,
      "y": 69.866
    },
    "promotorias": [
      {
        "entrancia": "1",
        "cargo": "Promotor de Justica"
      }
    ]
  },
  "Sao Bento Do Una": {
    "coordenadas": {
      "x": 89.99,
      "y": 70.595
    },
    "promotorias": [
      {
        "entrancia": "2",
        "cargo": "Promotor de Justica"
      }
    ]
  },
  "Ibimirim": {
    "coordenadas": {
      "x": 66.992,
      "y": 71.203
    },
    "promotorias": [
      {
        "entrancia": "1",
        "cargo": "Promotor de Justica"
      }
    ]
  },
  "Venturosa": {
    "coordenadas": {
      "x": 82.129,
      "y": 72.904
    },
    "promotorias": [
      {
        "entrancia": "1",
        "cargo": "Promotor de Justica"
      }
    ]
  },
  "Ibirajuba": {
    "coordenadas": {
      "x": 94.873,
      "y": 72.783
    },
    "promotorias": []
  },
  "Gameleira": {
    "coordenadas": {
      "x": 109.375,
      "y": 73.026
    },
    "promotorias": [
      {
        "entrancia": "1",
        "cargo": "Promotor de Justica"
      }
    ]
  },
  "Sirinhaem": {
    "coordenadas": {
      "x": 114.404,
      "y": 73.39
    },
    "promotorias": [
      {
        "entrancia": "1",
        "cargo": "Promotor de Justica"
      }
    ]
  },
  "Floresta": {
    "coordenadas": {
      "x": 51.123,
      "y": 73.998
    },
    "promotorias": [
      {
        "entrancia": "1",
        "cargo": "1. Promotor de Justica"
      }
    ]
  },
  "Oroco": {
    "coordenadas": {
      "x": 32.227,
      "y": 74.241
    },
    "promotorias": [
      {
        "entrancia": "1",
        "cargo": "Promotor de Justica"
      }
    ]
  },
  "Cupira": {
    "coordenadas": {
      "x": 99.121,
      "y": 74.605
    },
    "promotorias": [
      {
        "entrancia": "1",
        "cargo": "Promotor de Justica"
      }
    ]
  },
  "Buique": {
    "coordenadas": {
      "x": 76.904,
      "y": 74.727
    },
    "promotorias": [
      {
        "entrancia": "1",
        "cargo": "2. Promotor de Justica"
      },
      {
        "entrancia": "1",
        "cargo": "1. Promotor de Justica"
      }
    ]
  },
  "Belem De Maria": {
    "coordenadas": {
      "x": 101.221,
      "y": 74.848
    },
    "promotorias": []
  },
  "Joaquim Nabuco": {
    "coordenadas": {
      "x": 106.689,
      "y": 74.97
    },
    "promotorias": []
  },
  "Lajedo": {
    "coordenadas": {
      "x": 92.139,
      "y": 76.428
    },
    "promotorias": [
      {
        "entrancia": "1",
        "cargo": "Promotor de Justica"
      }
    ]
  },
  "Lagoa Dos Gatos": {
    "coordenadas": {
      "x": 99.902,
      "y": 76.549
    },
    "promotorias": [
      {
        "entrancia": "1",
        "cargo": "Promotor de Justica"
      }
    ]
  },
  "Rio Formoso": {
    "coordenadas": {
      "x": 113.672,
      "y": 76.549
    },
    "promotorias": [
      {
        "entrancia": "1",
        "cargo": "Promotor de Justica"
      }
    ]
  },
  "Panelas": {
    "coordenadas": {
      "x": 97.949,
      "y": 76.671
    },
    "promotorias": [
      {
        "entrancia": "2",
        "cargo": "Promotor de Justica"
      }
    ]
  },
  "Catende": {
    "coordenadas": {
      "x": 103.613,
      "y": 77.278
    },
    "promotorias": [
      {
        "entrancia": "2",
        "cargo": "1. Promotor de Justica"
      }
    ]
  },
  "Palmares": {
    "coordenadas": {
      "x": 105.664,
      "y": 77.643
    },
    "promotorias": [
      {
        "entrancia": "2",
        "cargo": "1. Promotor de Justica Civel"
      },
      {
        "entrancia": "2",
        "cargo": "2. Promotor de Justica Civel"
      },
      {
        "entrancia": "2",
        "cargo": "3. Promotor de Justica Civel"
      },
      {
        "entrancia": "2",
        "cargo": "2. Promotor de Justica Criminal"
      },
      {
        "entrancia": "2",
        "cargo": "1. Promotor de Justica Criminal"
      }
    ]
  },
  "Agua Preta": {
    "coordenadas": {
      "x": 106.836,
      "y": 78.736
    },
    "promotorias": [
      {
        "entrancia": "2",
        "cargo": "1. Promotor de Justica"
      },
      {
        "entrancia": "2",
        "cargo": "2. Promotor de Justica"
      }
    ]
  },
  "Jupi": {
    "coordenadas": {
      "x": 90.625,
      "y": 78.858
    },
    "promotorias": [
      {
        "entrancia": "1",
        "cargo": "Promotor de Justica"
      }
    ]
  },
  "Jucati": {
    "coordenadas": {
      "x": 89.404,
      "y": 79.101
    },
    "promotorias": []
  },
  "Jurema": {
    "coordenadas": {
      "x": 95.557,
      "y": 79.222
    },
    "promotorias": [
      {
        "entrancia": "1",
        "cargo": "Promotor de Justica"
      }
    ]
  },
  "Itacuruba": {
    "coordenadas": {
      "x": 49.023,
      "y": 79.465
    },
    "promotorias": []
  },
  "Jaqueira": {
    "coordenadas": {
      "x": 101.904,
      "y": 79.587
    },
    "promotorias": []
  },
  "Calçado": {
    "coordenadas": {
      "x": 91.992,
      "y": 79.83
    },
    "promotorias": []
  },
  "Capoeiras": {
    "coordenadas": {
      "x": 86.621,
      "y": 79.951
    },
    "promotorias": [
      {
        "entrancia": "1",
        "cargo": "Promotor de Justica"
      }
    ]
  },
  "Tupanatinga": {
    "coordenadas": {
      "x": 73.535,
      "y": 80.559
    },
    "promotorias": []
  },
  "Belem De Sao Francisco": {
    "coordenadas": {
      "x": 43.945,
      "y": 80.68
    },
    "promotorias": []
  },
  "Tamandare": {
    "coordenadas": {
      "x": 114.551,
      "y": 80.923
    },
    "promotorias": [
      {
        "entrancia": "1",
        "cargo": "Promotor de Justica"
      }
    ]
  },
  "Caetes": {
    "coordenadas": {
      "x": 86.67,
      "y": 82.139
    },
    "promotorias": [
      {
        "entrancia": "1",
        "cargo": "Promotor de Justica"
      }
    ]
  },
  "Santa Maria Da Boa Vista": {
    "coordenadas": {
      "x": 28.174,
      "y": 82.868
    },
    "promotorias": [
      {
        "entrancia": "1",
        "cargo": "Promotor de Justica"
      }
    ]
  },
  "Maraial": {
    "coordenadas": {
      "x": 101.66,
      "y": 82.746
    },
    "promotorias": [
      {
        "entrancia": "1",
        "cargo": "Promotor de Justica"
      }
    ]
  },
  "Xexeu": {
    "coordenadas": {
      "x": 104.785,
      "y": 83.354
    },
    "promotorias": []
  },
  "Quipapa": {
    "coordenadas": {
      "x": 97.9,
      "y": 83.597
    },
    "promotorias": [
      {
        "entrancia": "1",
        "cargo": "Promotor de Justica"
      }
    ]
  },
  "Sao Benedito Do Sul": {
    "coordenadas": {
      "x": 99.219,
      "y": 83.718
    },
    "promotorias": []
  },
  "Barreiros": {
    "coordenadas": {
      "x": 113.086,
      "y": 83.718
    },
    "promotorias": [
      {
        "entrancia": "2",
        "cargo": "Promotor de Justica"
      }
    ]
  },
  "Sao Joao": {
    "coordenadas": {
      "x": 91.455,
      "y": 86.391
    },
    "promotorias": [
      {
        "entrancia": "1",
        "cargo": "Promotor de Justica"
      }
    ]
  },
  "Canhotinho": {
    "coordenadas": {
      "x": 94.531,
      "y": 86.513
    },
    "promotorias": [
      {
        "entrancia": "2",
        "cargo": "Promotor de Justica"
      }
    ]
  },
  "Garanhuns": {
    "coordenadas": {
      "x": 89.062,
      "y": 86.756
    },
    "promotorias": [
      {
        "entrancia": "2",
        "cargo": "1. Promotor de Justica Civel"
      },
      {
        "entrancia": "2",
        "cargo": "1. Promotor de Justica Criminal "
      },
      {
        "entrancia": "2",
        "cargo": "1. Promotor de Justica de Defesa da Cidadania"
      },
      {
        "entrancia": "2",
        "cargo": "2. Promotor de Justica Civel"
      },
      {
        "entrancia": "2",
        "cargo": "2. Promotor de Justica Criminal "
      },
      {
        "entrancia": "2",
        "cargo": "2. Promotor de Justica de Defesa da Cidadania"
      },
      {
        "entrancia": "2",
        "cargo": "3. Promotor de Justica de Defesa da Cidadania de Garanhuns"
      },
      {
        "entrancia": "2",
        "cargo": "3. Promotor de Justica Criminal "
      },
      {
        "entrancia": "2",
        "cargo": "3. Promotor de Justica Civel"
      },
      {
        "entrancia": "2",
        "cargo": "4. Promotor de Justica Criminal "
      },
      {
        "entrancia": "2",
        "cargo": "5. Promotor de Justica Criminal"
      },
      {
        "entrancia": "2",
        "cargo": "6. Promotor de Justica Criminal"
      }
    ]
  },
  "Angelim": {
    "coordenadas": {
      "x": 92.822,
      "y": 86.877
    },
    "promotorias": []
  },
  "Sao Jose Da Coroa Grande": {
    "coordenadas": {
      "x": 113.721,
      "y": 86.999
    },
    "promotorias": [
      {
        "entrancia": "1",
        "cargo": "Promotor de Justica"
      }
    ]
  },
  "Inaja": {
    "coordenadas": {
      "x": 64.551,
      "y": 87.485
    },
    "promotorias": [
      {
        "entrancia": "1",
        "cargo": "Promotor de Justica"
      }
    ]
  },
  "Paranatama": {
    "coordenadas": {
      "x": 86.182,
      "y": 88.335
    },
    "promotorias": []
  },
  "Itaiba": {
    "coordenadas": {
      "x": 72.217,
      "y": 89.55
    },
    "promotorias": [
      {
        "entrancia": "1",
        "cargo": "Promotor de Justica"
      }
    ]
  },
  "Manari": {
    "coordenadas": {
      "x": 68.311,
      "y": 90.522
    },
    "promotorias": []
  },
  "Saloa": {
    "coordenadas": {
      "x": 85.449,
      "y": 90.765
    },
    "promotorias": [
      {
        "entrancia": "1",
        "cargo": "Promotor de Justica"
      }
    ]
  },
  "Petrolandia": {
    "coordenadas": {
      "x": 57.52,
      "y": 90.887
    },
    "promotorias": [
      {
        "entrancia": "1",
        "cargo": "2. Promotor de Justica"
      },
      {
        "entrancia": "1",
        "cargo": "1. Promotor de Justica"
      }
    ]
  },
  "Lagoa Grande": {
    "coordenadas": {
      "x": 19.922,
      "y": 91.252
    },
    "promotorias": [
      {
        "entrancia": "1",
        "cargo": "Promotor de Justica"
      }
    ]
  },
  "Palmerina": {
    "coordenadas": {
      "x": 92.236,
      "y": 92.588
    },
    "promotorias": []
  },
  "Brejao": {
    "coordenadas": {
      "x": 87.744,
      "y": 93.439
    },
    "promotorias": []
  },
  "Iati": {
    "coordenadas": {
      "x": 82.617,
      "y": 94.046
    },
    "promotorias": [
      {
        "entrancia": "1",
        "cargo": "Promotor de Justica"
      }
    ]
  },
  "Terezinha": {
    "coordenadas": {
      "x": 86.67,
      "y": 94.654
    },
    "promotorias": []
  },
  "Tacaratu": {
    "coordenadas": {
      "x": 58.838,
      "y": 96.476
    },
    "promotorias": []
  },
  "Aguas Belas": {
    "coordenadas": {
      "x": 77.588,
      "y": 97.084
    },
    "promotorias": [
      {
        "entrancia": "1",
        "cargo": "Promotor de Justica"
      }
    ]
  },
  "Correntes": {
    "coordenadas": {
      "x": 92.188,
      "y": 97.57
    },
    "promotorias": [
      {
        "entrancia": "1",
        "cargo": "Promotor de Justica"
      }
    ]
  },
  "Lagoa Do Ouro": {
    "coordenadas": {
      "x": 89.746,
      "y": 97.813
    },
    "promotorias": []
  },
  "Jatoba": {
    "coordenadas": {
      "x": 56.787,
      "y": 99.878
    },
    "promotorias": []
  },
  "Bom Conselho": {
    "coordenadas": {
      "x": 85.596,
      "y": 99.757
    },
    "promotorias": [
      {
        "entrancia": "2",
        "cargo": "Promotor de Justica"
      }
    ]
  },
  "Petrolina": {
    "coordenadas": {
      "x": 15.82,
      "y": 109.721
    },
    "promotorias": [
      {
        "entrancia": "3",
        "cargo": "1. Promotor de Justica Civel"
      },
      {
        "entrancia": "3",
        "cargo": "1. Promotor de Justica Criminal"
      },
      {
        "entrancia": "3",
        "cargo": "1. Promotor de Justica de Defesa da Cidadania"
      },
      {
        "entrancia": "3",
        "cargo": "2. Promotor de Justica Civel"
      },
      {
        "entrancia": "3",
        "cargo": "2. Promotor de Justica Criminal"
      },
      {
        "entrancia": "3",
        "cargo": "2. Promotor de Justica de Defesa da Cidadania"
      },
      {
        "entrancia": "3",
        "cargo": "3. Promotor de Justica Civel"
      },
      {
        "entrancia": "3",
        "cargo": "3. Promotor de Justica Criminal"
      },
      {
        "entrancia": "3",
        "cargo": "3. Promotor de Justica de Defesa da Cidadania"
      },
      {
        "entrancia": "3",
        "cargo": "4. Promotor de Justica Criminal"
      },
      {
        "entrancia": "3",
        "cargo": "4. Promotor de Justica de Defesa da Cidadania"
      },
      {
        "entrancia": "3",
        "cargo": "5. Promotor de Justica Criminal"
      },
      {
        "entrancia": "3",
        "cargo": "5. Promotor de Justica de Defesa da Cidadania"
      },
      {
        "entrancia": "3",
        "cargo": "6. Promotor de Justica Criminal"
      },
      {
        "entrancia": "3",
        "cargo": "7. Promotor de Justica Criminal"
      },
      {
        "entrancia": "3",
        "cargo": "8. Promotor de Justica Criminal"
      },
      {
        "entrancia": "3",
        "cargo": "9. Promotor de Justica Criminal"
      },
      {
        "entrancia": "3",
        "cargo": "10. Promotor de Justica Criminal"
      }
    ]
  }
};
    }

    getFallbackData() {
        // Dados básicos de fallback
        return {
            "Recife": {
                "coordenadas": { "x": 118.652, "y": 48.965 },
                "promotorias": [
                    { "entrancia": "3", "cargo": "Promotor de Justica Civel" }
                ]
            },
            "Caruaru": {
                "coordenadas": { "x": 98.438, "y": 59.684 },
                "promotorias": [
                    { "entrancia": "2", "cargo": "Promotor de Justica" }
                ]
            }
        };
    }

    getMunicipioData(municipio) {
        return this.municipiosData ? this.municipiosData[municipio] : null;
    }

    getAllMunicipios() {
        return this.municipiosData ? Object.keys(this.municipiosData) : [];
    }

    getStats() {
        
        const municipios = Object.keys(this.municipiosData).length;
        const promotorias = Object.values(this.municipiosData)
            .reduce((total, municipio) => total + municipio.promotorias.length, 0);
        
        return { municipios, promotorias };
    }
}

// Instância global compatível com versão original
window.dataLoader = new DataLoaderOriginalCompleto();