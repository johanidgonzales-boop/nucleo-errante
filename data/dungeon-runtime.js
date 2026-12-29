/* Generated from data/dungeon-project.json by the Núcleo Errante Dungeon Editor. */
window.NUCLEO_DUNGEON_RUNTIME = {
  "schemaVersion": 1,
  "project": {
    "id": "nucleo-errante-main-dungeon",
    "name": "Núcleo Errante — Gran Árbol",
    "version": "0.7",
    "description": "Proyecto inicial del mapa. Las coordenadas usan salas de 960×540 unidades."
  },
  "settings": {
    "roomWidth": 960,
    "roomHeight": 540,
    "gridSize": 32,
    "mainRouteAxis": "horizontal",
    "mapOrigin": {
      "x": 0,
      "y": 0
    }
  },
  "mainRouteRooms": [
    {
      "id": "umbral-de-piedra",
      "name": "UMBRAL DE PIEDRA",
      "subtitle": "La primera señal",
      "kind": "combat",
      "enemies": [
        "base",
        "base",
        "base"
      ],
      "waves": 3,
      "color": "#203340",
      "mapPosition": {
        "x": 0,
        "y": 0
      },
      "worldPosition": {
        "x": 0,
        "y": 0
      },
      "size": {
        "w": 960,
        "h": 540
      },
      "props": [],
      "tiles": [],
      "enemyPlacements": []
    },
    {
      "id": "tunel-01",
      "name": "TÚNEL DE RAÍCES",
      "subtitle": "Un paso estrecho entre cámaras",
      "kind": "tunnel",
      "enemies": [],
      "waves": 1,
      "color": "#17232d",
      "mapPosition": {
        "x": 1,
        "y": 0
      },
      "worldPosition": {
        "x": 960,
        "y": 0
      },
      "size": {
        "w": 960,
        "h": 540
      },
      "props": [],
      "tiles": [],
      "enemyPlacements": []
    },
    {
      "id": "galeria-ignea",
      "name": "GALERÍA ÍGNEA",
      "subtitle": "El calor no es natural",
      "kind": "combat",
      "enemies": [
        "base",
        "lava",
        "lava"
      ],
      "waves": 3,
      "color": "#3a2c2a",
      "mapPosition": {
        "x": 2,
        "y": 0
      },
      "worldPosition": {
        "x": 1920,
        "y": 0
      },
      "size": {
        "w": 960,
        "h": 540
      },
      "props": [
        {
          "type": "hiddenDoor",
          "id": "hidden-manto-door",
          "position": {
            "x": 480,
            "y": 0
          },
          "requiredHits": 7,
          "alwaysExists": true,
          "visibleWhenOpen": true
        }
      ],
      "tiles": [],
      "enemyPlacements": []
    },
    {
      "id": "tunel-02",
      "name": "TÚNEL DE RAÍCES",
      "subtitle": "Un paso estrecho entre cámaras",
      "kind": "tunnel",
      "enemies": [],
      "waves": 1,
      "color": "#17232d",
      "mapPosition": {
        "x": 3,
        "y": 0
      },
      "worldPosition": {
        "x": 2880,
        "y": 0
      },
      "size": {
        "w": 960,
        "h": 540
      },
      "props": [],
      "tiles": [],
      "enemyPlacements": []
    },
    {
      "id": "jardin-corroido",
      "name": "JARDÍN CORROÍDO",
      "subtitle": "Algo ha contaminado el lugar",
      "kind": "combat",
      "enemies": [
        "acid",
        "acid",
        "lava",
        "base"
      ],
      "waves": 3,
      "color": "#24372e",
      "mapPosition": {
        "x": 4,
        "y": 0
      },
      "worldPosition": {
        "x": 3840,
        "y": 0
      },
      "size": {
        "w": 960,
        "h": 540
      },
      "props": [],
      "tiles": [],
      "enemyPlacements": []
    },
    {
      "id": "tunel-03",
      "name": "TÚNEL DE RAÍCES",
      "subtitle": "Un paso estrecho entre cámaras",
      "kind": "tunnel",
      "enemies": [],
      "waves": 1,
      "color": "#17232d",
      "mapPosition": {
        "x": 5,
        "y": 0
      },
      "worldPosition": {
        "x": 4800,
        "y": 0
      },
      "size": {
        "w": 960,
        "h": 540
      },
      "props": [],
      "tiles": [],
      "enemyPlacements": []
    },
    {
      "id": "camara-del-guardian",
      "name": "CÁMARA DEL GUARDIÁN",
      "subtitle": "Una presencia bloquea el paso",
      "kind": "boss",
      "enemies": [
        "boss"
      ],
      "waves": 1,
      "color": "#29283f",
      "mapPosition": {
        "x": 6,
        "y": 0
      },
      "worldPosition": {
        "x": 5760,
        "y": 0
      },
      "size": {
        "w": 960,
        "h": 540
      },
      "props": [],
      "tiles": [],
      "enemyPlacements": []
    },
    {
      "id": "tunel-04",
      "name": "TÚNEL DE RAÍCES",
      "subtitle": "Un paso estrecho entre cámaras",
      "kind": "tunnel",
      "enemies": [],
      "waves": 1,
      "color": "#17232d",
      "mapPosition": {
        "x": 7,
        "y": 0
      },
      "worldPosition": {
        "x": 6720,
        "y": 0
      },
      "size": {
        "w": 960,
        "h": 540
      },
      "props": [],
      "tiles": [],
      "enemyPlacements": []
    },
    {
      "id": "fuente-del-reposo",
      "name": "FUENTE DEL REPOSO",
      "subtitle": "Un remanso entre las raíces",
      "kind": "fountain",
      "enemies": [],
      "waves": 1,
      "color": "#172e43",
      "mapPosition": {
        "x": 8,
        "y": 0
      },
      "worldPosition": {
        "x": 7680,
        "y": 0
      },
      "size": {
        "w": 960,
        "h": 540
      },
      "props": [
        {
          "type": "fountain",
          "id": "fountain-elder",
          "position": {
            "x": 480,
            "y": 346
          }
        },
        {
          "type": "npc",
          "id": "slime-agua-anciano",
          "position": {
            "x": 480,
            "y": 346
          },
          "dialogueId": "elder"
        }
      ],
      "tiles": [],
      "enemyPlacements": []
    },
    {
      "id": "tunel-05",
      "name": "TÚNEL DE RAÍCES",
      "subtitle": "Un paso estrecho entre cámaras",
      "kind": "tunnel",
      "enemies": [],
      "waves": 1,
      "color": "#17232d",
      "mapPosition": {
        "x": 9,
        "y": 0
      },
      "worldPosition": {
        "x": 8640,
        "y": 0
      },
      "size": {
        "w": 960,
        "h": 540
      },
      "props": [],
      "tiles": [],
      "enemyPlacements": []
    },
    {
      "id": "camara-de-los-ecos",
      "name": "CÁMARA DE LOS ECOS",
      "subtitle": "Una colonia ocupa las raíces",
      "kind": "combat",
      "enemies": [
        "base",
        "base",
        "base",
        "base",
        "base"
      ],
      "waves": 3,
      "color": "#243647",
      "mapPosition": {
        "x": 10,
        "y": 0
      },
      "worldPosition": {
        "x": 9600,
        "y": 0
      },
      "size": {
        "w": 960,
        "h": 540
      },
      "props": [],
      "tiles": [],
      "enemyPlacements": []
    },
    {
      "id": "tunel-06",
      "name": "TÚNEL DE RAÍCES",
      "subtitle": "Un paso estrecho entre cámaras",
      "kind": "tunnel",
      "enemies": [],
      "waves": 1,
      "color": "#17232d",
      "mapPosition": {
        "x": 11,
        "y": 0
      },
      "worldPosition": {
        "x": 10560,
        "y": 0
      },
      "size": {
        "w": 960,
        "h": 540
      },
      "props": [],
      "tiles": [],
      "enemyPlacements": []
    },
    {
      "id": "galeria-de-brasa",
      "name": "GALERÍA DE BRASA",
      "subtitle": "El calor se extiende entre las raíces",
      "kind": "combat",
      "enemies": [
        "base",
        "base",
        "lava",
        "lava",
        "lava"
      ],
      "waves": 3,
      "color": "#3b2a2a",
      "mapPosition": {
        "x": 12,
        "y": 0
      },
      "worldPosition": {
        "x": 11520,
        "y": 0
      },
      "size": {
        "w": 960,
        "h": 540
      },
      "props": [],
      "tiles": [],
      "enemyPlacements": []
    },
    {
      "id": "tunel-07",
      "name": "TÚNEL DE RAÍCES",
      "subtitle": "Un paso estrecho entre cámaras",
      "kind": "tunnel",
      "enemies": [],
      "waves": 1,
      "color": "#17232d",
      "mapPosition": {
        "x": 13,
        "y": 0
      },
      "worldPosition": {
        "x": 12480,
        "y": 0
      },
      "size": {
        "w": 960,
        "h": 540
      },
      "props": [],
      "tiles": [],
      "enemyPlacements": []
    },
    {
      "id": "fosa-verdinegra",
      "name": "FOSA VERDINEGRA",
      "subtitle": "El ácido se acumula en el suelo",
      "kind": "combat",
      "enemies": [
        "base",
        "base",
        "acid",
        "acid",
        "acid"
      ],
      "waves": 3,
      "color": "#28392e",
      "mapPosition": {
        "x": 14,
        "y": 0
      },
      "worldPosition": {
        "x": 13440,
        "y": 0
      },
      "size": {
        "w": 960,
        "h": 540
      },
      "props": [],
      "tiles": [],
      "enemyPlacements": []
    },
    {
      "id": "tunel-08",
      "name": "TÚNEL DE RAÍCES",
      "subtitle": "Un paso estrecho entre cámaras",
      "kind": "tunnel",
      "enemies": [],
      "waves": 1,
      "color": "#17232d",
      "mapPosition": {
        "x": 15,
        "y": 0
      },
      "worldPosition": {
        "x": 14400,
        "y": 0
      },
      "size": {
        "w": 960,
        "h": 540
      },
      "props": [],
      "tiles": [],
      "enemyPlacements": []
    },
    {
      "id": "cruce-de-raices",
      "name": "CRUCE DE RAÍCES",
      "subtitle": "Tres especies comparten el refugio",
      "kind": "combat",
      "enemies": [
        "base",
        "base",
        "lava",
        "lava",
        "acid",
        "acid"
      ],
      "waves": 3,
      "color": "#30332e",
      "mapPosition": {
        "x": 16,
        "y": 0
      },
      "worldPosition": {
        "x": 15360,
        "y": 0
      },
      "size": {
        "w": 960,
        "h": 540
      },
      "props": [],
      "tiles": [],
      "enemyPlacements": []
    },
    {
      "id": "tunel-09",
      "name": "TÚNEL DE RAÍCES",
      "subtitle": "Un paso estrecho entre cámaras",
      "kind": "tunnel",
      "enemies": [],
      "waves": 1,
      "color": "#17232d",
      "mapPosition": {
        "x": 17,
        "y": 0
      },
      "worldPosition": {
        "x": 16320,
        "y": 0
      },
      "size": {
        "w": 960,
        "h": 540
      },
      "props": [],
      "tiles": [],
      "enemyPlacements": []
    },
    {
      "id": "santuario-gemelo",
      "name": "SANTUARIO GEMELO",
      "subtitle": "Dos guardianes bloquean el último paso",
      "kind": "boss",
      "enemies": [
        "boss",
        "boss"
      ],
      "waves": 1,
      "color": "#29283f",
      "mapPosition": {
        "x": 18,
        "y": 0
      },
      "worldPosition": {
        "x": 17280,
        "y": 0
      },
      "size": {
        "w": 960,
        "h": 540
      },
      "props": [],
      "tiles": [],
      "enemyPlacements": []
    }
  ],
  "branchHubRoom": {
    "id": "junta-de-raices",
    "name": "JUNTA DE RAÍCES",
    "subtitle": "Tres caminos se abren entre las raíces",
    "kind": "branchHub",
    "enemies": [],
    "waves": 1,
    "color": "#263943",
    "mapPosition": {
      "x": 19,
      "y": 0
    },
    "worldPosition": {
      "x": 18240,
      "y": 0
    },
    "size": {
      "w": 960,
      "h": 540
    },
    "props": [],
    "tiles": [],
    "enemyPlacements": []
  },
  "frontRewardRoom": {
    "id": "santuario-del-estallido",
    "name": "SANTUARIO DEL ESTALLIDO",
    "subtitle": "Un cristal aguarda en el pedestal",
    "kind": "branchSpellReward",
    "enemies": [],
    "waves": 1,
    "color": "#3c302a",
    "mapPosition": {
      "x": 20,
      "y": 0
    },
    "worldPosition": {
      "x": 19200,
      "y": 0
    },
    "size": {
      "w": 960,
      "h": 540
    },
    "props": [
      {
        "type": "spellPedestal",
        "id": "explosion-pedestal",
        "position": {
          "x": 480,
          "y": 270
        },
        "spellId": "explosion"
      }
    ],
    "tiles": [],
    "enemyPlacements": []
  },
  "mapBranches": [
    {
      "id": "upper-root-branch",
      "anchorRoomName": "GALERÍA ÍGNEA",
      "nodes": [
        {
          "id": "secret-stairs",
          "key": "stairs",
          "phase": "stair",
          "kind": "stairs",
          "dx": 0,
          "dy": 1,
          "roomId": "secret-manto-stairs",
          "worldX": 1920,
          "worldY": -540,
          "roomName": "ESCALERAS OCULTAS"
        },
        {
          "id": "secret-battle",
          "key": "combat",
          "phase": "combat",
          "kind": "battle",
          "dx": 0,
          "dy": 2,
          "roomId": "secret-manto-battle",
          "worldX": 1920,
          "worldY": -1080,
          "roomName": "CÁMARA SECRETA"
        },
        {
          "id": "secret-reward",
          "key": "reward",
          "phase": "reward",
          "kind": "reward",
          "dx": 0,
          "dy": 3,
          "roomId": "secret-manto-reward",
          "worldX": 1920,
          "worldY": -1620,
          "roomName": "RECOMPENSA MANTO"
        }
      ],
      "links": [
        [
          "anchor",
          "secret-stairs"
        ],
        [
          "secret-stairs",
          "secret-battle"
        ],
        [
          "secret-battle",
          "secret-reward"
        ]
      ]
    },
    {
      "id": "post-guardian-branch",
      "anchorRoomName": "JUNTA DE RAÍCES",
      "nodes": [
        {
          "id": "post-upper-stairs",
          "key": "upperStairs",
          "phase": "upperStairs",
          "source": "branch",
          "kind": "stairs",
          "dx": 0,
          "dy": 1,
          "roomId": "upper-stairs",
          "worldX": 18240,
          "worldY": -540,
          "roomName": "ESCALERAS SUPERIORES"
        },
        {
          "id": "post-upper-battle",
          "key": "upperBattle",
          "phase": "upperBattle",
          "source": "branch",
          "kind": "battle",
          "dx": 0,
          "dy": 2,
          "roomId": "upper-battle",
          "worldX": 18240,
          "worldY": -1080,
          "roomName": "CÁMARA SUPERIOR"
        },
        {
          "id": "post-orange-boss",
          "key": "orangeBoss",
          "phase": "orangeBoss",
          "source": "branch",
          "kind": "boss",
          "dx": 0,
          "dy": 3,
          "roomId": "orange-boss-room",
          "worldX": 18240,
          "worldY": -1620,
          "roomName": "CÁMARA DEL SUPER SLIME NARANJA"
        },
        {
          "id": "post-lower-stairs",
          "key": "lowerStairs",
          "phase": "lowerStairs",
          "source": "branch",
          "kind": "stairs",
          "dx": 0,
          "dy": -1,
          "roomId": "lower-stairs",
          "worldX": 18240,
          "worldY": 540,
          "roomName": "ESCALERAS INFERIORES"
        },
        {
          "id": "post-lower-battle-1",
          "key": "lowerBattle1",
          "phase": "lowerBattle1",
          "source": "branch",
          "kind": "battle",
          "dx": 0,
          "dy": -2,
          "roomId": "lower-battle-1",
          "worldX": 18240,
          "worldY": 1080,
          "roomName": "CÁMARA INFERIOR"
        },
        {
          "id": "post-lower-transition",
          "key": "lowerTransition",
          "phase": "lowerTransition",
          "source": "branch",
          "kind": "stairs",
          "dx": 0,
          "dy": -3,
          "roomId": "lower-transition",
          "worldX": 18240,
          "worldY": 1620,
          "roomName": "ESCALERAS PROFUNDAS"
        },
        {
          "id": "post-lower-battle-2",
          "key": "lowerBattle2",
          "phase": "lowerBattle2",
          "source": "branch",
          "kind": "battle",
          "dx": 0,
          "dy": -4,
          "roomId": "lower-battle-2",
          "worldX": 18240,
          "worldY": 2160,
          "roomName": "ÚLTIMA CÁMARA INFERIOR"
        }
      ],
      "links": [
        [
          "anchor",
          "post-upper-stairs"
        ],
        [
          "post-upper-stairs",
          "post-upper-battle"
        ],
        [
          "post-upper-battle",
          "post-orange-boss"
        ],
        [
          "anchor",
          "post-lower-stairs"
        ],
        [
          "post-lower-stairs",
          "post-lower-battle-1"
        ],
        [
          "post-lower-battle-1",
          "post-lower-transition"
        ],
        [
          "post-lower-transition",
          "post-lower-battle-2"
        ]
      ]
    }
  ],
  "connections": [
    {
      "id": "main-1",
      "from": "umbral-de-piedra",
      "fromPort": "east",
      "to": "tunel-01",
      "toPort": "west",
      "kind": "door"
    },
    {
      "id": "main-2",
      "from": "tunel-01",
      "fromPort": "east",
      "to": "galeria-ignea",
      "toPort": "west",
      "kind": "door"
    },
    {
      "id": "main-3",
      "from": "galeria-ignea",
      "fromPort": "east",
      "to": "tunel-02",
      "toPort": "west",
      "kind": "door"
    },
    {
      "id": "main-4",
      "from": "tunel-02",
      "fromPort": "east",
      "to": "jardin-corroido",
      "toPort": "west",
      "kind": "door"
    },
    {
      "id": "main-5",
      "from": "jardin-corroido",
      "fromPort": "east",
      "to": "tunel-03",
      "toPort": "west",
      "kind": "door"
    },
    {
      "id": "main-6",
      "from": "tunel-03",
      "fromPort": "east",
      "to": "camara-del-guardian",
      "toPort": "west",
      "kind": "door"
    },
    {
      "id": "main-7",
      "from": "camara-del-guardian",
      "fromPort": "east",
      "to": "tunel-04",
      "toPort": "west",
      "kind": "door"
    },
    {
      "id": "main-8",
      "from": "tunel-04",
      "fromPort": "east",
      "to": "fuente-del-reposo",
      "toPort": "west",
      "kind": "door"
    },
    {
      "id": "main-9",
      "from": "fuente-del-reposo",
      "fromPort": "east",
      "to": "tunel-05",
      "toPort": "west",
      "kind": "door"
    },
    {
      "id": "main-10",
      "from": "tunel-05",
      "fromPort": "east",
      "to": "camara-de-los-ecos",
      "toPort": "west",
      "kind": "door"
    },
    {
      "id": "main-11",
      "from": "camara-de-los-ecos",
      "fromPort": "east",
      "to": "tunel-06",
      "toPort": "west",
      "kind": "door"
    },
    {
      "id": "main-12",
      "from": "tunel-06",
      "fromPort": "east",
      "to": "galeria-de-brasa",
      "toPort": "west",
      "kind": "door"
    },
    {
      "id": "main-13",
      "from": "galeria-de-brasa",
      "fromPort": "east",
      "to": "tunel-07",
      "toPort": "west",
      "kind": "door"
    },
    {
      "id": "main-14",
      "from": "tunel-07",
      "fromPort": "east",
      "to": "fosa-verdinegra",
      "toPort": "west",
      "kind": "door"
    },
    {
      "id": "main-15",
      "from": "fosa-verdinegra",
      "fromPort": "east",
      "to": "tunel-08",
      "toPort": "west",
      "kind": "door"
    },
    {
      "id": "main-16",
      "from": "tunel-08",
      "fromPort": "east",
      "to": "cruce-de-raices",
      "toPort": "west",
      "kind": "door"
    },
    {
      "id": "main-17",
      "from": "cruce-de-raices",
      "fromPort": "east",
      "to": "tunel-09",
      "toPort": "west",
      "kind": "door"
    },
    {
      "id": "main-18",
      "from": "tunel-09",
      "fromPort": "east",
      "to": "santuario-gemelo",
      "toPort": "west",
      "kind": "door"
    },
    {
      "id": "hub-front",
      "from": "junta-de-raices",
      "fromPort": "east",
      "to": "santuario-del-estallido",
      "toPort": "west",
      "kind": "door"
    },
    {
      "id": "secret-1",
      "from": "galeria-ignea",
      "fromPort": "north",
      "to": "secret-manto-stairs",
      "toPort": "south",
      "kind": "hiddenDoor",
      "requiredHits": 7
    },
    {
      "id": "secret-2",
      "from": "secret-manto-stairs",
      "fromPort": "north",
      "to": "secret-manto-battle",
      "toPort": "south",
      "kind": "door"
    },
    {
      "id": "secret-3",
      "from": "secret-manto-battle",
      "fromPort": "north",
      "to": "secret-manto-reward",
      "toPort": "south",
      "kind": "door"
    },
    {
      "id": "hub-upper-1",
      "from": "junta-de-raices",
      "fromPort": "north",
      "to": "upper-stairs",
      "toPort": "south",
      "kind": "door"
    },
    {
      "id": "hub-upper-2",
      "from": "upper-stairs",
      "fromPort": "north",
      "to": "upper-battle",
      "toPort": "south",
      "kind": "door"
    },
    {
      "id": "hub-upper-3",
      "from": "upper-battle",
      "fromPort": "north",
      "to": "orange-boss-room",
      "toPort": "south",
      "kind": "door"
    },
    {
      "id": "hub-lower-1",
      "from": "junta-de-raices",
      "fromPort": "south",
      "to": "lower-stairs",
      "toPort": "north",
      "kind": "door"
    },
    {
      "id": "hub-lower-2",
      "from": "lower-stairs",
      "fromPort": "south",
      "to": "lower-battle-1",
      "toPort": "north",
      "kind": "door"
    },
    {
      "id": "hub-lower-3",
      "from": "lower-battle-1",
      "fromPort": "south",
      "to": "lower-transition",
      "toPort": "north",
      "kind": "door"
    },
    {
      "id": "hub-lower-4",
      "from": "lower-transition",
      "fromPort": "south",
      "to": "lower-battle-2",
      "toPort": "north",
      "kind": "door"
    },
    {
      "id": "main-final-hub",
      "from": "santuario-gemelo",
      "fromPort": "east",
      "to": "junta-de-raices",
      "toPort": "west",
      "kind": "door"
    }
  ],
  "branchRooms": {
    "upperStairs": {
      "id": "upper-stairs",
      "name": "ESCALERAS SUPERIORES",
      "kind": "transition",
      "enemies": [],
      "waves": 1,
      "color": "#111c27",
      "mapPosition": {
        "x": 19,
        "y": 1
      },
      "worldPosition": {
        "x": 18240,
        "y": -540
      },
      "size": {
        "w": 960,
        "h": 540
      },
      "props": [],
      "tiles": [],
      "enemyPlacements": []
    },
    "upperBattle": {
      "id": "upper-battle",
      "name": "CÁMARA SUPERIOR",
      "kind": "combat",
      "enemies": [],
      "waves": 2,
      "color": "#2e3342",
      "mapPosition": {
        "x": 19,
        "y": 2
      },
      "worldPosition": {
        "x": 18240,
        "y": -1080
      },
      "size": {
        "w": 960,
        "h": 540
      },
      "waveSets": [
        [
          "boss",
          "base",
          "base",
          "base",
          "base"
        ],
        [
          "boss",
          "base",
          "base",
          "base"
        ]
      ],
      "props": [],
      "tiles": [],
      "enemyPlacements": []
    },
    "orangeBoss": {
      "id": "orange-boss-room",
      "name": "CÁMARA DEL SUPER SLIME NARANJA",
      "kind": "boss",
      "enemies": [
        "bossOrange",
        "lava",
        "lava",
        "lava"
      ],
      "waves": 1,
      "color": "#3a302a",
      "mapPosition": {
        "x": 19,
        "y": 3
      },
      "worldPosition": {
        "x": 18240,
        "y": -1620
      },
      "size": {
        "w": 960,
        "h": 540
      },
      "props": [],
      "tiles": [],
      "enemyPlacements": []
    },
    "lowerStairs": {
      "id": "lower-stairs",
      "name": "ESCALERAS INFERIORES",
      "kind": "transition",
      "enemies": [],
      "waves": 1,
      "color": "#111c27",
      "mapPosition": {
        "x": 19,
        "y": -1
      },
      "worldPosition": {
        "x": 18240,
        "y": 540
      },
      "size": {
        "w": 960,
        "h": 540
      },
      "props": [],
      "tiles": [],
      "enemyPlacements": []
    },
    "lowerBattle1": {
      "id": "lower-battle-1",
      "name": "CÁMARA INFERIOR",
      "kind": "combat",
      "enemies": [],
      "waves": 3,
      "color": "#3a3029",
      "mapPosition": {
        "x": 19,
        "y": -2
      },
      "worldPosition": {
        "x": 18240,
        "y": 1080
      },
      "size": {
        "w": 960,
        "h": 540
      },
      "waveSets": [
        [
          "lava",
          "acid",
          "lava",
          "acid"
        ],
        [
          "lava",
          "acid",
          "lava",
          "acid",
          "lava",
          "acid",
          "lava"
        ],
        [
          "lava",
          "acid",
          "lava",
          "acid",
          "lava",
          "acid",
          "lava",
          "acid",
          "lava",
          "acid"
        ]
      ],
      "props": [],
      "tiles": [],
      "enemyPlacements": []
    },
    "lowerTransition": {
      "id": "lower-transition",
      "name": "ESCALERAS PROFUNDAS",
      "kind": "transition",
      "enemies": [],
      "waves": 1,
      "color": "#101923",
      "mapPosition": {
        "x": 19,
        "y": -3
      },
      "worldPosition": {
        "x": 18240,
        "y": 1620
      },
      "size": {
        "w": 960,
        "h": 540
      },
      "props": [],
      "tiles": [],
      "enemyPlacements": []
    },
    "lowerBattle2": {
      "id": "lower-battle-2",
      "name": "ÚLTIMA CÁMARA INFERIOR",
      "kind": "combat",
      "enemies": [],
      "waves": 2,
      "color": "#392c2b",
      "mapPosition": {
        "x": 19,
        "y": -4
      },
      "worldPosition": {
        "x": 18240,
        "y": 2160
      },
      "size": {
        "w": 960,
        "h": 540
      },
      "waveSets": [
        [
          "boss",
          "lava",
          "acid",
          "lava",
          "acid"
        ],
        [
          "boss",
          "lava",
          "acid",
          "lava"
        ]
      ],
      "props": [],
      "tiles": [],
      "enemyPlacements": []
    }
  },
  "secretRooms": {
    "stairs": {
      "id": "secret-manto-stairs",
      "name": "ESCALERAS OCULTAS",
      "kind": "transition",
      "enemies": [],
      "waves": 1,
      "color": "#111c27",
      "mapPosition": {
        "x": 2,
        "y": 1
      },
      "worldPosition": {
        "x": 1920,
        "y": -540
      },
      "size": {
        "w": 960,
        "h": 540
      },
      "props": [],
      "tiles": [],
      "enemyPlacements": []
    },
    "combat": {
      "id": "secret-manto-battle",
      "name": "CÁMARA SECRETA",
      "kind": "combat",
      "enemies": [
        "lava",
        "acid",
        "lava",
        "acid",
        "lava",
        "acid"
      ],
      "waves": 2,
      "color": "#1a2935",
      "mapPosition": {
        "x": 2,
        "y": 2
      },
      "worldPosition": {
        "x": 1920,
        "y": -1080
      },
      "size": {
        "w": 960,
        "h": 540
      },
      "waveSets": [
        [
          "lava",
          "acid",
          "lava",
          "acid"
        ],
        [
          "lava",
          "acid",
          "lava",
          "acid",
          "lava",
          "acid",
          "lava"
        ]
      ],
      "props": [],
      "tiles": [],
      "enemyPlacements": []
    },
    "reward": {
      "id": "secret-manto-reward",
      "name": "RECOMPENSA MANTO",
      "kind": "reward",
      "enemies": [],
      "waves": 1,
      "color": "#162a3a",
      "mapPosition": {
        "x": 2,
        "y": 3
      },
      "worldPosition": {
        "x": 1920,
        "y": -1620
      },
      "size": {
        "w": 960,
        "h": 540
      },
      "props": [
        {
          "type": "spellPedestal",
          "id": "manto-pedestal",
          "position": {
            "x": 480,
            "y": 270
          },
          "spellId": "manto"
        }
      ],
      "tiles": [],
      "enemyPlacements": []
    }
  },
  "branchWaveSets": {
    "upperBattle": [
      [
        "boss",
        "base",
        "base",
        "base",
        "base"
      ],
      [
        "boss",
        "base",
        "base",
        "base"
      ]
    ],
    "lowerBattle1": [
      [
        "lava",
        "acid",
        "lava",
        "acid"
      ],
      [
        "lava",
        "acid",
        "lava",
        "acid",
        "lava",
        "acid",
        "lava"
      ],
      [
        "lava",
        "acid",
        "lava",
        "acid",
        "lava",
        "acid",
        "lava",
        "acid",
        "lava",
        "acid"
      ]
    ],
    "lowerBattle2": [
      [
        "boss",
        "lava",
        "acid",
        "lava",
        "acid"
      ],
      [
        "boss",
        "lava",
        "acid",
        "lava"
      ]
    ]
  },
  "orangeBossEncounter": [
    "bossOrange",
    "lava",
    "lava",
    "lava"
  ],
  "branchRoomPositions": {
    "upperStairs": -540,
    "upperBattle": -1080,
    "orangeBoss": -1620,
    "lowerStairs": 540,
    "lowerBattle1": 1080,
    "lowerTransition": 1620,
    "lowerBattle2": 2160
  },
  "secretRoomPositions": {
    "stairs": -540,
    "combat": -1080,
    "reward": -1620
  }
};
