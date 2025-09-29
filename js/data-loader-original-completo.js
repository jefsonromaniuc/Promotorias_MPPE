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
      "x": 59.687,
      "y": 13.609
    },
    "promotorias": []
  },
  "Itapetim": {
    "coordenadas": {
      "x": 61.133,
      "y": 14.386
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
      "x": 56.875,
      "y": 14.678
    },
    "promotorias": []
  },
  "Itambe": {
    "coordenadas": {
      "x": 91.718,
      "y": 15.942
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
      "x": 89.102,
      "y": 16.136
    },
    "promotorias": []
  },
  "Ferreiros": {
    "coordenadas": {
      "x": 89.531,
      "y": 17.302
    },
    "promotorias": []
  },
  "Sao Jose Do Egito": {
    "coordenadas": {
      "x": 59.883,
      "y": 17.983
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
      "x": 24.023,
      "y": 19.150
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
      "x": 88.594,
      "y": 19.344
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
      "x": 86.718,
      "y": 21.094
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
      "x": 93.203,
      "y": 21.288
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
      "x": 12.734,
      "y": 21.677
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
      "x": 56.016,
      "y": 22.066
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
      "x": 91.718,
      "y": 22.260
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
      "x": 54.453,
      "y": 22.454
    },
    "promotorias": []
  },
  "Sao Vicente Ferrer": {
    "coordenadas": {
      "x": 86.133,
      "y": 22.454
    },
    "promotorias": []
  },
  "Alianca": {
    "coordenadas": {
      "x": 89.883,
      "y": 22.843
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
      "x": 26.641,
      "y": 23.426
    },
    "promotorias": []
  },
  "Tuparetama": {
    "coordenadas": {
      "x": 59.297,
      "y": 23.426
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
      "x": 17.851,
      "y": 24.302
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
      "x": 88.554,
      "y": 24.885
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
      "x": 91.797,
      "y": 24.982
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
      "x": 57.226,
      "y": 25.759
    },
    "promotorias": []
  },
  "Machados": {
    "coordenadas": {
      "x": 85.664,
      "y": 25.857
    },
    "promotorias": []
  },
  "Quixaba": {
    "coordenadas": {
      "x": 51.523,
      "y": 26.634
    },
    "promotorias": []
  },
  "Cedro": {
    "coordenadas": {
      "x": 31.250,
      "y": 26.926
    },
    "promotorias": []
  },
  "Granito": {
    "coordenadas": {
      "x": 25.390,
      "y": 27.023
    },
    "promotorias": []
  },
  "Buenos Aires": {
    "coordenadas": {
      "x": 88.477,
      "y": 27.314
    },
    "promotorias": []
  },
  "Afogados Da Ingazeira": {
    "coordenadas": {
      "x": 54.649,
      "y": 27.898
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
      "x": 82.617,
      "y": 27.898
    },
    "promotorias": []
  },
  "Orobo": {
    "coordenadas": {
      "x": 84.336,
      "y": 27.995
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
      "x": 95.664,
      "y": 28.092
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
      "x": 89.883,
      "y": 28.190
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
      "x": 16.133,
      "y": 28.578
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
      "x": 94.649,
      "y": 28.870
    },
    "promotorias": []
  },
  "Vertente Do Lerio": {
    "coordenadas": {
      "x": 80.742,
      "y": 28.967
    },
    "promotorias": []
  },
  "Bodoco": {
    "coordenadas": {
      "x": 20.938,
      "y": 29.162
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
      "x": 91.953,
      "y": 29.454
    },
    "promotorias": []
  },
  "Carnaiba": {
    "coordenadas": {
      "x": 52.266,
      "y": 29.745
    },
    "promotorias": []
  },
  "Bom Jardim": {
    "coordenadas": {
      "x": 84.687,
      "y": 29.939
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
      "x": 89.766,
      "y": 30.134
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
      "x": 47.070,
      "y": 30.522
    },
    "promotorias": []
  },
  "Igarassu": {
    "coordenadas": {
      "x": 94.570,
      "y": 31.106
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
      "x": 56.484,
      "y": 31.203
    },
    "promotorias": []
  },
  "Triunfo": {
    "coordenadas": {
      "x": 47.813,
      "y": 31.398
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
      "x": 80.039,
      "y": 31.398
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
      "x": 89.453,
      "y": 31.689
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
      "x": 88.633,
      "y": 31.786
    },
    "promotorias": []
  },
  "Surubim": {
    "coordenadas": {
      "x": 82.187,
      "y": 31.786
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
      "x": 38.164,
      "y": 31.981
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
      "x": 49.649,
      "y": 32.078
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
      "x": 84.649,
      "y": 32.466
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
      "x": 86.718,
      "y": 32.661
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
      "x": 18.789,
      "y": 32.855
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
  "Taquaritinga Do Norte": {
    "coordenadas": {
      "x": 77.890,
      "y": 33.438
    },
    "promotorias": [
      {
        "entrancia": "1",
        "cargo": "Promotor de Justica"
      }
    ]
  },
  "Vertentes": {
    "coordenadas": {
      "x": 78.867,
      "y": 33.633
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
      "x": 94.610,
      "y": 33.633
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
      "x": 90.625,
      "y": 33.730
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
      "x": 35.039,
      "y": 34.410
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
      "x": 83.711,
      "y": 34.508
    },
    "promotorias": []
  },
  "Lagoa De Itaenga": {
    "coordenadas": {
      "x": 88.906,
      "y": 34.605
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
      "x": 95.078,
      "y": 34.799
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
      "x": 47.070,
      "y": 34.897
    },
    "promotorias": []
  },
  "Serrita": {
    "coordenadas": {
      "x": 30.274,
      "y": 34.994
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
      "x": 79.844,
      "y": 35.091
    },
    "promotorias": []
  },
  "Santa Cruz Do Capibaribe": {
    "coordenadas": {
      "x": 75.469,
      "y": 35.382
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
      "x": 87.578,
      "y": 35.382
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
      "x": 71.289,
      "y": 36.452
    },
    "promotorias": []
  },
  "Serra Talhada": {
    "coordenadas": {
      "x": 45.000,
      "y": 36.646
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
      "x": 84.687,
      "y": 37.133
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
      "x": 90.000,
      "y": 37.327
    },
    "promotorias": []
  },
  "Toritama": {
    "coordenadas": {
      "x": 77.617,
      "y": 37.522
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
      "x": 88.906,
      "y": 37.522
    },
    "promotorias": []
  },
  "Sao Lourenco Da Mata": {
    "coordenadas": {
      "x": 92.774,
      "y": 37.618
    },
    "promotorias": []
  },
  "Cumaru": {
    "coordenadas": {
      "x": 82.969,
      "y": 37.618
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
      "x": 95.274,
      "y": 37.716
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
      "x": 93.359,
      "y": 38.007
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
      "x": 94.922,
      "y": 39.174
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
      "x": 59.961,
      "y": 39.757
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
      "x": 32.813,
      "y": 39.854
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
      "x": 26.133,
      "y": 40.340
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
      "x": 54.492,
      "y": 40.340
    },
    "promotorias": []
  },
  "Moreno": {
    "coordenadas": {
      "x": 91.914,
      "y": 41.215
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
      "x": 38.438,
      "y": 41.604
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
      "x": 88.789,
      "y": 41.895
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
      "x": 80.508,
      "y": 42.284
    },
    "promotorias": []
  },
  "Pombos": {
    "coordenadas": {
      "x": 87.383,
      "y": 42.382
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
      "x": 73.047,
      "y": 42.770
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
      "x": 94.336,
      "y": 42.867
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
      "x": 11.133,
      "y": 43.354
    },
    "promotorias": []
  },
  "Poçao": {
    "coordenadas": {
      "x": 68.125,
      "y": 44.131
    },
    "promotorias": []
  },
  "Gravata": {
    "coordenadas": {
      "x": 84.805,
      "y": 45.006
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
      "x": 28.946,
      "y": 45.201
    },
    "promotorias": []
  },
  "Bezerros": {
    "coordenadas": {
      "x": 81.523,
      "y": 45.784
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
      "x": 14.961,
      "y": 46.075
    },
    "promotorias": []
  },
  "Cha Grande": {
    "coordenadas": {
      "x": 86.446,
      "y": 45.978
    },
    "promotorias": []
  },
  "Betânia": {
    "coordenadas": {
      "x": 48.750,
      "y": 47.047
    },
    "promotorias": []
  },
  "Cabo De Santo Agostinho": {
    "coordenadas": {
      "x": 92.774,
      "y": 47.534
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
      "x": 78.946,
      "y": 47.728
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
      "x": 74.141,
      "y": 48.602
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
      "x": 38.282,
      "y": 48.797
    },
    "promotorias": []
  },
  "Sao Caitano": {
    "coordenadas": {
      "x": 76.406,
      "y": 49.186
    },
    "promotorias": []
  },
  "Belo Jardim": {
    "coordenadas": {
      "x": 72.266,
      "y": 49.283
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
      "x": 82.969,
      "y": 49.283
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
      "x": 87.851,
      "y": 49.283
    },
    "promotorias": []
  },
  "Pesqueira": {
    "coordenadas": {
      "x": 68.282,
      "y": 50.352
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
      "x": 81.953,
      "y": 50.255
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
      "x": 89.883,
      "y": 50.352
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
      "x": 70.156,
      "y": 50.450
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
      "x": 86.562,
      "y": 50.936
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
      "x": 92.266,
      "y": 51.616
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
      "x": 63.047,
      "y": 52.394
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
      "x": 83.477,
      "y": 52.588
    },
    "promotorias": []
  },
  "Sao Joaquim Do Monte": {
    "coordenadas": {
      "x": 81.406,
      "y": 52.977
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
      "x": 8.789,
      "y": 53.366
    },
    "promotorias": []
  },
  "Agrestina": {
    "coordenadas": {
      "x": 79.297,
      "y": 54.046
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
      "x": 67.110,
      "y": 54.241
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
      "x": 82.500,
      "y": 54.532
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
      "x": 85.313,
      "y": 54.532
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
      "x": 75.000,
      "y": 55.018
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
      "x": 77.578,
      "y": 55.018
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
      "x": 30.117,
      "y": 55.407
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
      "x": 64.766,
      "y": 55.310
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
      "x": 87.774,
      "y": 55.796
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
      "x": 5.234,
      "y": 55.893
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
      "x": 71.992,
      "y": 56.476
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
      "x": 53.594,
      "y": 56.962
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
      "x": 65.703,
      "y": 58.323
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
      "x": 75.898,
      "y": 58.226
    },
    "promotorias": []
  },
  "Gameleira": {
    "coordenadas": {
      "x": 87.500,
      "y": 58.421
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
      "x": 91.523,
      "y": 58.712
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
      "x": 40.898,
      "y": 59.198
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
  "Oroco": {
    "coordenadas": {
      "x": 25.782,
      "y": 59.393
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
      "x": 79.297,
      "y": 59.684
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
      "x": 61.523,
      "y": 59.782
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
      "x": 80.977,
      "y": 59.878
    },
    "promotorias": []
  },
  "Joaquim Nabuco": {
    "coordenadas": {
      "x": 85.351,
      "y": 59.976
    },
    "promotorias": []
  },
  "Lajedo": {
    "coordenadas": {
      "x": 73.711,
      "y": 61.142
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
      "x": 79.922,
      "y": 61.239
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
      "x": 90.938,
      "y": 61.239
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
      "x": 78.359,
      "y": 61.337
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
      "x": 82.890,
      "y": 61.822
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
      "x": 84.531,
      "y": 62.114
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
      "x": 85.469,
      "y": 62.989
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
      "x": 72.500,
      "y": 63.086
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
      "x": 71.523,
      "y": 63.281
    },
    "promotorias": []
  },
  "Jurema": {
    "coordenadas": {
      "x": 76.446,
      "y": 63.378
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
      "x": 39.218,
      "y": 63.572
    },
    "promotorias": []
  },
  "Jaqueira": {
    "coordenadas": {
      "x": 81.523,
      "y": 63.670
    },
    "promotorias": []
  },
  "Calçado": {
    "coordenadas": {
      "x": 73.594,
      "y": 63.864
    },
    "promotorias": []
  },
  "Capoeiras": {
    "coordenadas": {
      "x": 69.297,
      "y": 63.961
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
      "x": 58.828,
      "y": 64.447
    },
    "promotorias": []
  },
  "Belem De Sao Francisco": {
    "coordenadas": {
      "x": 35.156,
      "y": 64.544
    },
    "promotorias": []
  },
  "Tamandare": {
    "coordenadas": {
      "x": 91.641,
      "y": 64.738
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
      "x": 69.336,
      "y": 65.711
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
      "x": 22.539,
      "y": 66.294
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
      "x": 81.328,
      "y": 66.197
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
      "x": 83.828,
      "y": 66.683
    },
    "promotorias": []
  },
  "Quipapa": {
    "coordenadas": {
      "x": 78.320,
      "y": 66.878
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
      "x": 79.375,
      "y": 66.974
    },
    "promotorias": []
  },
  "Barreiros": {
    "coordenadas": {
      "x": 90.469,
      "y": 66.974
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
      "x": 73.164,
      "y": 69.113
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
      "x": 75.625,
      "y": 69.210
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
      "x": 71.250,
      "y": 69.405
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
      "x": 74.258,
      "y": 69.502
    },
    "promotorias": []
  },
  "Sao Jose Da Coroa Grande": {
    "coordenadas": {
      "x": 90.977,
      "y": 69.599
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
      "x": 51.641,
      "y": 69.988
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
      "x": 68.946,
      "y": 70.668
    },
    "promotorias": []
  },
  "Itaiba": {
    "coordenadas": {
      "x": 57.774,
      "y": 71.640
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
      "x": 54.649,
      "y": 72.418
    },
    "promotorias": []
  },
  "Saloa": {
    "coordenadas": {
      "x": 68.359,
      "y": 72.612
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
      "x": 46.016,
      "y": 72.710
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
      "x": 15.938,
      "y": 73.002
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
      "x": 73.789,
      "y": 74.070
    },
    "promotorias": []
  },
  "Brejao": {
    "coordenadas": {
      "x": 70.195,
      "y": 74.751
    },
    "promotorias": []
  },
  "Iati": {
    "coordenadas": {
      "x": 66.094,
      "y": 75.237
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
      "x": 69.336,
      "y": 75.723
    },
    "promotorias": []
  },
  "Tacaratu": {
    "coordenadas": {
      "x": 47.070,
      "y": 77.181
    },
    "promotorias": []
  },
  "Aguas Belas": {
    "coordenadas": {
      "x": 62.070,
      "y": 77.667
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
      "x": 73.750,
      "y": 78.056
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
      "x": 71.797,
      "y": 78.250
    },
    "promotorias": []
  },
  "Jatoba": {
    "coordenadas": {
      "x": 45.430,
      "y": 79.902
    },
    "promotorias": []
  },
  "Bom Conselho": {
    "coordenadas": {
      "x": 68.477,
      "y": 79.806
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
      "x": 12.656,
      "y": 87.777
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
                "coordenadas": {
      "x": 94.922,
      "y": 39.172
    },
                "promotorias": [
                    { "entrancia": "3", "cargo": "Promotor de Justica Civel" }
                ]
            },
            "Caruaru": {
                "coordenadas": {
      "x": 78.750,
      "y": 47.747
    },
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