import { LevelData, DotColorId, Coordinate } from '../types/game';

export type LevelWithSolution = LevelData & {
  readonly optimalMoves: number;
  readonly solution: readonly {
    readonly color: DotColorId;
    readonly coordinates: readonly Coordinate[];
  }[];
};

export const LEVELS: readonly LevelWithSolution[] = [
  {
    "id": 1,
    "gridSize": 5,
    "difficulty": "easy",
    "winRule": "all_pairs_connected",
    "optimalMoves": 4,
    "pairs": [
      {
        "id": "p_1_red",
        "color": "red",
        "start": {
          "row": 3,
          "col": 4
        },
        "end": {
          "row": 2,
          "col": 4
        }
      },
      {
        "id": "p_1_blue",
        "color": "blue",
        "start": {
          "row": 3,
          "col": 1
        },
        "end": {
          "row": 0,
          "col": 0
        }
      },
      {
        "id": "p_1_green",
        "color": "green",
        "start": {
          "row": 1,
          "col": 1
        },
        "end": {
          "row": 0,
          "col": 3
        }
      },
      {
        "id": "p_1_yellow",
        "color": "yellow",
        "start": {
          "row": 4,
          "col": 0
        },
        "end": {
          "row": 2,
          "col": 1
        }
      }
    ],
    "solution": [
      {
        "color": "red",
        "coordinates": [
          {
            "row": 3,
            "col": 4
          },
          {
            "row": 4,
            "col": 4
          },
          {
            "row": 4,
            "col": 3
          },
          {
            "row": 3,
            "col": 3
          },
          {
            "row": 2,
            "col": 3
          },
          {
            "row": 2,
            "col": 4
          }
        ]
      },
      {
        "color": "blue",
        "coordinates": [
          {
            "row": 3,
            "col": 1
          },
          {
            "row": 3,
            "col": 0
          },
          {
            "row": 2,
            "col": 0
          },
          {
            "row": 1,
            "col": 0
          },
          {
            "row": 0,
            "col": 0
          }
        ]
      },
      {
        "color": "green",
        "coordinates": [
          {
            "row": 1,
            "col": 1
          },
          {
            "row": 0,
            "col": 1
          },
          {
            "row": 0,
            "col": 2
          },
          {
            "row": 1,
            "col": 2
          },
          {
            "row": 1,
            "col": 3
          },
          {
            "row": 1,
            "col": 4
          },
          {
            "row": 0,
            "col": 4
          },
          {
            "row": 0,
            "col": 3
          }
        ]
      },
      {
        "color": "yellow",
        "coordinates": [
          {
            "row": 4,
            "col": 0
          },
          {
            "row": 4,
            "col": 1
          },
          {
            "row": 4,
            "col": 2
          },
          {
            "row": 3,
            "col": 2
          },
          {
            "row": 2,
            "col": 2
          },
          {
            "row": 2,
            "col": 1
          }
        ]
      }
    ]
  },
  {
    "id": 2,
    "gridSize": 5,
    "difficulty": "easy",
    "winRule": "all_pairs_connected",
    "optimalMoves": 4,
    "pairs": [
      {
        "id": "p_2_red",
        "color": "red",
        "start": {
          "row": 4,
          "col": 4
        },
        "end": {
          "row": 3,
          "col": 3
        }
      },
      {
        "id": "p_2_blue",
        "color": "blue",
        "start": {
          "row": 3,
          "col": 4
        },
        "end": {
          "row": 1,
          "col": 0
        }
      },
      {
        "id": "p_2_green",
        "color": "green",
        "start": {
          "row": 0,
          "col": 0
        },
        "end": {
          "row": 0,
          "col": 2
        }
      },
      {
        "id": "p_2_yellow",
        "color": "yellow",
        "start": {
          "row": 4,
          "col": 1
        },
        "end": {
          "row": 4,
          "col": 0
        }
      }
    ],
    "solution": [
      {
        "color": "red",
        "coordinates": [
          {
            "row": 4,
            "col": 4
          },
          {
            "row": 4,
            "col": 3
          },
          {
            "row": 3,
            "col": 3
          }
        ]
      },
      {
        "color": "blue",
        "coordinates": [
          {
            "row": 3,
            "col": 4
          },
          {
            "row": 2,
            "col": 4
          },
          {
            "row": 2,
            "col": 3
          },
          {
            "row": 2,
            "col": 2
          },
          {
            "row": 2,
            "col": 1
          },
          {
            "row": 2,
            "col": 0
          },
          {
            "row": 1,
            "col": 0
          }
        ]
      },
      {
        "color": "green",
        "coordinates": [
          {
            "row": 0,
            "col": 0
          },
          {
            "row": 0,
            "col": 1
          },
          {
            "row": 1,
            "col": 1
          },
          {
            "row": 1,
            "col": 2
          },
          {
            "row": 1,
            "col": 3
          },
          {
            "row": 1,
            "col": 4
          },
          {
            "row": 0,
            "col": 4
          },
          {
            "row": 0,
            "col": 3
          },
          {
            "row": 0,
            "col": 2
          }
        ]
      },
      {
        "color": "yellow",
        "coordinates": [
          {
            "row": 4,
            "col": 1
          },
          {
            "row": 4,
            "col": 2
          },
          {
            "row": 3,
            "col": 2
          },
          {
            "row": 3,
            "col": 1
          },
          {
            "row": 3,
            "col": 0
          },
          {
            "row": 4,
            "col": 0
          }
        ]
      }
    ]
  },
  {
    "id": 3,
    "gridSize": 5,
    "difficulty": "easy",
    "winRule": "all_pairs_connected",
    "optimalMoves": 4,
    "pairs": [
      {
        "id": "p_3_red",
        "color": "red",
        "start": {
          "row": 1,
          "col": 2
        },
        "end": {
          "row": 0,
          "col": 4
        }
      },
      {
        "id": "p_3_blue",
        "color": "blue",
        "start": {
          "row": 3,
          "col": 0
        },
        "end": {
          "row": 4,
          "col": 4
        }
      },
      {
        "id": "p_3_green",
        "color": "green",
        "start": {
          "row": 0,
          "col": 0
        },
        "end": {
          "row": 0,
          "col": 1
        }
      },
      {
        "id": "p_3_yellow",
        "color": "yellow",
        "start": {
          "row": 1,
          "col": 3
        },
        "end": {
          "row": 2,
          "col": 0
        }
      }
    ],
    "solution": [
      {
        "color": "red",
        "coordinates": [
          {
            "row": 1,
            "col": 2
          },
          {
            "row": 0,
            "col": 2
          },
          {
            "row": 0,
            "col": 3
          },
          {
            "row": 0,
            "col": 4
          }
        ]
      },
      {
        "color": "blue",
        "coordinates": [
          {
            "row": 3,
            "col": 0
          },
          {
            "row": 4,
            "col": 0
          },
          {
            "row": 4,
            "col": 1
          },
          {
            "row": 4,
            "col": 2
          },
          {
            "row": 4,
            "col": 3
          },
          {
            "row": 3,
            "col": 3
          },
          {
            "row": 3,
            "col": 4
          },
          {
            "row": 4,
            "col": 4
          }
        ]
      },
      {
        "color": "green",
        "coordinates": [
          {
            "row": 0,
            "col": 0
          },
          {
            "row": 1,
            "col": 0
          },
          {
            "row": 1,
            "col": 1
          },
          {
            "row": 0,
            "col": 1
          }
        ]
      },
      {
        "color": "yellow",
        "coordinates": [
          {
            "row": 1,
            "col": 3
          },
          {
            "row": 1,
            "col": 4
          },
          {
            "row": 2,
            "col": 4
          },
          {
            "row": 2,
            "col": 3
          },
          {
            "row": 2,
            "col": 2
          },
          {
            "row": 3,
            "col": 2
          },
          {
            "row": 3,
            "col": 1
          },
          {
            "row": 2,
            "col": 1
          },
          {
            "row": 2,
            "col": 0
          }
        ]
      }
    ]
  },
  {
    "id": 4,
    "gridSize": 5,
    "difficulty": "easy",
    "winRule": "all_pairs_connected",
    "optimalMoves": 4,
    "pairs": [
      {
        "id": "p_4_red",
        "color": "red",
        "start": {
          "row": 1,
          "col": 1
        },
        "end": {
          "row": 3,
          "col": 0
        }
      },
      {
        "id": "p_4_blue",
        "color": "blue",
        "start": {
          "row": 0,
          "col": 3
        },
        "end": {
          "row": 0,
          "col": 0
        }
      },
      {
        "id": "p_4_green",
        "color": "green",
        "start": {
          "row": 2,
          "col": 2
        },
        "end": {
          "row": 4,
          "col": 0
        }
      },
      {
        "id": "p_4_yellow",
        "color": "yellow",
        "start": {
          "row": 4,
          "col": 3
        },
        "end": {
          "row": 4,
          "col": 4
        }
      }
    ],
    "solution": [
      {
        "color": "red",
        "coordinates": [
          {
            "row": 1,
            "col": 1
          },
          {
            "row": 1,
            "col": 0
          },
          {
            "row": 2,
            "col": 0
          },
          {
            "row": 3,
            "col": 0
          }
        ]
      },
      {
        "color": "blue",
        "coordinates": [
          {
            "row": 0,
            "col": 3
          },
          {
            "row": 0,
            "col": 4
          },
          {
            "row": 1,
            "col": 4
          },
          {
            "row": 1,
            "col": 3
          },
          {
            "row": 1,
            "col": 2
          },
          {
            "row": 0,
            "col": 2
          },
          {
            "row": 0,
            "col": 1
          },
          {
            "row": 0,
            "col": 0
          }
        ]
      },
      {
        "color": "green",
        "coordinates": [
          {
            "row": 2,
            "col": 2
          },
          {
            "row": 2,
            "col": 1
          },
          {
            "row": 3,
            "col": 1
          },
          {
            "row": 4,
            "col": 1
          },
          {
            "row": 4,
            "col": 0
          }
        ]
      },
      {
        "color": "yellow",
        "coordinates": [
          {
            "row": 4,
            "col": 3
          },
          {
            "row": 4,
            "col": 2
          },
          {
            "row": 3,
            "col": 2
          },
          {
            "row": 3,
            "col": 3
          },
          {
            "row": 2,
            "col": 3
          },
          {
            "row": 2,
            "col": 4
          },
          {
            "row": 3,
            "col": 4
          },
          {
            "row": 4,
            "col": 4
          }
        ]
      }
    ]
  },
  {
    "id": 5,
    "gridSize": 5,
    "difficulty": "easy",
    "winRule": "all_pairs_connected",
    "optimalMoves": 4,
    "pairs": [
      {
        "id": "p_5_red",
        "color": "red",
        "start": {
          "row": 4,
          "col": 4
        },
        "end": {
          "row": 4,
          "col": 1
        }
      },
      {
        "id": "p_5_blue",
        "color": "blue",
        "start": {
          "row": 0,
          "col": 4
        },
        "end": {
          "row": 1,
          "col": 1
        }
      },
      {
        "id": "p_5_green",
        "color": "green",
        "start": {
          "row": 0,
          "col": 2
        },
        "end": {
          "row": 2,
          "col": 1
        }
      },
      {
        "id": "p_5_yellow",
        "color": "yellow",
        "start": {
          "row": 2,
          "col": 2
        },
        "end": {
          "row": 1,
          "col": 4
        }
      }
    ],
    "solution": [
      {
        "color": "red",
        "coordinates": [
          {
            "row": 4,
            "col": 4
          },
          {
            "row": 4,
            "col": 3
          },
          {
            "row": 4,
            "col": 2
          },
          {
            "row": 3,
            "col": 2
          },
          {
            "row": 3,
            "col": 1
          },
          {
            "row": 3,
            "col": 0
          },
          {
            "row": 4,
            "col": 0
          },
          {
            "row": 4,
            "col": 1
          }
        ]
      },
      {
        "color": "blue",
        "coordinates": [
          {
            "row": 0,
            "col": 4
          },
          {
            "row": 0,
            "col": 3
          },
          {
            "row": 1,
            "col": 3
          },
          {
            "row": 1,
            "col": 2
          },
          {
            "row": 1,
            "col": 1
          }
        ]
      },
      {
        "color": "green",
        "coordinates": [
          {
            "row": 0,
            "col": 2
          },
          {
            "row": 0,
            "col": 1
          },
          {
            "row": 0,
            "col": 0
          },
          {
            "row": 1,
            "col": 0
          },
          {
            "row": 2,
            "col": 0
          },
          {
            "row": 2,
            "col": 1
          }
        ]
      },
      {
        "color": "yellow",
        "coordinates": [
          {
            "row": 2,
            "col": 2
          },
          {
            "row": 2,
            "col": 3
          },
          {
            "row": 3,
            "col": 3
          },
          {
            "row": 3,
            "col": 4
          },
          {
            "row": 2,
            "col": 4
          },
          {
            "row": 1,
            "col": 4
          }
        ]
      }
    ]
  },
  {
    "id": 6,
    "gridSize": 5,
    "difficulty": "easy",
    "winRule": "all_pairs_connected",
    "optimalMoves": 5,
    "pairs": [
      {
        "id": "p_6_red",
        "color": "red",
        "start": {
          "row": 4,
          "col": 1
        },
        "end": {
          "row": 2,
          "col": 0
        }
      },
      {
        "id": "p_6_blue",
        "color": "blue",
        "start": {
          "row": 1,
          "col": 3
        },
        "end": {
          "row": 0,
          "col": 2
        }
      },
      {
        "id": "p_6_green",
        "color": "green",
        "start": {
          "row": 0,
          "col": 3
        },
        "end": {
          "row": 3,
          "col": 3
        }
      },
      {
        "id": "p_6_yellow",
        "color": "yellow",
        "start": {
          "row": 2,
          "col": 1
        },
        "end": {
          "row": 0,
          "col": 1
        }
      },
      {
        "id": "p_6_orange",
        "color": "orange",
        "start": {
          "row": 3,
          "col": 1
        },
        "end": {
          "row": 4,
          "col": 4
        }
      }
    ],
    "solution": [
      {
        "color": "red",
        "coordinates": [
          {
            "row": 4,
            "col": 1
          },
          {
            "row": 4,
            "col": 0
          },
          {
            "row": 3,
            "col": 0
          },
          {
            "row": 2,
            "col": 0
          }
        ]
      },
      {
        "color": "blue",
        "coordinates": [
          {
            "row": 1,
            "col": 3
          },
          {
            "row": 2,
            "col": 3
          },
          {
            "row": 2,
            "col": 2
          },
          {
            "row": 1,
            "col": 2
          },
          {
            "row": 0,
            "col": 2
          }
        ]
      },
      {
        "color": "green",
        "coordinates": [
          {
            "row": 0,
            "col": 3
          },
          {
            "row": 0,
            "col": 4
          },
          {
            "row": 1,
            "col": 4
          },
          {
            "row": 2,
            "col": 4
          },
          {
            "row": 3,
            "col": 4
          },
          {
            "row": 3,
            "col": 3
          }
        ]
      },
      {
        "color": "yellow",
        "coordinates": [
          {
            "row": 2,
            "col": 1
          },
          {
            "row": 1,
            "col": 1
          },
          {
            "row": 1,
            "col": 0
          },
          {
            "row": 0,
            "col": 0
          },
          {
            "row": 0,
            "col": 1
          }
        ]
      },
      {
        "color": "orange",
        "coordinates": [
          {
            "row": 3,
            "col": 1
          },
          {
            "row": 3,
            "col": 2
          },
          {
            "row": 4,
            "col": 2
          },
          {
            "row": 4,
            "col": 3
          },
          {
            "row": 4,
            "col": 4
          }
        ]
      }
    ]
  },
  {
    "id": 7,
    "gridSize": 5,
    "difficulty": "easy",
    "winRule": "all_pairs_connected",
    "optimalMoves": 5,
    "pairs": [
      {
        "id": "p_7_red",
        "color": "red",
        "start": {
          "row": 4,
          "col": 1
        },
        "end": {
          "row": 4,
          "col": 0
        }
      },
      {
        "id": "p_7_blue",
        "color": "blue",
        "start": {
          "row": 0,
          "col": 2
        },
        "end": {
          "row": 0,
          "col": 3
        }
      },
      {
        "id": "p_7_green",
        "color": "green",
        "start": {
          "row": 3,
          "col": 2
        },
        "end": {
          "row": 2,
          "col": 4
        }
      },
      {
        "id": "p_7_yellow",
        "color": "yellow",
        "start": {
          "row": 0,
          "col": 1
        },
        "end": {
          "row": 3,
          "col": 3
        }
      },
      {
        "id": "p_7_orange",
        "color": "orange",
        "start": {
          "row": 0,
          "col": 0
        },
        "end": {
          "row": 2,
          "col": 0
        }
      }
    ],
    "solution": [
      {
        "color": "red",
        "coordinates": [
          {
            "row": 4,
            "col": 1
          },
          {
            "row": 3,
            "col": 1
          },
          {
            "row": 3,
            "col": 0
          },
          {
            "row": 4,
            "col": 0
          }
        ]
      },
      {
        "color": "blue",
        "coordinates": [
          {
            "row": 0,
            "col": 2
          },
          {
            "row": 1,
            "col": 2
          },
          {
            "row": 1,
            "col": 3
          },
          {
            "row": 1,
            "col": 4
          },
          {
            "row": 0,
            "col": 4
          },
          {
            "row": 0,
            "col": 3
          }
        ]
      },
      {
        "color": "green",
        "coordinates": [
          {
            "row": 3,
            "col": 2
          },
          {
            "row": 4,
            "col": 2
          },
          {
            "row": 4,
            "col": 3
          },
          {
            "row": 4,
            "col": 4
          },
          {
            "row": 3,
            "col": 4
          },
          {
            "row": 2,
            "col": 4
          }
        ]
      },
      {
        "color": "yellow",
        "coordinates": [
          {
            "row": 0,
            "col": 1
          },
          {
            "row": 1,
            "col": 1
          },
          {
            "row": 2,
            "col": 1
          },
          {
            "row": 2,
            "col": 2
          },
          {
            "row": 2,
            "col": 3
          },
          {
            "row": 3,
            "col": 3
          }
        ]
      },
      {
        "color": "orange",
        "coordinates": [
          {
            "row": 0,
            "col": 0
          },
          {
            "row": 1,
            "col": 0
          },
          {
            "row": 2,
            "col": 0
          }
        ]
      }
    ]
  },
  {
    "id": 8,
    "gridSize": 5,
    "difficulty": "easy",
    "winRule": "all_pairs_connected",
    "optimalMoves": 5,
    "pairs": [
      {
        "id": "p_8_red",
        "color": "red",
        "start": {
          "row": 4,
          "col": 4
        },
        "end": {
          "row": 2,
          "col": 4
        }
      },
      {
        "id": "p_8_blue",
        "color": "blue",
        "start": {
          "row": 4,
          "col": 1
        },
        "end": {
          "row": 0,
          "col": 0
        }
      },
      {
        "id": "p_8_green",
        "color": "green",
        "start": {
          "row": 0,
          "col": 1
        },
        "end": {
          "row": 2,
          "col": 2
        }
      },
      {
        "id": "p_8_yellow",
        "color": "yellow",
        "start": {
          "row": 1,
          "col": 4
        },
        "end": {
          "row": 1,
          "col": 2
        }
      },
      {
        "id": "p_8_orange",
        "color": "orange",
        "start": {
          "row": 1,
          "col": 3
        },
        "end": {
          "row": 4,
          "col": 2
        }
      }
    ],
    "solution": [
      {
        "color": "red",
        "coordinates": [
          {
            "row": 4,
            "col": 4
          },
          {
            "row": 3,
            "col": 4
          },
          {
            "row": 2,
            "col": 4
          }
        ]
      },
      {
        "color": "blue",
        "coordinates": [
          {
            "row": 4,
            "col": 1
          },
          {
            "row": 4,
            "col": 0
          },
          {
            "row": 3,
            "col": 0
          },
          {
            "row": 2,
            "col": 0
          },
          {
            "row": 1,
            "col": 0
          },
          {
            "row": 0,
            "col": 0
          }
        ]
      },
      {
        "color": "green",
        "coordinates": [
          {
            "row": 0,
            "col": 1
          },
          {
            "row": 1,
            "col": 1
          },
          {
            "row": 2,
            "col": 1
          },
          {
            "row": 3,
            "col": 1
          },
          {
            "row": 3,
            "col": 2
          },
          {
            "row": 2,
            "col": 2
          }
        ]
      },
      {
        "color": "yellow",
        "coordinates": [
          {
            "row": 1,
            "col": 4
          },
          {
            "row": 0,
            "col": 4
          },
          {
            "row": 0,
            "col": 3
          },
          {
            "row": 0,
            "col": 2
          },
          {
            "row": 1,
            "col": 2
          }
        ]
      },
      {
        "color": "orange",
        "coordinates": [
          {
            "row": 1,
            "col": 3
          },
          {
            "row": 2,
            "col": 3
          },
          {
            "row": 3,
            "col": 3
          },
          {
            "row": 4,
            "col": 3
          },
          {
            "row": 4,
            "col": 2
          }
        ]
      }
    ]
  },
  {
    "id": 9,
    "gridSize": 5,
    "difficulty": "easy",
    "winRule": "all_pairs_connected",
    "optimalMoves": 5,
    "pairs": [
      {
        "id": "p_9_red",
        "color": "red",
        "start": {
          "row": 1,
          "col": 4
        },
        "end": {
          "row": 1,
          "col": 3
        }
      },
      {
        "id": "p_9_blue",
        "color": "blue",
        "start": {
          "row": 1,
          "col": 2
        },
        "end": {
          "row": 0,
          "col": 0
        }
      },
      {
        "id": "p_9_green",
        "color": "green",
        "start": {
          "row": 3,
          "col": 1
        },
        "end": {
          "row": 4,
          "col": 3
        }
      },
      {
        "id": "p_9_yellow",
        "color": "yellow",
        "start": {
          "row": 4,
          "col": 2
        },
        "end": {
          "row": 1,
          "col": 1
        }
      },
      {
        "id": "p_9_orange",
        "color": "orange",
        "start": {
          "row": 2,
          "col": 4
        },
        "end": {
          "row": 2,
          "col": 1
        }
      }
    ],
    "solution": [
      {
        "color": "red",
        "coordinates": [
          {
            "row": 1,
            "col": 4
          },
          {
            "row": 0,
            "col": 4
          },
          {
            "row": 0,
            "col": 3
          },
          {
            "row": 1,
            "col": 3
          }
        ]
      },
      {
        "color": "blue",
        "coordinates": [
          {
            "row": 1,
            "col": 2
          },
          {
            "row": 0,
            "col": 2
          },
          {
            "row": 0,
            "col": 1
          },
          {
            "row": 0,
            "col": 0
          }
        ]
      },
      {
        "color": "green",
        "coordinates": [
          {
            "row": 3,
            "col": 1
          },
          {
            "row": 3,
            "col": 2
          },
          {
            "row": 3,
            "col": 3
          },
          {
            "row": 3,
            "col": 4
          },
          {
            "row": 4,
            "col": 4
          },
          {
            "row": 4,
            "col": 3
          }
        ]
      },
      {
        "color": "yellow",
        "coordinates": [
          {
            "row": 4,
            "col": 2
          },
          {
            "row": 4,
            "col": 1
          },
          {
            "row": 4,
            "col": 0
          },
          {
            "row": 3,
            "col": 0
          },
          {
            "row": 2,
            "col": 0
          },
          {
            "row": 1,
            "col": 0
          },
          {
            "row": 1,
            "col": 1
          }
        ]
      },
      {
        "color": "orange",
        "coordinates": [
          {
            "row": 2,
            "col": 4
          },
          {
            "row": 2,
            "col": 3
          },
          {
            "row": 2,
            "col": 2
          },
          {
            "row": 2,
            "col": 1
          }
        ]
      }
    ]
  },
  {
    "id": 10,
    "gridSize": 5,
    "difficulty": "easy",
    "winRule": "all_pairs_connected",
    "optimalMoves": 5,
    "pairs": [
      {
        "id": "p_10_red",
        "color": "red",
        "start": {
          "row": 2,
          "col": 3
        },
        "end": {
          "row": 0,
          "col": 4
        }
      },
      {
        "id": "p_10_blue",
        "color": "blue",
        "start": {
          "row": 3,
          "col": 3
        },
        "end": {
          "row": 4,
          "col": 4
        }
      },
      {
        "id": "p_10_green",
        "color": "green",
        "start": {
          "row": 2,
          "col": 1
        },
        "end": {
          "row": 2,
          "col": 0
        }
      },
      {
        "id": "p_10_yellow",
        "color": "yellow",
        "start": {
          "row": 1,
          "col": 3
        },
        "end": {
          "row": 3,
          "col": 4
        }
      },
      {
        "id": "p_10_orange",
        "color": "orange",
        "start": {
          "row": 0,
          "col": 0
        },
        "end": {
          "row": 0,
          "col": 1
        }
      }
    ],
    "solution": [
      {
        "color": "red",
        "coordinates": [
          {
            "row": 2,
            "col": 3
          },
          {
            "row": 2,
            "col": 2
          },
          {
            "row": 1,
            "col": 2
          },
          {
            "row": 0,
            "col": 2
          },
          {
            "row": 0,
            "col": 3
          },
          {
            "row": 0,
            "col": 4
          }
        ]
      },
      {
        "color": "blue",
        "coordinates": [
          {
            "row": 3,
            "col": 3
          },
          {
            "row": 4,
            "col": 3
          },
          {
            "row": 4,
            "col": 4
          }
        ]
      },
      {
        "color": "green",
        "coordinates": [
          {
            "row": 2,
            "col": 1
          },
          {
            "row": 3,
            "col": 1
          },
          {
            "row": 3,
            "col": 2
          },
          {
            "row": 4,
            "col": 2
          },
          {
            "row": 4,
            "col": 1
          },
          {
            "row": 4,
            "col": 0
          },
          {
            "row": 3,
            "col": 0
          },
          {
            "row": 2,
            "col": 0
          }
        ]
      },
      {
        "color": "yellow",
        "coordinates": [
          {
            "row": 1,
            "col": 3
          },
          {
            "row": 1,
            "col": 4
          },
          {
            "row": 2,
            "col": 4
          },
          {
            "row": 3,
            "col": 4
          }
        ]
      },
      {
        "color": "orange",
        "coordinates": [
          {
            "row": 0,
            "col": 0
          },
          {
            "row": 1,
            "col": 0
          },
          {
            "row": 1,
            "col": 1
          },
          {
            "row": 0,
            "col": 1
          }
        ]
      }
    ]
  },
  {
    "id": 11,
    "gridSize": 5,
    "difficulty": "easy",
    "winRule": "all_pairs_connected",
    "optimalMoves": 5,
    "pairs": [
      {
        "id": "p_11_red",
        "color": "red",
        "start": {
          "row": 3,
          "col": 3
        },
        "end": {
          "row": 2,
          "col": 3
        }
      },
      {
        "id": "p_11_blue",
        "color": "blue",
        "start": {
          "row": 0,
          "col": 2
        },
        "end": {
          "row": 2,
          "col": 0
        }
      },
      {
        "id": "p_11_green",
        "color": "green",
        "start": {
          "row": 1,
          "col": 3
        },
        "end": {
          "row": 1,
          "col": 4
        }
      },
      {
        "id": "p_11_yellow",
        "color": "yellow",
        "start": {
          "row": 3,
          "col": 0
        },
        "end": {
          "row": 4,
          "col": 4
        }
      },
      {
        "id": "p_11_orange",
        "color": "orange",
        "start": {
          "row": 2,
          "col": 2
        },
        "end": {
          "row": 3,
          "col": 2
        }
      }
    ],
    "solution": [
      {
        "color": "red",
        "coordinates": [
          {
            "row": 3,
            "col": 3
          },
          {
            "row": 3,
            "col": 4
          },
          {
            "row": 2,
            "col": 4
          },
          {
            "row": 2,
            "col": 3
          }
        ]
      },
      {
        "color": "blue",
        "coordinates": [
          {
            "row": 0,
            "col": 2
          },
          {
            "row": 1,
            "col": 2
          },
          {
            "row": 1,
            "col": 1
          },
          {
            "row": 0,
            "col": 1
          },
          {
            "row": 0,
            "col": 0
          },
          {
            "row": 1,
            "col": 0
          },
          {
            "row": 2,
            "col": 0
          }
        ]
      },
      {
        "color": "green",
        "coordinates": [
          {
            "row": 1,
            "col": 3
          },
          {
            "row": 0,
            "col": 3
          },
          {
            "row": 0,
            "col": 4
          },
          {
            "row": 1,
            "col": 4
          }
        ]
      },
      {
        "color": "yellow",
        "coordinates": [
          {
            "row": 3,
            "col": 0
          },
          {
            "row": 4,
            "col": 0
          },
          {
            "row": 4,
            "col": 1
          },
          {
            "row": 4,
            "col": 2
          },
          {
            "row": 4,
            "col": 3
          },
          {
            "row": 4,
            "col": 4
          }
        ]
      },
      {
        "color": "orange",
        "coordinates": [
          {
            "row": 2,
            "col": 2
          },
          {
            "row": 2,
            "col": 1
          },
          {
            "row": 3,
            "col": 1
          },
          {
            "row": 3,
            "col": 2
          }
        ]
      }
    ]
  },
  {
    "id": 12,
    "gridSize": 5,
    "difficulty": "easy",
    "winRule": "all_pairs_connected",
    "optimalMoves": 5,
    "pairs": [
      {
        "id": "p_12_red",
        "color": "red",
        "start": {
          "row": 3,
          "col": 3
        },
        "end": {
          "row": 4,
          "col": 0
        }
      },
      {
        "id": "p_12_blue",
        "color": "blue",
        "start": {
          "row": 1,
          "col": 0
        },
        "end": {
          "row": 0,
          "col": 3
        }
      },
      {
        "id": "p_12_green",
        "color": "green",
        "start": {
          "row": 3,
          "col": 0
        },
        "end": {
          "row": 2,
          "col": 1
        }
      },
      {
        "id": "p_12_yellow",
        "color": "yellow",
        "start": {
          "row": 1,
          "col": 1
        },
        "end": {
          "row": 2,
          "col": 2
        }
      },
      {
        "id": "p_12_orange",
        "color": "orange",
        "start": {
          "row": 0,
          "col": 4
        },
        "end": {
          "row": 1,
          "col": 3
        }
      }
    ],
    "solution": [
      {
        "color": "red",
        "coordinates": [
          {
            "row": 3,
            "col": 3
          },
          {
            "row": 3,
            "col": 4
          },
          {
            "row": 4,
            "col": 4
          },
          {
            "row": 4,
            "col": 3
          },
          {
            "row": 4,
            "col": 2
          },
          {
            "row": 3,
            "col": 2
          },
          {
            "row": 3,
            "col": 1
          },
          {
            "row": 4,
            "col": 1
          },
          {
            "row": 4,
            "col": 0
          }
        ]
      },
      {
        "color": "blue",
        "coordinates": [
          {
            "row": 1,
            "col": 0
          },
          {
            "row": 0,
            "col": 0
          },
          {
            "row": 0,
            "col": 1
          },
          {
            "row": 0,
            "col": 2
          },
          {
            "row": 0,
            "col": 3
          }
        ]
      },
      {
        "color": "green",
        "coordinates": [
          {
            "row": 3,
            "col": 0
          },
          {
            "row": 2,
            "col": 0
          },
          {
            "row": 2,
            "col": 1
          }
        ]
      },
      {
        "color": "yellow",
        "coordinates": [
          {
            "row": 1,
            "col": 1
          },
          {
            "row": 1,
            "col": 2
          },
          {
            "row": 2,
            "col": 2
          }
        ]
      },
      {
        "color": "orange",
        "coordinates": [
          {
            "row": 0,
            "col": 4
          },
          {
            "row": 1,
            "col": 4
          },
          {
            "row": 2,
            "col": 4
          },
          {
            "row": 2,
            "col": 3
          },
          {
            "row": 1,
            "col": 3
          }
        ]
      }
    ]
  },
  {
    "id": 13,
    "gridSize": 5,
    "difficulty": "easy",
    "winRule": "all_pairs_connected",
    "optimalMoves": 5,
    "pairs": [
      {
        "id": "p_13_red",
        "color": "red",
        "start": {
          "row": 3,
          "col": 2
        },
        "end": {
          "row": 4,
          "col": 2
        }
      },
      {
        "id": "p_13_blue",
        "color": "blue",
        "start": {
          "row": 0,
          "col": 1
        },
        "end": {
          "row": 0,
          "col": 4
        }
      },
      {
        "id": "p_13_green",
        "color": "green",
        "start": {
          "row": 3,
          "col": 3
        },
        "end": {
          "row": 2,
          "col": 4
        }
      },
      {
        "id": "p_13_yellow",
        "color": "yellow",
        "start": {
          "row": 0,
          "col": 0
        },
        "end": {
          "row": 2,
          "col": 0
        }
      },
      {
        "id": "p_13_orange",
        "color": "orange",
        "start": {
          "row": 1,
          "col": 4
        },
        "end": {
          "row": 2,
          "col": 3
        }
      }
    ],
    "solution": [
      {
        "color": "red",
        "coordinates": [
          {
            "row": 3,
            "col": 2
          },
          {
            "row": 3,
            "col": 1
          },
          {
            "row": 3,
            "col": 0
          },
          {
            "row": 4,
            "col": 0
          },
          {
            "row": 4,
            "col": 1
          },
          {
            "row": 4,
            "col": 2
          }
        ]
      },
      {
        "color": "blue",
        "coordinates": [
          {
            "row": 0,
            "col": 1
          },
          {
            "row": 0,
            "col": 2
          },
          {
            "row": 0,
            "col": 3
          },
          {
            "row": 0,
            "col": 4
          }
        ]
      },
      {
        "color": "green",
        "coordinates": [
          {
            "row": 3,
            "col": 3
          },
          {
            "row": 4,
            "col": 3
          },
          {
            "row": 4,
            "col": 4
          },
          {
            "row": 3,
            "col": 4
          },
          {
            "row": 2,
            "col": 4
          }
        ]
      },
      {
        "color": "yellow",
        "coordinates": [
          {
            "row": 0,
            "col": 0
          },
          {
            "row": 1,
            "col": 0
          },
          {
            "row": 1,
            "col": 1
          },
          {
            "row": 2,
            "col": 1
          },
          {
            "row": 2,
            "col": 0
          }
        ]
      },
      {
        "color": "orange",
        "coordinates": [
          {
            "row": 1,
            "col": 4
          },
          {
            "row": 1,
            "col": 3
          },
          {
            "row": 1,
            "col": 2
          },
          {
            "row": 2,
            "col": 2
          },
          {
            "row": 2,
            "col": 3
          }
        ]
      }
    ]
  },
  {
    "id": 14,
    "gridSize": 5,
    "difficulty": "easy",
    "winRule": "all_pairs_connected",
    "optimalMoves": 5,
    "pairs": [
      {
        "id": "p_14_red",
        "color": "red",
        "start": {
          "row": 1,
          "col": 0
        },
        "end": {
          "row": 0,
          "col": 0
        }
      },
      {
        "id": "p_14_blue",
        "color": "blue",
        "start": {
          "row": 3,
          "col": 1
        },
        "end": {
          "row": 4,
          "col": 0
        }
      },
      {
        "id": "p_14_green",
        "color": "green",
        "start": {
          "row": 0,
          "col": 3
        },
        "end": {
          "row": 3,
          "col": 3
        }
      },
      {
        "id": "p_14_yellow",
        "color": "yellow",
        "start": {
          "row": 1,
          "col": 3
        },
        "end": {
          "row": 0,
          "col": 4
        }
      },
      {
        "id": "p_14_orange",
        "color": "orange",
        "start": {
          "row": 4,
          "col": 1
        },
        "end": {
          "row": 3,
          "col": 4
        }
      }
    ],
    "solution": [
      {
        "color": "red",
        "coordinates": [
          {
            "row": 1,
            "col": 0
          },
          {
            "row": 1,
            "col": 1
          },
          {
            "row": 0,
            "col": 1
          },
          {
            "row": 0,
            "col": 0
          }
        ]
      },
      {
        "color": "blue",
        "coordinates": [
          {
            "row": 3,
            "col": 1
          },
          {
            "row": 2,
            "col": 1
          },
          {
            "row": 2,
            "col": 0
          },
          {
            "row": 3,
            "col": 0
          },
          {
            "row": 4,
            "col": 0
          }
        ]
      },
      {
        "color": "green",
        "coordinates": [
          {
            "row": 0,
            "col": 3
          },
          {
            "row": 0,
            "col": 2
          },
          {
            "row": 1,
            "col": 2
          },
          {
            "row": 2,
            "col": 2
          },
          {
            "row": 3,
            "col": 2
          },
          {
            "row": 3,
            "col": 3
          }
        ]
      },
      {
        "color": "yellow",
        "coordinates": [
          {
            "row": 1,
            "col": 3
          },
          {
            "row": 2,
            "col": 3
          },
          {
            "row": 2,
            "col": 4
          },
          {
            "row": 1,
            "col": 4
          },
          {
            "row": 0,
            "col": 4
          }
        ]
      },
      {
        "color": "orange",
        "coordinates": [
          {
            "row": 4,
            "col": 1
          },
          {
            "row": 4,
            "col": 2
          },
          {
            "row": 4,
            "col": 3
          },
          {
            "row": 4,
            "col": 4
          },
          {
            "row": 3,
            "col": 4
          }
        ]
      }
    ]
  },
  {
    "id": 15,
    "gridSize": 5,
    "difficulty": "easy",
    "winRule": "all_pairs_connected",
    "optimalMoves": 5,
    "pairs": [
      {
        "id": "p_15_red",
        "color": "red",
        "start": {
          "row": 1,
          "col": 2
        },
        "end": {
          "row": 1,
          "col": 4
        }
      },
      {
        "id": "p_15_blue",
        "color": "blue",
        "start": {
          "row": 4,
          "col": 2
        },
        "end": {
          "row": 4,
          "col": 4
        }
      },
      {
        "id": "p_15_green",
        "color": "green",
        "start": {
          "row": 1,
          "col": 1
        },
        "end": {
          "row": 2,
          "col": 2
        }
      },
      {
        "id": "p_15_yellow",
        "color": "yellow",
        "start": {
          "row": 0,
          "col": 4
        },
        "end": {
          "row": 0,
          "col": 0
        }
      },
      {
        "id": "p_15_orange",
        "color": "orange",
        "start": {
          "row": 4,
          "col": 1
        },
        "end": {
          "row": 1,
          "col": 0
        }
      }
    ],
    "solution": [
      {
        "color": "red",
        "coordinates": [
          {
            "row": 1,
            "col": 2
          },
          {
            "row": 1,
            "col": 3
          },
          {
            "row": 2,
            "col": 3
          },
          {
            "row": 2,
            "col": 4
          },
          {
            "row": 1,
            "col": 4
          }
        ]
      },
      {
        "color": "blue",
        "coordinates": [
          {
            "row": 4,
            "col": 2
          },
          {
            "row": 4,
            "col": 3
          },
          {
            "row": 3,
            "col": 3
          },
          {
            "row": 3,
            "col": 4
          },
          {
            "row": 4,
            "col": 4
          }
        ]
      },
      {
        "color": "green",
        "coordinates": [
          {
            "row": 1,
            "col": 1
          },
          {
            "row": 2,
            "col": 1
          },
          {
            "row": 3,
            "col": 1
          },
          {
            "row": 3,
            "col": 2
          },
          {
            "row": 2,
            "col": 2
          }
        ]
      },
      {
        "color": "yellow",
        "coordinates": [
          {
            "row": 0,
            "col": 4
          },
          {
            "row": 0,
            "col": 3
          },
          {
            "row": 0,
            "col": 2
          },
          {
            "row": 0,
            "col": 1
          },
          {
            "row": 0,
            "col": 0
          }
        ]
      },
      {
        "color": "orange",
        "coordinates": [
          {
            "row": 4,
            "col": 1
          },
          {
            "row": 4,
            "col": 0
          },
          {
            "row": 3,
            "col": 0
          },
          {
            "row": 2,
            "col": 0
          },
          {
            "row": 1,
            "col": 0
          }
        ]
      }
    ]
  },
  {
    "id": 16,
    "gridSize": 6,
    "difficulty": "medium",
    "winRule": "all_pairs_connected",
    "optimalMoves": 5,
    "pairs": [
      {
        "id": "p_16_red",
        "color": "red",
        "start": {
          "row": 5,
          "col": 3
        },
        "end": {
          "row": 5,
          "col": 0
        }
      },
      {
        "id": "p_16_blue",
        "color": "blue",
        "start": {
          "row": 0,
          "col": 3
        },
        "end": {
          "row": 0,
          "col": 4
        }
      },
      {
        "id": "p_16_green",
        "color": "green",
        "start": {
          "row": 2,
          "col": 5
        },
        "end": {
          "row": 5,
          "col": 5
        }
      },
      {
        "id": "p_16_yellow",
        "color": "yellow",
        "start": {
          "row": 2,
          "col": 3
        },
        "end": {
          "row": 3,
          "col": 1
        }
      },
      {
        "id": "p_16_orange",
        "color": "orange",
        "start": {
          "row": 0,
          "col": 2
        },
        "end": {
          "row": 3,
          "col": 0
        }
      }
    ],
    "solution": [
      {
        "color": "red",
        "coordinates": [
          {
            "row": 5,
            "col": 3
          },
          {
            "row": 4,
            "col": 3
          },
          {
            "row": 3,
            "col": 3
          },
          {
            "row": 3,
            "col": 2
          },
          {
            "row": 4,
            "col": 2
          },
          {
            "row": 5,
            "col": 2
          },
          {
            "row": 5,
            "col": 1
          },
          {
            "row": 4,
            "col": 1
          },
          {
            "row": 4,
            "col": 0
          },
          {
            "row": 5,
            "col": 0
          }
        ]
      },
      {
        "color": "blue",
        "coordinates": [
          {
            "row": 0,
            "col": 3
          },
          {
            "row": 1,
            "col": 3
          },
          {
            "row": 1,
            "col": 4
          },
          {
            "row": 1,
            "col": 5
          },
          {
            "row": 0,
            "col": 5
          },
          {
            "row": 0,
            "col": 4
          }
        ]
      },
      {
        "color": "green",
        "coordinates": [
          {
            "row": 2,
            "col": 5
          },
          {
            "row": 2,
            "col": 4
          },
          {
            "row": 3,
            "col": 4
          },
          {
            "row": 3,
            "col": 5
          },
          {
            "row": 4,
            "col": 5
          },
          {
            "row": 4,
            "col": 4
          },
          {
            "row": 5,
            "col": 4
          },
          {
            "row": 5,
            "col": 5
          }
        ]
      },
      {
        "color": "yellow",
        "coordinates": [
          {
            "row": 2,
            "col": 3
          },
          {
            "row": 2,
            "col": 2
          },
          {
            "row": 1,
            "col": 2
          },
          {
            "row": 1,
            "col": 1
          },
          {
            "row": 2,
            "col": 1
          },
          {
            "row": 3,
            "col": 1
          }
        ]
      },
      {
        "color": "orange",
        "coordinates": [
          {
            "row": 0,
            "col": 2
          },
          {
            "row": 0,
            "col": 1
          },
          {
            "row": 0,
            "col": 0
          },
          {
            "row": 1,
            "col": 0
          },
          {
            "row": 2,
            "col": 0
          },
          {
            "row": 3,
            "col": 0
          }
        ]
      }
    ]
  },
  {
    "id": 17,
    "gridSize": 6,
    "difficulty": "medium",
    "winRule": "all_pairs_connected",
    "optimalMoves": 5,
    "pairs": [
      {
        "id": "p_17_red",
        "color": "red",
        "start": {
          "row": 4,
          "col": 5
        },
        "end": {
          "row": 3,
          "col": 5
        }
      },
      {
        "id": "p_17_blue",
        "color": "blue",
        "start": {
          "row": 5,
          "col": 2
        },
        "end": {
          "row": 2,
          "col": 0
        }
      },
      {
        "id": "p_17_green",
        "color": "green",
        "start": {
          "row": 2,
          "col": 2
        },
        "end": {
          "row": 4,
          "col": 2
        }
      },
      {
        "id": "p_17_yellow",
        "color": "yellow",
        "start": {
          "row": 0,
          "col": 5
        },
        "end": {
          "row": 1,
          "col": 5
        }
      },
      {
        "id": "p_17_orange",
        "color": "orange",
        "start": {
          "row": 2,
          "col": 1
        },
        "end": {
          "row": 0,
          "col": 3
        }
      }
    ],
    "solution": [
      {
        "color": "red",
        "coordinates": [
          {
            "row": 4,
            "col": 5
          },
          {
            "row": 5,
            "col": 5
          },
          {
            "row": 5,
            "col": 4
          },
          {
            "row": 5,
            "col": 3
          },
          {
            "row": 4,
            "col": 3
          },
          {
            "row": 4,
            "col": 4
          },
          {
            "row": 3,
            "col": 4
          },
          {
            "row": 3,
            "col": 5
          }
        ]
      },
      {
        "color": "blue",
        "coordinates": [
          {
            "row": 5,
            "col": 2
          },
          {
            "row": 5,
            "col": 1
          },
          {
            "row": 5,
            "col": 0
          },
          {
            "row": 4,
            "col": 0
          },
          {
            "row": 4,
            "col": 1
          },
          {
            "row": 3,
            "col": 1
          },
          {
            "row": 3,
            "col": 0
          },
          {
            "row": 2,
            "col": 0
          }
        ]
      },
      {
        "color": "green",
        "coordinates": [
          {
            "row": 2,
            "col": 2
          },
          {
            "row": 1,
            "col": 2
          },
          {
            "row": 1,
            "col": 3
          },
          {
            "row": 2,
            "col": 3
          },
          {
            "row": 3,
            "col": 3
          },
          {
            "row": 3,
            "col": 2
          },
          {
            "row": 4,
            "col": 2
          }
        ]
      },
      {
        "color": "yellow",
        "coordinates": [
          {
            "row": 0,
            "col": 5
          },
          {
            "row": 0,
            "col": 4
          },
          {
            "row": 1,
            "col": 4
          },
          {
            "row": 2,
            "col": 4
          },
          {
            "row": 2,
            "col": 5
          },
          {
            "row": 1,
            "col": 5
          }
        ]
      },
      {
        "color": "orange",
        "coordinates": [
          {
            "row": 2,
            "col": 1
          },
          {
            "row": 1,
            "col": 1
          },
          {
            "row": 1,
            "col": 0
          },
          {
            "row": 0,
            "col": 0
          },
          {
            "row": 0,
            "col": 1
          },
          {
            "row": 0,
            "col": 2
          },
          {
            "row": 0,
            "col": 3
          }
        ]
      }
    ]
  },
  {
    "id": 18,
    "gridSize": 6,
    "difficulty": "medium",
    "winRule": "all_pairs_connected",
    "optimalMoves": 5,
    "pairs": [
      {
        "id": "p_18_red",
        "color": "red",
        "start": {
          "row": 4,
          "col": 1
        },
        "end": {
          "row": 5,
          "col": 3
        }
      },
      {
        "id": "p_18_blue",
        "color": "blue",
        "start": {
          "row": 0,
          "col": 0
        },
        "end": {
          "row": 0,
          "col": 4
        }
      },
      {
        "id": "p_18_green",
        "color": "green",
        "start": {
          "row": 1,
          "col": 4
        },
        "end": {
          "row": 3,
          "col": 1
        }
      },
      {
        "id": "p_18_yellow",
        "color": "yellow",
        "start": {
          "row": 3,
          "col": 3
        },
        "end": {
          "row": 0,
          "col": 5
        }
      },
      {
        "id": "p_18_orange",
        "color": "orange",
        "start": {
          "row": 5,
          "col": 2
        },
        "end": {
          "row": 2,
          "col": 1
        }
      }
    ],
    "solution": [
      {
        "color": "red",
        "coordinates": [
          {
            "row": 4,
            "col": 1
          },
          {
            "row": 4,
            "col": 2
          },
          {
            "row": 4,
            "col": 3
          },
          {
            "row": 4,
            "col": 4
          },
          {
            "row": 4,
            "col": 5
          },
          {
            "row": 5,
            "col": 5
          },
          {
            "row": 5,
            "col": 4
          },
          {
            "row": 5,
            "col": 3
          }
        ]
      },
      {
        "color": "blue",
        "coordinates": [
          {
            "row": 0,
            "col": 0
          },
          {
            "row": 1,
            "col": 0
          },
          {
            "row": 1,
            "col": 1
          },
          {
            "row": 0,
            "col": 1
          },
          {
            "row": 0,
            "col": 2
          },
          {
            "row": 0,
            "col": 3
          },
          {
            "row": 0,
            "col": 4
          }
        ]
      },
      {
        "color": "green",
        "coordinates": [
          {
            "row": 1,
            "col": 4
          },
          {
            "row": 1,
            "col": 3
          },
          {
            "row": 1,
            "col": 2
          },
          {
            "row": 2,
            "col": 2
          },
          {
            "row": 3,
            "col": 2
          },
          {
            "row": 3,
            "col": 1
          }
        ]
      },
      {
        "color": "yellow",
        "coordinates": [
          {
            "row": 3,
            "col": 3
          },
          {
            "row": 2,
            "col": 3
          },
          {
            "row": 2,
            "col": 4
          },
          {
            "row": 3,
            "col": 4
          },
          {
            "row": 3,
            "col": 5
          },
          {
            "row": 2,
            "col": 5
          },
          {
            "row": 1,
            "col": 5
          },
          {
            "row": 0,
            "col": 5
          }
        ]
      },
      {
        "color": "orange",
        "coordinates": [
          {
            "row": 5,
            "col": 2
          },
          {
            "row": 5,
            "col": 1
          },
          {
            "row": 5,
            "col": 0
          },
          {
            "row": 4,
            "col": 0
          },
          {
            "row": 3,
            "col": 0
          },
          {
            "row": 2,
            "col": 0
          },
          {
            "row": 2,
            "col": 1
          }
        ]
      }
    ]
  },
  {
    "id": 19,
    "gridSize": 6,
    "difficulty": "medium",
    "winRule": "all_pairs_connected",
    "optimalMoves": 5,
    "pairs": [
      {
        "id": "p_19_red",
        "color": "red",
        "start": {
          "row": 4,
          "col": 1
        },
        "end": {
          "row": 4,
          "col": 2
        }
      },
      {
        "id": "p_19_blue",
        "color": "blue",
        "start": {
          "row": 2,
          "col": 0
        },
        "end": {
          "row": 0,
          "col": 3
        }
      },
      {
        "id": "p_19_green",
        "color": "green",
        "start": {
          "row": 0,
          "col": 4
        },
        "end": {
          "row": 1,
          "col": 4
        }
      },
      {
        "id": "p_19_yellow",
        "color": "yellow",
        "start": {
          "row": 0,
          "col": 1
        },
        "end": {
          "row": 0,
          "col": 0
        }
      },
      {
        "id": "p_19_orange",
        "color": "orange",
        "start": {
          "row": 5,
          "col": 3
        },
        "end": {
          "row": 4,
          "col": 5
        }
      }
    ],
    "solution": [
      {
        "color": "red",
        "coordinates": [
          {
            "row": 4,
            "col": 1
          },
          {
            "row": 4,
            "col": 0
          },
          {
            "row": 5,
            "col": 0
          },
          {
            "row": 5,
            "col": 1
          },
          {
            "row": 5,
            "col": 2
          },
          {
            "row": 4,
            "col": 2
          }
        ]
      },
      {
        "color": "blue",
        "coordinates": [
          {
            "row": 2,
            "col": 0
          },
          {
            "row": 3,
            "col": 0
          },
          {
            "row": 3,
            "col": 1
          },
          {
            "row": 3,
            "col": 2
          },
          {
            "row": 3,
            "col": 3
          },
          {
            "row": 2,
            "col": 3
          },
          {
            "row": 1,
            "col": 3
          },
          {
            "row": 0,
            "col": 3
          }
        ]
      },
      {
        "color": "green",
        "coordinates": [
          {
            "row": 0,
            "col": 4
          },
          {
            "row": 0,
            "col": 5
          },
          {
            "row": 1,
            "col": 5
          },
          {
            "row": 2,
            "col": 5
          },
          {
            "row": 3,
            "col": 5
          },
          {
            "row": 3,
            "col": 4
          },
          {
            "row": 2,
            "col": 4
          },
          {
            "row": 1,
            "col": 4
          }
        ]
      },
      {
        "color": "yellow",
        "coordinates": [
          {
            "row": 0,
            "col": 1
          },
          {
            "row": 0,
            "col": 2
          },
          {
            "row": 1,
            "col": 2
          },
          {
            "row": 2,
            "col": 2
          },
          {
            "row": 2,
            "col": 1
          },
          {
            "row": 1,
            "col": 1
          },
          {
            "row": 1,
            "col": 0
          },
          {
            "row": 0,
            "col": 0
          }
        ]
      },
      {
        "color": "orange",
        "coordinates": [
          {
            "row": 5,
            "col": 3
          },
          {
            "row": 4,
            "col": 3
          },
          {
            "row": 4,
            "col": 4
          },
          {
            "row": 5,
            "col": 4
          },
          {
            "row": 5,
            "col": 5
          },
          {
            "row": 4,
            "col": 5
          }
        ]
      }
    ]
  },
  {
    "id": 20,
    "gridSize": 6,
    "difficulty": "medium",
    "winRule": "all_pairs_connected",
    "optimalMoves": 5,
    "pairs": [
      {
        "id": "p_20_red",
        "color": "red",
        "start": {
          "row": 1,
          "col": 0
        },
        "end": {
          "row": 0,
          "col": 3
        }
      },
      {
        "id": "p_20_blue",
        "color": "blue",
        "start": {
          "row": 0,
          "col": 5
        },
        "end": {
          "row": 2,
          "col": 4
        }
      },
      {
        "id": "p_20_green",
        "color": "green",
        "start": {
          "row": 1,
          "col": 5
        },
        "end": {
          "row": 3,
          "col": 1
        }
      },
      {
        "id": "p_20_yellow",
        "color": "yellow",
        "start": {
          "row": 5,
          "col": 1
        },
        "end": {
          "row": 1,
          "col": 1
        }
      },
      {
        "id": "p_20_orange",
        "color": "orange",
        "start": {
          "row": 4,
          "col": 1
        },
        "end": {
          "row": 5,
          "col": 2
        }
      }
    ],
    "solution": [
      {
        "color": "red",
        "coordinates": [
          {
            "row": 1,
            "col": 0
          },
          {
            "row": 0,
            "col": 0
          },
          {
            "row": 0,
            "col": 1
          },
          {
            "row": 0,
            "col": 2
          },
          {
            "row": 0,
            "col": 3
          }
        ]
      },
      {
        "color": "blue",
        "coordinates": [
          {
            "row": 0,
            "col": 5
          },
          {
            "row": 0,
            "col": 4
          },
          {
            "row": 1,
            "col": 4
          },
          {
            "row": 1,
            "col": 3
          },
          {
            "row": 2,
            "col": 3
          },
          {
            "row": 2,
            "col": 4
          }
        ]
      },
      {
        "color": "green",
        "coordinates": [
          {
            "row": 1,
            "col": 5
          },
          {
            "row": 2,
            "col": 5
          },
          {
            "row": 3,
            "col": 5
          },
          {
            "row": 3,
            "col": 4
          },
          {
            "row": 3,
            "col": 3
          },
          {
            "row": 3,
            "col": 2
          },
          {
            "row": 3,
            "col": 1
          }
        ]
      },
      {
        "color": "yellow",
        "coordinates": [
          {
            "row": 5,
            "col": 1
          },
          {
            "row": 5,
            "col": 0
          },
          {
            "row": 4,
            "col": 0
          },
          {
            "row": 3,
            "col": 0
          },
          {
            "row": 2,
            "col": 0
          },
          {
            "row": 2,
            "col": 1
          },
          {
            "row": 2,
            "col": 2
          },
          {
            "row": 1,
            "col": 2
          },
          {
            "row": 1,
            "col": 1
          }
        ]
      },
      {
        "color": "orange",
        "coordinates": [
          {
            "row": 4,
            "col": 1
          },
          {
            "row": 4,
            "col": 2
          },
          {
            "row": 4,
            "col": 3
          },
          {
            "row": 4,
            "col": 4
          },
          {
            "row": 4,
            "col": 5
          },
          {
            "row": 5,
            "col": 5
          },
          {
            "row": 5,
            "col": 4
          },
          {
            "row": 5,
            "col": 3
          },
          {
            "row": 5,
            "col": 2
          }
        ]
      }
    ]
  },
  {
    "id": 21,
    "gridSize": 6,
    "difficulty": "medium",
    "winRule": "all_pairs_connected",
    "optimalMoves": 5,
    "pairs": [
      {
        "id": "p_21_red",
        "color": "red",
        "start": {
          "row": 2,
          "col": 5
        },
        "end": {
          "row": 1,
          "col": 2
        }
      },
      {
        "id": "p_21_blue",
        "color": "blue",
        "start": {
          "row": 0,
          "col": 1
        },
        "end": {
          "row": 0,
          "col": 5
        }
      },
      {
        "id": "p_21_green",
        "color": "green",
        "start": {
          "row": 5,
          "col": 5
        },
        "end": {
          "row": 5,
          "col": 0
        }
      },
      {
        "id": "p_21_yellow",
        "color": "yellow",
        "start": {
          "row": 0,
          "col": 0
        },
        "end": {
          "row": 2,
          "col": 2
        }
      },
      {
        "id": "p_21_orange",
        "color": "orange",
        "start": {
          "row": 2,
          "col": 0
        },
        "end": {
          "row": 3,
          "col": 3
        }
      }
    ],
    "solution": [
      {
        "color": "red",
        "coordinates": [
          {
            "row": 2,
            "col": 5
          },
          {
            "row": 2,
            "col": 4
          },
          {
            "row": 2,
            "col": 3
          },
          {
            "row": 1,
            "col": 3
          },
          {
            "row": 1,
            "col": 2
          }
        ]
      },
      {
        "color": "blue",
        "coordinates": [
          {
            "row": 0,
            "col": 1
          },
          {
            "row": 0,
            "col": 2
          },
          {
            "row": 0,
            "col": 3
          },
          {
            "row": 0,
            "col": 4
          },
          {
            "row": 1,
            "col": 4
          },
          {
            "row": 1,
            "col": 5
          },
          {
            "row": 0,
            "col": 5
          }
        ]
      },
      {
        "color": "green",
        "coordinates": [
          {
            "row": 5,
            "col": 5
          },
          {
            "row": 4,
            "col": 5
          },
          {
            "row": 3,
            "col": 5
          },
          {
            "row": 3,
            "col": 4
          },
          {
            "row": 4,
            "col": 4
          },
          {
            "row": 5,
            "col": 4
          },
          {
            "row": 5,
            "col": 3
          },
          {
            "row": 5,
            "col": 2
          },
          {
            "row": 5,
            "col": 1
          },
          {
            "row": 4,
            "col": 1
          },
          {
            "row": 4,
            "col": 0
          },
          {
            "row": 5,
            "col": 0
          }
        ]
      },
      {
        "color": "yellow",
        "coordinates": [
          {
            "row": 0,
            "col": 0
          },
          {
            "row": 1,
            "col": 0
          },
          {
            "row": 1,
            "col": 1
          },
          {
            "row": 2,
            "col": 1
          },
          {
            "row": 2,
            "col": 2
          }
        ]
      },
      {
        "color": "orange",
        "coordinates": [
          {
            "row": 2,
            "col": 0
          },
          {
            "row": 3,
            "col": 0
          },
          {
            "row": 3,
            "col": 1
          },
          {
            "row": 3,
            "col": 2
          },
          {
            "row": 4,
            "col": 2
          },
          {
            "row": 4,
            "col": 3
          },
          {
            "row": 3,
            "col": 3
          }
        ]
      }
    ]
  },
  {
    "id": 22,
    "gridSize": 6,
    "difficulty": "medium",
    "winRule": "all_pairs_connected",
    "optimalMoves": 5,
    "pairs": [
      {
        "id": "p_22_red",
        "color": "red",
        "start": {
          "row": 0,
          "col": 2
        },
        "end": {
          "row": 0,
          "col": 5
        }
      },
      {
        "id": "p_22_blue",
        "color": "blue",
        "start": {
          "row": 5,
          "col": 5
        },
        "end": {
          "row": 2,
          "col": 3
        }
      },
      {
        "id": "p_22_green",
        "color": "green",
        "start": {
          "row": 5,
          "col": 1
        },
        "end": {
          "row": 5,
          "col": 0
        }
      },
      {
        "id": "p_22_yellow",
        "color": "yellow",
        "start": {
          "row": 3,
          "col": 1
        },
        "end": {
          "row": 0,
          "col": 0
        }
      },
      {
        "id": "p_22_orange",
        "color": "orange",
        "start": {
          "row": 4,
          "col": 3
        },
        "end": {
          "row": 2,
          "col": 1
        }
      }
    ],
    "solution": [
      {
        "color": "red",
        "coordinates": [
          {
            "row": 0,
            "col": 2
          },
          {
            "row": 0,
            "col": 1
          },
          {
            "row": 1,
            "col": 1
          },
          {
            "row": 1,
            "col": 2
          },
          {
            "row": 1,
            "col": 3
          },
          {
            "row": 0,
            "col": 3
          },
          {
            "row": 0,
            "col": 4
          },
          {
            "row": 0,
            "col": 5
          }
        ]
      },
      {
        "color": "blue",
        "coordinates": [
          {
            "row": 5,
            "col": 5
          },
          {
            "row": 4,
            "col": 5
          },
          {
            "row": 3,
            "col": 5
          },
          {
            "row": 2,
            "col": 5
          },
          {
            "row": 1,
            "col": 5
          },
          {
            "row": 1,
            "col": 4
          },
          {
            "row": 2,
            "col": 4
          },
          {
            "row": 2,
            "col": 3
          }
        ]
      },
      {
        "color": "green",
        "coordinates": [
          {
            "row": 5,
            "col": 1
          },
          {
            "row": 5,
            "col": 2
          },
          {
            "row": 4,
            "col": 2
          },
          {
            "row": 4,
            "col": 1
          },
          {
            "row": 4,
            "col": 0
          },
          {
            "row": 5,
            "col": 0
          }
        ]
      },
      {
        "color": "yellow",
        "coordinates": [
          {
            "row": 3,
            "col": 1
          },
          {
            "row": 3,
            "col": 0
          },
          {
            "row": 2,
            "col": 0
          },
          {
            "row": 1,
            "col": 0
          },
          {
            "row": 0,
            "col": 0
          }
        ]
      },
      {
        "color": "orange",
        "coordinates": [
          {
            "row": 4,
            "col": 3
          },
          {
            "row": 5,
            "col": 3
          },
          {
            "row": 5,
            "col": 4
          },
          {
            "row": 4,
            "col": 4
          },
          {
            "row": 3,
            "col": 4
          },
          {
            "row": 3,
            "col": 3
          },
          {
            "row": 3,
            "col": 2
          },
          {
            "row": 2,
            "col": 2
          },
          {
            "row": 2,
            "col": 1
          }
        ]
      }
    ]
  },
  {
    "id": 23,
    "gridSize": 6,
    "difficulty": "medium",
    "winRule": "all_pairs_connected",
    "optimalMoves": 5,
    "pairs": [
      {
        "id": "p_23_red",
        "color": "red",
        "start": {
          "row": 5,
          "col": 3
        },
        "end": {
          "row": 5,
          "col": 2
        }
      },
      {
        "id": "p_23_blue",
        "color": "blue",
        "start": {
          "row": 2,
          "col": 3
        },
        "end": {
          "row": 3,
          "col": 4
        }
      },
      {
        "id": "p_23_green",
        "color": "green",
        "start": {
          "row": 1,
          "col": 4
        },
        "end": {
          "row": 2,
          "col": 0
        }
      },
      {
        "id": "p_23_yellow",
        "color": "yellow",
        "start": {
          "row": 0,
          "col": 4
        },
        "end": {
          "row": 1,
          "col": 5
        }
      },
      {
        "id": "p_23_orange",
        "color": "orange",
        "start": {
          "row": 4,
          "col": 1
        },
        "end": {
          "row": 5,
          "col": 1
        }
      }
    ],
    "solution": [
      {
        "color": "red",
        "coordinates": [
          {
            "row": 5,
            "col": 3
          },
          {
            "row": 4,
            "col": 3
          },
          {
            "row": 3,
            "col": 3
          },
          {
            "row": 3,
            "col": 2
          },
          {
            "row": 4,
            "col": 2
          },
          {
            "row": 5,
            "col": 2
          }
        ]
      },
      {
        "color": "blue",
        "coordinates": [
          {
            "row": 2,
            "col": 3
          },
          {
            "row": 2,
            "col": 4
          },
          {
            "row": 2,
            "col": 5
          },
          {
            "row": 3,
            "col": 5
          },
          {
            "row": 4,
            "col": 5
          },
          {
            "row": 5,
            "col": 5
          },
          {
            "row": 5,
            "col": 4
          },
          {
            "row": 4,
            "col": 4
          },
          {
            "row": 3,
            "col": 4
          }
        ]
      },
      {
        "color": "green",
        "coordinates": [
          {
            "row": 1,
            "col": 4
          },
          {
            "row": 1,
            "col": 3
          },
          {
            "row": 0,
            "col": 3
          },
          {
            "row": 0,
            "col": 2
          },
          {
            "row": 1,
            "col": 2
          },
          {
            "row": 2,
            "col": 2
          },
          {
            "row": 2,
            "col": 1
          },
          {
            "row": 1,
            "col": 1
          },
          {
            "row": 0,
            "col": 1
          },
          {
            "row": 0,
            "col": 0
          },
          {
            "row": 1,
            "col": 0
          },
          {
            "row": 2,
            "col": 0
          }
        ]
      },
      {
        "color": "yellow",
        "coordinates": [
          {
            "row": 0,
            "col": 4
          },
          {
            "row": 0,
            "col": 5
          },
          {
            "row": 1,
            "col": 5
          }
        ]
      },
      {
        "color": "orange",
        "coordinates": [
          {
            "row": 4,
            "col": 1
          },
          {
            "row": 3,
            "col": 1
          },
          {
            "row": 3,
            "col": 0
          },
          {
            "row": 4,
            "col": 0
          },
          {
            "row": 5,
            "col": 0
          },
          {
            "row": 5,
            "col": 1
          }
        ]
      }
    ]
  },
  {
    "id": 24,
    "gridSize": 6,
    "difficulty": "medium",
    "winRule": "all_pairs_connected",
    "optimalMoves": 5,
    "pairs": [
      {
        "id": "p_24_red",
        "color": "red",
        "start": {
          "row": 2,
          "col": 5
        },
        "end": {
          "row": 2,
          "col": 1
        }
      },
      {
        "id": "p_24_blue",
        "color": "blue",
        "start": {
          "row": 3,
          "col": 3
        },
        "end": {
          "row": 0,
          "col": 3
        }
      },
      {
        "id": "p_24_green",
        "color": "green",
        "start": {
          "row": 1,
          "col": 1
        },
        "end": {
          "row": 2,
          "col": 0
        }
      },
      {
        "id": "p_24_yellow",
        "color": "yellow",
        "start": {
          "row": 5,
          "col": 0
        },
        "end": {
          "row": 4,
          "col": 1
        }
      },
      {
        "id": "p_24_orange",
        "color": "orange",
        "start": {
          "row": 5,
          "col": 5
        },
        "end": {
          "row": 5,
          "col": 1
        }
      }
    ],
    "solution": [
      {
        "color": "red",
        "coordinates": [
          {
            "row": 2,
            "col": 5
          },
          {
            "row": 3,
            "col": 5
          },
          {
            "row": 4,
            "col": 5
          },
          {
            "row": 4,
            "col": 4
          },
          {
            "row": 4,
            "col": 3
          },
          {
            "row": 4,
            "col": 2
          },
          {
            "row": 3,
            "col": 2
          },
          {
            "row": 2,
            "col": 2
          },
          {
            "row": 2,
            "col": 1
          }
        ]
      },
      {
        "color": "blue",
        "coordinates": [
          {
            "row": 3,
            "col": 3
          },
          {
            "row": 3,
            "col": 4
          },
          {
            "row": 2,
            "col": 4
          },
          {
            "row": 2,
            "col": 3
          },
          {
            "row": 1,
            "col": 3
          },
          {
            "row": 1,
            "col": 4
          },
          {
            "row": 1,
            "col": 5
          },
          {
            "row": 0,
            "col": 5
          },
          {
            "row": 0,
            "col": 4
          },
          {
            "row": 0,
            "col": 3
          }
        ]
      },
      {
        "color": "green",
        "coordinates": [
          {
            "row": 1,
            "col": 1
          },
          {
            "row": 1,
            "col": 2
          },
          {
            "row": 0,
            "col": 2
          },
          {
            "row": 0,
            "col": 1
          },
          {
            "row": 0,
            "col": 0
          },
          {
            "row": 1,
            "col": 0
          },
          {
            "row": 2,
            "col": 0
          }
        ]
      },
      {
        "color": "yellow",
        "coordinates": [
          {
            "row": 5,
            "col": 0
          },
          {
            "row": 4,
            "col": 0
          },
          {
            "row": 3,
            "col": 0
          },
          {
            "row": 3,
            "col": 1
          },
          {
            "row": 4,
            "col": 1
          }
        ]
      },
      {
        "color": "orange",
        "coordinates": [
          {
            "row": 5,
            "col": 5
          },
          {
            "row": 5,
            "col": 4
          },
          {
            "row": 5,
            "col": 3
          },
          {
            "row": 5,
            "col": 2
          },
          {
            "row": 5,
            "col": 1
          }
        ]
      }
    ]
  },
  {
    "id": 25,
    "gridSize": 6,
    "difficulty": "medium",
    "winRule": "all_pairs_connected",
    "optimalMoves": 5,
    "pairs": [
      {
        "id": "p_25_red",
        "color": "red",
        "start": {
          "row": 5,
          "col": 5
        },
        "end": {
          "row": 0,
          "col": 5
        }
      },
      {
        "id": "p_25_blue",
        "color": "blue",
        "start": {
          "row": 3,
          "col": 4
        },
        "end": {
          "row": 2,
          "col": 0
        }
      },
      {
        "id": "p_25_green",
        "color": "green",
        "start": {
          "row": 2,
          "col": 4
        },
        "end": {
          "row": 0,
          "col": 3
        }
      },
      {
        "id": "p_25_yellow",
        "color": "yellow",
        "start": {
          "row": 3,
          "col": 0
        },
        "end": {
          "row": 5,
          "col": 0
        }
      },
      {
        "id": "p_25_orange",
        "color": "orange",
        "start": {
          "row": 0,
          "col": 2
        },
        "end": {
          "row": 0,
          "col": 0
        }
      }
    ],
    "solution": [
      {
        "color": "red",
        "coordinates": [
          {
            "row": 5,
            "col": 5
          },
          {
            "row": 4,
            "col": 5
          },
          {
            "row": 3,
            "col": 5
          },
          {
            "row": 2,
            "col": 5
          },
          {
            "row": 1,
            "col": 5
          },
          {
            "row": 1,
            "col": 4
          },
          {
            "row": 0,
            "col": 4
          },
          {
            "row": 0,
            "col": 5
          }
        ]
      },
      {
        "color": "blue",
        "coordinates": [
          {
            "row": 3,
            "col": 4
          },
          {
            "row": 3,
            "col": 3
          },
          {
            "row": 3,
            "col": 2
          },
          {
            "row": 3,
            "col": 1
          },
          {
            "row": 2,
            "col": 1
          },
          {
            "row": 2,
            "col": 0
          }
        ]
      },
      {
        "color": "green",
        "coordinates": [
          {
            "row": 2,
            "col": 4
          },
          {
            "row": 2,
            "col": 3
          },
          {
            "row": 2,
            "col": 2
          },
          {
            "row": 1,
            "col": 2
          },
          {
            "row": 1,
            "col": 3
          },
          {
            "row": 0,
            "col": 3
          }
        ]
      },
      {
        "color": "yellow",
        "coordinates": [
          {
            "row": 3,
            "col": 0
          },
          {
            "row": 4,
            "col": 0
          },
          {
            "row": 4,
            "col": 1
          },
          {
            "row": 4,
            "col": 2
          },
          {
            "row": 4,
            "col": 3
          },
          {
            "row": 4,
            "col": 4
          },
          {
            "row": 5,
            "col": 4
          },
          {
            "row": 5,
            "col": 3
          },
          {
            "row": 5,
            "col": 2
          },
          {
            "row": 5,
            "col": 1
          },
          {
            "row": 5,
            "col": 0
          }
        ]
      },
      {
        "color": "orange",
        "coordinates": [
          {
            "row": 0,
            "col": 2
          },
          {
            "row": 0,
            "col": 1
          },
          {
            "row": 1,
            "col": 1
          },
          {
            "row": 1,
            "col": 0
          },
          {
            "row": 0,
            "col": 0
          }
        ]
      }
    ]
  },
  {
    "id": 26,
    "gridSize": 6,
    "difficulty": "medium",
    "winRule": "all_pairs_connected",
    "optimalMoves": 6,
    "pairs": [
      {
        "id": "p_26_red",
        "color": "red",
        "start": {
          "row": 3,
          "col": 0
        },
        "end": {
          "row": 3,
          "col": 3
        }
      },
      {
        "id": "p_26_blue",
        "color": "blue",
        "start": {
          "row": 0,
          "col": 5
        },
        "end": {
          "row": 5,
          "col": 1
        }
      },
      {
        "id": "p_26_green",
        "color": "green",
        "start": {
          "row": 2,
          "col": 4
        },
        "end": {
          "row": 0,
          "col": 3
        }
      },
      {
        "id": "p_26_yellow",
        "color": "yellow",
        "start": {
          "row": 2,
          "col": 0
        },
        "end": {
          "row": 0,
          "col": 2
        }
      },
      {
        "id": "p_26_orange",
        "color": "orange",
        "start": {
          "row": 5,
          "col": 0
        },
        "end": {
          "row": 3,
          "col": 4
        }
      },
      {
        "id": "p_26_purple",
        "color": "purple",
        "start": {
          "row": 1,
          "col": 3
        },
        "end": {
          "row": 2,
          "col": 1
        }
      }
    ],
    "solution": [
      {
        "color": "red",
        "coordinates": [
          {
            "row": 3,
            "col": 0
          },
          {
            "row": 3,
            "col": 1
          },
          {
            "row": 3,
            "col": 2
          },
          {
            "row": 2,
            "col": 2
          },
          {
            "row": 2,
            "col": 3
          },
          {
            "row": 3,
            "col": 3
          }
        ]
      },
      {
        "color": "blue",
        "coordinates": [
          {
            "row": 0,
            "col": 5
          },
          {
            "row": 1,
            "col": 5
          },
          {
            "row": 2,
            "col": 5
          },
          {
            "row": 3,
            "col": 5
          },
          {
            "row": 4,
            "col": 5
          },
          {
            "row": 5,
            "col": 5
          },
          {
            "row": 5,
            "col": 4
          },
          {
            "row": 5,
            "col": 3
          },
          {
            "row": 5,
            "col": 2
          },
          {
            "row": 5,
            "col": 1
          }
        ]
      },
      {
        "color": "green",
        "coordinates": [
          {
            "row": 2,
            "col": 4
          },
          {
            "row": 1,
            "col": 4
          },
          {
            "row": 0,
            "col": 4
          },
          {
            "row": 0,
            "col": 3
          }
        ]
      },
      {
        "color": "yellow",
        "coordinates": [
          {
            "row": 2,
            "col": 0
          },
          {
            "row": 1,
            "col": 0
          },
          {
            "row": 0,
            "col": 0
          },
          {
            "row": 0,
            "col": 1
          },
          {
            "row": 0,
            "col": 2
          }
        ]
      },
      {
        "color": "orange",
        "coordinates": [
          {
            "row": 5,
            "col": 0
          },
          {
            "row": 4,
            "col": 0
          },
          {
            "row": 4,
            "col": 1
          },
          {
            "row": 4,
            "col": 2
          },
          {
            "row": 4,
            "col": 3
          },
          {
            "row": 4,
            "col": 4
          },
          {
            "row": 3,
            "col": 4
          }
        ]
      },
      {
        "color": "purple",
        "coordinates": [
          {
            "row": 1,
            "col": 3
          },
          {
            "row": 1,
            "col": 2
          },
          {
            "row": 1,
            "col": 1
          },
          {
            "row": 2,
            "col": 1
          }
        ]
      }
    ]
  },
  {
    "id": 27,
    "gridSize": 6,
    "difficulty": "medium",
    "winRule": "all_pairs_connected",
    "optimalMoves": 6,
    "pairs": [
      {
        "id": "p_27_red",
        "color": "red",
        "start": {
          "row": 2,
          "col": 0
        },
        "end": {
          "row": 3,
          "col": 0
        }
      },
      {
        "id": "p_27_blue",
        "color": "blue",
        "start": {
          "row": 0,
          "col": 3
        },
        "end": {
          "row": 0,
          "col": 5
        }
      },
      {
        "id": "p_27_green",
        "color": "green",
        "start": {
          "row": 0,
          "col": 0
        },
        "end": {
          "row": 0,
          "col": 2
        }
      },
      {
        "id": "p_27_yellow",
        "color": "yellow",
        "start": {
          "row": 3,
          "col": 5
        },
        "end": {
          "row": 4,
          "col": 5
        }
      },
      {
        "id": "p_27_orange",
        "color": "orange",
        "start": {
          "row": 1,
          "col": 3
        },
        "end": {
          "row": 3,
          "col": 3
        }
      },
      {
        "id": "p_27_purple",
        "color": "purple",
        "start": {
          "row": 1,
          "col": 2
        },
        "end": {
          "row": 1,
          "col": 0
        }
      }
    ],
    "solution": [
      {
        "color": "red",
        "coordinates": [
          {
            "row": 2,
            "col": 0
          },
          {
            "row": 2,
            "col": 1
          },
          {
            "row": 3,
            "col": 1
          },
          {
            "row": 4,
            "col": 1
          },
          {
            "row": 5,
            "col": 1
          },
          {
            "row": 5,
            "col": 0
          },
          {
            "row": 4,
            "col": 0
          },
          {
            "row": 3,
            "col": 0
          }
        ]
      },
      {
        "color": "blue",
        "coordinates": [
          {
            "row": 0,
            "col": 3
          },
          {
            "row": 0,
            "col": 4
          },
          {
            "row": 1,
            "col": 4
          },
          {
            "row": 2,
            "col": 4
          },
          {
            "row": 2,
            "col": 5
          },
          {
            "row": 1,
            "col": 5
          },
          {
            "row": 0,
            "col": 5
          }
        ]
      },
      {
        "color": "green",
        "coordinates": [
          {
            "row": 0,
            "col": 0
          },
          {
            "row": 0,
            "col": 1
          },
          {
            "row": 0,
            "col": 2
          }
        ]
      },
      {
        "color": "yellow",
        "coordinates": [
          {
            "row": 3,
            "col": 5
          },
          {
            "row": 3,
            "col": 4
          },
          {
            "row": 4,
            "col": 4
          },
          {
            "row": 4,
            "col": 3
          },
          {
            "row": 4,
            "col": 2
          },
          {
            "row": 5,
            "col": 2
          },
          {
            "row": 5,
            "col": 3
          },
          {
            "row": 5,
            "col": 4
          },
          {
            "row": 5,
            "col": 5
          },
          {
            "row": 4,
            "col": 5
          }
        ]
      },
      {
        "color": "orange",
        "coordinates": [
          {
            "row": 1,
            "col": 3
          },
          {
            "row": 2,
            "col": 3
          },
          {
            "row": 2,
            "col": 2
          },
          {
            "row": 3,
            "col": 2
          },
          {
            "row": 3,
            "col": 3
          }
        ]
      },
      {
        "color": "purple",
        "coordinates": [
          {
            "row": 1,
            "col": 2
          },
          {
            "row": 1,
            "col": 1
          },
          {
            "row": 1,
            "col": 0
          }
        ]
      }
    ]
  },
  {
    "id": 28,
    "gridSize": 6,
    "difficulty": "medium",
    "winRule": "all_pairs_connected",
    "optimalMoves": 6,
    "pairs": [
      {
        "id": "p_28_red",
        "color": "red",
        "start": {
          "row": 4,
          "col": 4
        },
        "end": {
          "row": 4,
          "col": 2
        }
      },
      {
        "id": "p_28_blue",
        "color": "blue",
        "start": {
          "row": 3,
          "col": 5
        },
        "end": {
          "row": 0,
          "col": 5
        }
      },
      {
        "id": "p_28_green",
        "color": "green",
        "start": {
          "row": 1,
          "col": 4
        },
        "end": {
          "row": 2,
          "col": 1
        }
      },
      {
        "id": "p_28_yellow",
        "color": "yellow",
        "start": {
          "row": 1,
          "col": 2
        },
        "end": {
          "row": 0,
          "col": 2
        }
      },
      {
        "id": "p_28_orange",
        "color": "orange",
        "start": {
          "row": 4,
          "col": 5
        },
        "end": {
          "row": 5,
          "col": 0
        }
      },
      {
        "id": "p_28_purple",
        "color": "purple",
        "start": {
          "row": 0,
          "col": 0
        },
        "end": {
          "row": 4,
          "col": 0
        }
      }
    ],
    "solution": [
      {
        "color": "red",
        "coordinates": [
          {
            "row": 4,
            "col": 4
          },
          {
            "row": 4,
            "col": 3
          },
          {
            "row": 3,
            "col": 3
          },
          {
            "row": 3,
            "col": 2
          },
          {
            "row": 4,
            "col": 2
          }
        ]
      },
      {
        "color": "blue",
        "coordinates": [
          {
            "row": 3,
            "col": 5
          },
          {
            "row": 3,
            "col": 4
          },
          {
            "row": 2,
            "col": 4
          },
          {
            "row": 2,
            "col": 5
          },
          {
            "row": 1,
            "col": 5
          },
          {
            "row": 0,
            "col": 5
          }
        ]
      },
      {
        "color": "green",
        "coordinates": [
          {
            "row": 1,
            "col": 4
          },
          {
            "row": 0,
            "col": 4
          },
          {
            "row": 0,
            "col": 3
          },
          {
            "row": 1,
            "col": 3
          },
          {
            "row": 2,
            "col": 3
          },
          {
            "row": 2,
            "col": 2
          },
          {
            "row": 2,
            "col": 1
          }
        ]
      },
      {
        "color": "yellow",
        "coordinates": [
          {
            "row": 1,
            "col": 2
          },
          {
            "row": 1,
            "col": 1
          },
          {
            "row": 0,
            "col": 1
          },
          {
            "row": 0,
            "col": 2
          }
        ]
      },
      {
        "color": "orange",
        "coordinates": [
          {
            "row": 4,
            "col": 5
          },
          {
            "row": 5,
            "col": 5
          },
          {
            "row": 5,
            "col": 4
          },
          {
            "row": 5,
            "col": 3
          },
          {
            "row": 5,
            "col": 2
          },
          {
            "row": 5,
            "col": 1
          },
          {
            "row": 5,
            "col": 0
          }
        ]
      },
      {
        "color": "purple",
        "coordinates": [
          {
            "row": 0,
            "col": 0
          },
          {
            "row": 1,
            "col": 0
          },
          {
            "row": 2,
            "col": 0
          },
          {
            "row": 3,
            "col": 0
          },
          {
            "row": 3,
            "col": 1
          },
          {
            "row": 4,
            "col": 1
          },
          {
            "row": 4,
            "col": 0
          }
        ]
      }
    ]
  },
  {
    "id": 29,
    "gridSize": 6,
    "difficulty": "medium",
    "winRule": "all_pairs_connected",
    "optimalMoves": 6,
    "pairs": [
      {
        "id": "p_29_red",
        "color": "red",
        "start": {
          "row": 2,
          "col": 0
        },
        "end": {
          "row": 5,
          "col": 2
        }
      },
      {
        "id": "p_29_blue",
        "color": "blue",
        "start": {
          "row": 3,
          "col": 4
        },
        "end": {
          "row": 4,
          "col": 5
        }
      },
      {
        "id": "p_29_green",
        "color": "green",
        "start": {
          "row": 3,
          "col": 5
        },
        "end": {
          "row": 2,
          "col": 3
        }
      },
      {
        "id": "p_29_yellow",
        "color": "yellow",
        "start": {
          "row": 1,
          "col": 5
        },
        "end": {
          "row": 3,
          "col": 2
        }
      },
      {
        "id": "p_29_orange",
        "color": "orange",
        "start": {
          "row": 3,
          "col": 3
        },
        "end": {
          "row": 2,
          "col": 1
        }
      },
      {
        "id": "p_29_purple",
        "color": "purple",
        "start": {
          "row": 5,
          "col": 5
        },
        "end": {
          "row": 5,
          "col": 3
        }
      }
    ],
    "solution": [
      {
        "color": "red",
        "coordinates": [
          {
            "row": 2,
            "col": 0
          },
          {
            "row": 3,
            "col": 0
          },
          {
            "row": 4,
            "col": 0
          },
          {
            "row": 5,
            "col": 0
          },
          {
            "row": 5,
            "col": 1
          },
          {
            "row": 5,
            "col": 2
          }
        ]
      },
      {
        "color": "blue",
        "coordinates": [
          {
            "row": 3,
            "col": 4
          },
          {
            "row": 4,
            "col": 4
          },
          {
            "row": 4,
            "col": 5
          }
        ]
      },
      {
        "color": "green",
        "coordinates": [
          {
            "row": 3,
            "col": 5
          },
          {
            "row": 2,
            "col": 5
          },
          {
            "row": 2,
            "col": 4
          },
          {
            "row": 1,
            "col": 4
          },
          {
            "row": 1,
            "col": 3
          },
          {
            "row": 2,
            "col": 3
          }
        ]
      },
      {
        "color": "yellow",
        "coordinates": [
          {
            "row": 1,
            "col": 5
          },
          {
            "row": 0,
            "col": 5
          },
          {
            "row": 0,
            "col": 4
          },
          {
            "row": 0,
            "col": 3
          },
          {
            "row": 0,
            "col": 2
          },
          {
            "row": 0,
            "col": 1
          },
          {
            "row": 0,
            "col": 0
          },
          {
            "row": 1,
            "col": 0
          },
          {
            "row": 1,
            "col": 1
          },
          {
            "row": 1,
            "col": 2
          },
          {
            "row": 2,
            "col": 2
          },
          {
            "row": 3,
            "col": 2
          }
        ]
      },
      {
        "color": "orange",
        "coordinates": [
          {
            "row": 3,
            "col": 3
          },
          {
            "row": 4,
            "col": 3
          },
          {
            "row": 4,
            "col": 2
          },
          {
            "row": 4,
            "col": 1
          },
          {
            "row": 3,
            "col": 1
          },
          {
            "row": 2,
            "col": 1
          }
        ]
      },
      {
        "color": "purple",
        "coordinates": [
          {
            "row": 5,
            "col": 5
          },
          {
            "row": 5,
            "col": 4
          },
          {
            "row": 5,
            "col": 3
          }
        ]
      }
    ]
  },
  {
    "id": 30,
    "gridSize": 6,
    "difficulty": "medium",
    "winRule": "all_pairs_connected",
    "optimalMoves": 6,
    "pairs": [
      {
        "id": "p_30_red",
        "color": "red",
        "start": {
          "row": 0,
          "col": 2
        },
        "end": {
          "row": 3,
          "col": 4
        }
      },
      {
        "id": "p_30_blue",
        "color": "blue",
        "start": {
          "row": 5,
          "col": 2
        },
        "end": {
          "row": 5,
          "col": 3
        }
      },
      {
        "id": "p_30_green",
        "color": "green",
        "start": {
          "row": 3,
          "col": 2
        },
        "end": {
          "row": 0,
          "col": 0
        }
      },
      {
        "id": "p_30_yellow",
        "color": "yellow",
        "start": {
          "row": 0,
          "col": 4
        },
        "end": {
          "row": 5,
          "col": 5
        }
      },
      {
        "id": "p_30_orange",
        "color": "orange",
        "start": {
          "row": 4,
          "col": 1
        },
        "end": {
          "row": 3,
          "col": 0
        }
      },
      {
        "id": "p_30_purple",
        "color": "purple",
        "start": {
          "row": 3,
          "col": 3
        },
        "end": {
          "row": 0,
          "col": 1
        }
      }
    ],
    "solution": [
      {
        "color": "red",
        "coordinates": [
          {
            "row": 0,
            "col": 2
          },
          {
            "row": 0,
            "col": 3
          },
          {
            "row": 1,
            "col": 3
          },
          {
            "row": 1,
            "col": 4
          },
          {
            "row": 2,
            "col": 4
          },
          {
            "row": 3,
            "col": 4
          }
        ]
      },
      {
        "color": "blue",
        "coordinates": [
          {
            "row": 5,
            "col": 2
          },
          {
            "row": 4,
            "col": 2
          },
          {
            "row": 4,
            "col": 3
          },
          {
            "row": 4,
            "col": 4
          },
          {
            "row": 5,
            "col": 4
          },
          {
            "row": 5,
            "col": 3
          }
        ]
      },
      {
        "color": "green",
        "coordinates": [
          {
            "row": 3,
            "col": 2
          },
          {
            "row": 3,
            "col": 1
          },
          {
            "row": 2,
            "col": 1
          },
          {
            "row": 2,
            "col": 0
          },
          {
            "row": 1,
            "col": 0
          },
          {
            "row": 0,
            "col": 0
          }
        ]
      },
      {
        "color": "yellow",
        "coordinates": [
          {
            "row": 0,
            "col": 4
          },
          {
            "row": 0,
            "col": 5
          },
          {
            "row": 1,
            "col": 5
          },
          {
            "row": 2,
            "col": 5
          },
          {
            "row": 3,
            "col": 5
          },
          {
            "row": 4,
            "col": 5
          },
          {
            "row": 5,
            "col": 5
          }
        ]
      },
      {
        "color": "orange",
        "coordinates": [
          {
            "row": 4,
            "col": 1
          },
          {
            "row": 5,
            "col": 1
          },
          {
            "row": 5,
            "col": 0
          },
          {
            "row": 4,
            "col": 0
          },
          {
            "row": 3,
            "col": 0
          }
        ]
      },
      {
        "color": "purple",
        "coordinates": [
          {
            "row": 3,
            "col": 3
          },
          {
            "row": 2,
            "col": 3
          },
          {
            "row": 2,
            "col": 2
          },
          {
            "row": 1,
            "col": 2
          },
          {
            "row": 1,
            "col": 1
          },
          {
            "row": 0,
            "col": 1
          }
        ]
      }
    ]
  },
  {
    "id": 31,
    "gridSize": 7,
    "difficulty": "hard",
    "winRule": "all_pairs_connected",
    "optimalMoves": 6,
    "pairs": [
      {
        "id": "p_31_red",
        "color": "red",
        "start": {
          "row": 2,
          "col": 1
        },
        "end": {
          "row": 0,
          "col": 0
        }
      },
      {
        "id": "p_31_blue",
        "color": "blue",
        "start": {
          "row": 0,
          "col": 1
        },
        "end": {
          "row": 2,
          "col": 4
        }
      },
      {
        "id": "p_31_green",
        "color": "green",
        "start": {
          "row": 0,
          "col": 6
        },
        "end": {
          "row": 4,
          "col": 6
        }
      },
      {
        "id": "p_31_yellow",
        "color": "yellow",
        "start": {
          "row": 6,
          "col": 2
        },
        "end": {
          "row": 2,
          "col": 0
        }
      },
      {
        "id": "p_31_orange",
        "color": "orange",
        "start": {
          "row": 6,
          "col": 3
        },
        "end": {
          "row": 4,
          "col": 4
        }
      },
      {
        "id": "p_31_purple",
        "color": "purple",
        "start": {
          "row": 5,
          "col": 4
        },
        "end": {
          "row": 4,
          "col": 5
        }
      }
    ],
    "solution": [
      {
        "color": "red",
        "coordinates": [
          {
            "row": 2,
            "col": 1
          },
          {
            "row": 3,
            "col": 1
          },
          {
            "row": 3,
            "col": 2
          },
          {
            "row": 2,
            "col": 2
          },
          {
            "row": 2,
            "col": 3
          },
          {
            "row": 1,
            "col": 3
          },
          {
            "row": 1,
            "col": 2
          },
          {
            "row": 1,
            "col": 1
          },
          {
            "row": 1,
            "col": 0
          },
          {
            "row": 0,
            "col": 0
          }
        ]
      },
      {
        "color": "blue",
        "coordinates": [
          {
            "row": 0,
            "col": 1
          },
          {
            "row": 0,
            "col": 2
          },
          {
            "row": 0,
            "col": 3
          },
          {
            "row": 0,
            "col": 4
          },
          {
            "row": 0,
            "col": 5
          },
          {
            "row": 1,
            "col": 5
          },
          {
            "row": 1,
            "col": 4
          },
          {
            "row": 2,
            "col": 4
          }
        ]
      },
      {
        "color": "green",
        "coordinates": [
          {
            "row": 0,
            "col": 6
          },
          {
            "row": 1,
            "col": 6
          },
          {
            "row": 2,
            "col": 6
          },
          {
            "row": 2,
            "col": 5
          },
          {
            "row": 3,
            "col": 5
          },
          {
            "row": 3,
            "col": 6
          },
          {
            "row": 4,
            "col": 6
          }
        ]
      },
      {
        "color": "yellow",
        "coordinates": [
          {
            "row": 6,
            "col": 2
          },
          {
            "row": 5,
            "col": 2
          },
          {
            "row": 4,
            "col": 2
          },
          {
            "row": 4,
            "col": 1
          },
          {
            "row": 5,
            "col": 1
          },
          {
            "row": 6,
            "col": 1
          },
          {
            "row": 6,
            "col": 0
          },
          {
            "row": 5,
            "col": 0
          },
          {
            "row": 4,
            "col": 0
          },
          {
            "row": 3,
            "col": 0
          },
          {
            "row": 2,
            "col": 0
          }
        ]
      },
      {
        "color": "orange",
        "coordinates": [
          {
            "row": 6,
            "col": 3
          },
          {
            "row": 5,
            "col": 3
          },
          {
            "row": 4,
            "col": 3
          },
          {
            "row": 3,
            "col": 3
          },
          {
            "row": 3,
            "col": 4
          },
          {
            "row": 4,
            "col": 4
          }
        ]
      },
      {
        "color": "purple",
        "coordinates": [
          {
            "row": 5,
            "col": 4
          },
          {
            "row": 6,
            "col": 4
          },
          {
            "row": 6,
            "col": 5
          },
          {
            "row": 6,
            "col": 6
          },
          {
            "row": 5,
            "col": 6
          },
          {
            "row": 5,
            "col": 5
          },
          {
            "row": 4,
            "col": 5
          }
        ]
      }
    ]
  },
  {
    "id": 32,
    "gridSize": 7,
    "difficulty": "hard",
    "winRule": "all_pairs_connected",
    "optimalMoves": 6,
    "pairs": [
      {
        "id": "p_32_red",
        "color": "red",
        "start": {
          "row": 1,
          "col": 1
        },
        "end": {
          "row": 1,
          "col": 6
        }
      },
      {
        "id": "p_32_blue",
        "color": "blue",
        "start": {
          "row": 5,
          "col": 5
        },
        "end": {
          "row": 5,
          "col": 6
        }
      },
      {
        "id": "p_32_green",
        "color": "green",
        "start": {
          "row": 5,
          "col": 1
        },
        "end": {
          "row": 4,
          "col": 0
        }
      },
      {
        "id": "p_32_yellow",
        "color": "yellow",
        "start": {
          "row": 3,
          "col": 5
        },
        "end": {
          "row": 2,
          "col": 5
        }
      },
      {
        "id": "p_32_orange",
        "color": "orange",
        "start": {
          "row": 2,
          "col": 4
        },
        "end": {
          "row": 1,
          "col": 3
        }
      },
      {
        "id": "p_32_purple",
        "color": "purple",
        "start": {
          "row": 3,
          "col": 0
        },
        "end": {
          "row": 0,
          "col": 1
        }
      }
    ],
    "solution": [
      {
        "color": "red",
        "coordinates": [
          {
            "row": 1,
            "col": 1
          },
          {
            "row": 1,
            "col": 2
          },
          {
            "row": 0,
            "col": 2
          },
          {
            "row": 0,
            "col": 3
          },
          {
            "row": 0,
            "col": 4
          },
          {
            "row": 1,
            "col": 4
          },
          {
            "row": 1,
            "col": 5
          },
          {
            "row": 0,
            "col": 5
          },
          {
            "row": 0,
            "col": 6
          },
          {
            "row": 1,
            "col": 6
          }
        ]
      },
      {
        "color": "blue",
        "coordinates": [
          {
            "row": 5,
            "col": 5
          },
          {
            "row": 5,
            "col": 4
          },
          {
            "row": 6,
            "col": 4
          },
          {
            "row": 6,
            "col": 5
          },
          {
            "row": 6,
            "col": 6
          },
          {
            "row": 5,
            "col": 6
          }
        ]
      },
      {
        "color": "green",
        "coordinates": [
          {
            "row": 5,
            "col": 1
          },
          {
            "row": 5,
            "col": 2
          },
          {
            "row": 5,
            "col": 3
          },
          {
            "row": 6,
            "col": 3
          },
          {
            "row": 6,
            "col": 2
          },
          {
            "row": 6,
            "col": 1
          },
          {
            "row": 6,
            "col": 0
          },
          {
            "row": 5,
            "col": 0
          },
          {
            "row": 4,
            "col": 0
          }
        ]
      },
      {
        "color": "yellow",
        "coordinates": [
          {
            "row": 3,
            "col": 5
          },
          {
            "row": 4,
            "col": 5
          },
          {
            "row": 4,
            "col": 6
          },
          {
            "row": 3,
            "col": 6
          },
          {
            "row": 2,
            "col": 6
          },
          {
            "row": 2,
            "col": 5
          }
        ]
      },
      {
        "color": "orange",
        "coordinates": [
          {
            "row": 2,
            "col": 4
          },
          {
            "row": 3,
            "col": 4
          },
          {
            "row": 4,
            "col": 4
          },
          {
            "row": 4,
            "col": 3
          },
          {
            "row": 3,
            "col": 3
          },
          {
            "row": 2,
            "col": 3
          },
          {
            "row": 1,
            "col": 3
          }
        ]
      },
      {
        "color": "purple",
        "coordinates": [
          {
            "row": 3,
            "col": 0
          },
          {
            "row": 3,
            "col": 1
          },
          {
            "row": 4,
            "col": 1
          },
          {
            "row": 4,
            "col": 2
          },
          {
            "row": 3,
            "col": 2
          },
          {
            "row": 2,
            "col": 2
          },
          {
            "row": 2,
            "col": 1
          },
          {
            "row": 2,
            "col": 0
          },
          {
            "row": 1,
            "col": 0
          },
          {
            "row": 0,
            "col": 0
          },
          {
            "row": 0,
            "col": 1
          }
        ]
      }
    ]
  },
  {
    "id": 33,
    "gridSize": 7,
    "difficulty": "hard",
    "winRule": "all_pairs_connected",
    "optimalMoves": 6,
    "pairs": [
      {
        "id": "p_33_red",
        "color": "red",
        "start": {
          "row": 3,
          "col": 0
        },
        "end": {
          "row": 4,
          "col": 0
        }
      },
      {
        "id": "p_33_blue",
        "color": "blue",
        "start": {
          "row": 6,
          "col": 5
        },
        "end": {
          "row": 6,
          "col": 0
        }
      },
      {
        "id": "p_33_green",
        "color": "green",
        "start": {
          "row": 6,
          "col": 6
        },
        "end": {
          "row": 4,
          "col": 6
        }
      },
      {
        "id": "p_33_yellow",
        "color": "yellow",
        "start": {
          "row": 4,
          "col": 4
        },
        "end": {
          "row": 1,
          "col": 4
        }
      },
      {
        "id": "p_33_orange",
        "color": "orange",
        "start": {
          "row": 3,
          "col": 4
        },
        "end": {
          "row": 2,
          "col": 0
        }
      },
      {
        "id": "p_33_purple",
        "color": "purple",
        "start": {
          "row": 1,
          "col": 6
        },
        "end": {
          "row": 0,
          "col": 0
        }
      }
    ],
    "solution": [
      {
        "color": "red",
        "coordinates": [
          {
            "row": 3,
            "col": 0
          },
          {
            "row": 3,
            "col": 1
          },
          {
            "row": 2,
            "col": 1
          },
          {
            "row": 2,
            "col": 2
          },
          {
            "row": 3,
            "col": 2
          },
          {
            "row": 3,
            "col": 3
          },
          {
            "row": 4,
            "col": 3
          },
          {
            "row": 4,
            "col": 2
          },
          {
            "row": 4,
            "col": 1
          },
          {
            "row": 5,
            "col": 1
          },
          {
            "row": 5,
            "col": 0
          },
          {
            "row": 4,
            "col": 0
          }
        ]
      },
      {
        "color": "blue",
        "coordinates": [
          {
            "row": 6,
            "col": 5
          },
          {
            "row": 5,
            "col": 5
          },
          {
            "row": 5,
            "col": 4
          },
          {
            "row": 6,
            "col": 4
          },
          {
            "row": 6,
            "col": 3
          },
          {
            "row": 5,
            "col": 3
          },
          {
            "row": 5,
            "col": 2
          },
          {
            "row": 6,
            "col": 2
          },
          {
            "row": 6,
            "col": 1
          },
          {
            "row": 6,
            "col": 0
          }
        ]
      },
      {
        "color": "green",
        "coordinates": [
          {
            "row": 6,
            "col": 6
          },
          {
            "row": 5,
            "col": 6
          },
          {
            "row": 4,
            "col": 6
          }
        ]
      },
      {
        "color": "yellow",
        "coordinates": [
          {
            "row": 4,
            "col": 4
          },
          {
            "row": 4,
            "col": 5
          },
          {
            "row": 3,
            "col": 5
          },
          {
            "row": 3,
            "col": 6
          },
          {
            "row": 2,
            "col": 6
          },
          {
            "row": 2,
            "col": 5
          },
          {
            "row": 1,
            "col": 5
          },
          {
            "row": 1,
            "col": 4
          }
        ]
      },
      {
        "color": "orange",
        "coordinates": [
          {
            "row": 3,
            "col": 4
          },
          {
            "row": 2,
            "col": 4
          },
          {
            "row": 2,
            "col": 3
          },
          {
            "row": 1,
            "col": 3
          },
          {
            "row": 1,
            "col": 2
          },
          {
            "row": 1,
            "col": 1
          },
          {
            "row": 1,
            "col": 0
          },
          {
            "row": 2,
            "col": 0
          }
        ]
      },
      {
        "color": "purple",
        "coordinates": [
          {
            "row": 1,
            "col": 6
          },
          {
            "row": 0,
            "col": 6
          },
          {
            "row": 0,
            "col": 5
          },
          {
            "row": 0,
            "col": 4
          },
          {
            "row": 0,
            "col": 3
          },
          {
            "row": 0,
            "col": 2
          },
          {
            "row": 0,
            "col": 1
          },
          {
            "row": 0,
            "col": 0
          }
        ]
      }
    ]
  },
  {
    "id": 34,
    "gridSize": 7,
    "difficulty": "hard",
    "winRule": "all_pairs_connected",
    "optimalMoves": 6,
    "pairs": [
      {
        "id": "p_34_red",
        "color": "red",
        "start": {
          "row": 4,
          "col": 3
        },
        "end": {
          "row": 6,
          "col": 6
        }
      },
      {
        "id": "p_34_blue",
        "color": "blue",
        "start": {
          "row": 0,
          "col": 5
        },
        "end": {
          "row": 3,
          "col": 3
        }
      },
      {
        "id": "p_34_green",
        "color": "green",
        "start": {
          "row": 5,
          "col": 0
        },
        "end": {
          "row": 0,
          "col": 0
        }
      },
      {
        "id": "p_34_yellow",
        "color": "yellow",
        "start": {
          "row": 1,
          "col": 3
        },
        "end": {
          "row": 3,
          "col": 2
        }
      },
      {
        "id": "p_34_orange",
        "color": "orange",
        "start": {
          "row": 6,
          "col": 3
        },
        "end": {
          "row": 5,
          "col": 5
        }
      },
      {
        "id": "p_34_purple",
        "color": "purple",
        "start": {
          "row": 5,
          "col": 1
        },
        "end": {
          "row": 6,
          "col": 0
        }
      }
    ],
    "solution": [
      {
        "color": "red",
        "coordinates": [
          {
            "row": 4,
            "col": 3
          },
          {
            "row": 4,
            "col": 4
          },
          {
            "row": 4,
            "col": 5
          },
          {
            "row": 4,
            "col": 6
          },
          {
            "row": 5,
            "col": 6
          },
          {
            "row": 6,
            "col": 6
          }
        ]
      },
      {
        "color": "blue",
        "coordinates": [
          {
            "row": 0,
            "col": 5
          },
          {
            "row": 0,
            "col": 6
          },
          {
            "row": 1,
            "col": 6
          },
          {
            "row": 2,
            "col": 6
          },
          {
            "row": 3,
            "col": 6
          },
          {
            "row": 3,
            "col": 5
          },
          {
            "row": 3,
            "col": 4
          },
          {
            "row": 3,
            "col": 3
          }
        ]
      },
      {
        "color": "green",
        "coordinates": [
          {
            "row": 5,
            "col": 0
          },
          {
            "row": 4,
            "col": 0
          },
          {
            "row": 3,
            "col": 0
          },
          {
            "row": 3,
            "col": 1
          },
          {
            "row": 2,
            "col": 1
          },
          {
            "row": 2,
            "col": 0
          },
          {
            "row": 1,
            "col": 0
          },
          {
            "row": 1,
            "col": 1
          },
          {
            "row": 1,
            "col": 2
          },
          {
            "row": 0,
            "col": 2
          },
          {
            "row": 0,
            "col": 1
          },
          {
            "row": 0,
            "col": 0
          }
        ]
      },
      {
        "color": "yellow",
        "coordinates": [
          {
            "row": 1,
            "col": 3
          },
          {
            "row": 0,
            "col": 3
          },
          {
            "row": 0,
            "col": 4
          },
          {
            "row": 1,
            "col": 4
          },
          {
            "row": 1,
            "col": 5
          },
          {
            "row": 2,
            "col": 5
          },
          {
            "row": 2,
            "col": 4
          },
          {
            "row": 2,
            "col": 3
          },
          {
            "row": 2,
            "col": 2
          },
          {
            "row": 3,
            "col": 2
          }
        ]
      },
      {
        "color": "orange",
        "coordinates": [
          {
            "row": 6,
            "col": 3
          },
          {
            "row": 5,
            "col": 3
          },
          {
            "row": 5,
            "col": 4
          },
          {
            "row": 6,
            "col": 4
          },
          {
            "row": 6,
            "col": 5
          },
          {
            "row": 5,
            "col": 5
          }
        ]
      },
      {
        "color": "purple",
        "coordinates": [
          {
            "row": 5,
            "col": 1
          },
          {
            "row": 4,
            "col": 1
          },
          {
            "row": 4,
            "col": 2
          },
          {
            "row": 5,
            "col": 2
          },
          {
            "row": 6,
            "col": 2
          },
          {
            "row": 6,
            "col": 1
          },
          {
            "row": 6,
            "col": 0
          }
        ]
      }
    ]
  },
  {
    "id": 35,
    "gridSize": 7,
    "difficulty": "hard",
    "winRule": "all_pairs_connected",
    "optimalMoves": 6,
    "pairs": [
      {
        "id": "p_35_red",
        "color": "red",
        "start": {
          "row": 3,
          "col": 2
        },
        "end": {
          "row": 1,
          "col": 1
        }
      },
      {
        "id": "p_35_blue",
        "color": "blue",
        "start": {
          "row": 0,
          "col": 6
        },
        "end": {
          "row": 0,
          "col": 0
        }
      },
      {
        "id": "p_35_green",
        "color": "green",
        "start": {
          "row": 5,
          "col": 2
        },
        "end": {
          "row": 6,
          "col": 0
        }
      },
      {
        "id": "p_35_yellow",
        "color": "yellow",
        "start": {
          "row": 5,
          "col": 4
        },
        "end": {
          "row": 4,
          "col": 4
        }
      },
      {
        "id": "p_35_orange",
        "color": "orange",
        "start": {
          "row": 3,
          "col": 4
        },
        "end": {
          "row": 2,
          "col": 5
        }
      },
      {
        "id": "p_35_purple",
        "color": "purple",
        "start": {
          "row": 6,
          "col": 6
        },
        "end": {
          "row": 4,
          "col": 0
        }
      }
    ],
    "solution": [
      {
        "color": "red",
        "coordinates": [
          {
            "row": 3,
            "col": 2
          },
          {
            "row": 3,
            "col": 3
          },
          {
            "row": 2,
            "col": 3
          },
          {
            "row": 2,
            "col": 2
          },
          {
            "row": 2,
            "col": 1
          },
          {
            "row": 3,
            "col": 1
          },
          {
            "row": 3,
            "col": 0
          },
          {
            "row": 2,
            "col": 0
          },
          {
            "row": 1,
            "col": 0
          },
          {
            "row": 1,
            "col": 1
          }
        ]
      },
      {
        "color": "blue",
        "coordinates": [
          {
            "row": 0,
            "col": 6
          },
          {
            "row": 0,
            "col": 5
          },
          {
            "row": 0,
            "col": 4
          },
          {
            "row": 0,
            "col": 3
          },
          {
            "row": 1,
            "col": 3
          },
          {
            "row": 1,
            "col": 2
          },
          {
            "row": 0,
            "col": 2
          },
          {
            "row": 0,
            "col": 1
          },
          {
            "row": 0,
            "col": 0
          }
        ]
      },
      {
        "color": "green",
        "coordinates": [
          {
            "row": 5,
            "col": 2
          },
          {
            "row": 6,
            "col": 2
          },
          {
            "row": 6,
            "col": 1
          },
          {
            "row": 5,
            "col": 1
          },
          {
            "row": 5,
            "col": 0
          },
          {
            "row": 6,
            "col": 0
          }
        ]
      },
      {
        "color": "yellow",
        "coordinates": [
          {
            "row": 5,
            "col": 4
          },
          {
            "row": 5,
            "col": 5
          },
          {
            "row": 5,
            "col": 6
          },
          {
            "row": 4,
            "col": 6
          },
          {
            "row": 4,
            "col": 5
          },
          {
            "row": 4,
            "col": 4
          }
        ]
      },
      {
        "color": "orange",
        "coordinates": [
          {
            "row": 3,
            "col": 4
          },
          {
            "row": 3,
            "col": 5
          },
          {
            "row": 3,
            "col": 6
          },
          {
            "row": 2,
            "col": 6
          },
          {
            "row": 1,
            "col": 6
          },
          {
            "row": 1,
            "col": 5
          },
          {
            "row": 1,
            "col": 4
          },
          {
            "row": 2,
            "col": 4
          },
          {
            "row": 2,
            "col": 5
          }
        ]
      },
      {
        "color": "purple",
        "coordinates": [
          {
            "row": 6,
            "col": 6
          },
          {
            "row": 6,
            "col": 5
          },
          {
            "row": 6,
            "col": 4
          },
          {
            "row": 6,
            "col": 3
          },
          {
            "row": 5,
            "col": 3
          },
          {
            "row": 4,
            "col": 3
          },
          {
            "row": 4,
            "col": 2
          },
          {
            "row": 4,
            "col": 1
          },
          {
            "row": 4,
            "col": 0
          }
        ]
      }
    ]
  },
  {
    "id": 36,
    "gridSize": 7,
    "difficulty": "hard",
    "winRule": "all_pairs_connected",
    "optimalMoves": 7,
    "pairs": [
      {
        "id": "p_36_red",
        "color": "red",
        "start": {
          "row": 1,
          "col": 1
        },
        "end": {
          "row": 1,
          "col": 0
        }
      },
      {
        "id": "p_36_blue",
        "color": "blue",
        "start": {
          "row": 4,
          "col": 2
        },
        "end": {
          "row": 2,
          "col": 0
        }
      },
      {
        "id": "p_36_green",
        "color": "green",
        "start": {
          "row": 6,
          "col": 3
        },
        "end": {
          "row": 2,
          "col": 6
        }
      },
      {
        "id": "p_36_yellow",
        "color": "yellow",
        "start": {
          "row": 1,
          "col": 4
        },
        "end": {
          "row": 3,
          "col": 5
        }
      },
      {
        "id": "p_36_orange",
        "color": "orange",
        "start": {
          "row": 5,
          "col": 5
        },
        "end": {
          "row": 6,
          "col": 2
        }
      },
      {
        "id": "p_36_purple",
        "color": "purple",
        "start": {
          "row": 0,
          "col": 4
        },
        "end": {
          "row": 2,
          "col": 5
        }
      },
      {
        "id": "p_36_cyan",
        "color": "cyan",
        "start": {
          "row": 0,
          "col": 3
        },
        "end": {
          "row": 2,
          "col": 1
        }
      }
    ],
    "solution": [
      {
        "color": "red",
        "coordinates": [
          {
            "row": 1,
            "col": 1
          },
          {
            "row": 0,
            "col": 1
          },
          {
            "row": 0,
            "col": 0
          },
          {
            "row": 1,
            "col": 0
          }
        ]
      },
      {
        "color": "blue",
        "coordinates": [
          {
            "row": 4,
            "col": 2
          },
          {
            "row": 4,
            "col": 3
          },
          {
            "row": 3,
            "col": 3
          },
          {
            "row": 3,
            "col": 2
          },
          {
            "row": 3,
            "col": 1
          },
          {
            "row": 4,
            "col": 1
          },
          {
            "row": 4,
            "col": 0
          },
          {
            "row": 3,
            "col": 0
          },
          {
            "row": 2,
            "col": 0
          }
        ]
      },
      {
        "color": "green",
        "coordinates": [
          {
            "row": 6,
            "col": 3
          },
          {
            "row": 6,
            "col": 4
          },
          {
            "row": 6,
            "col": 5
          },
          {
            "row": 6,
            "col": 6
          },
          {
            "row": 5,
            "col": 6
          },
          {
            "row": 4,
            "col": 6
          },
          {
            "row": 3,
            "col": 6
          },
          {
            "row": 2,
            "col": 6
          }
        ]
      },
      {
        "color": "yellow",
        "coordinates": [
          {
            "row": 1,
            "col": 4
          },
          {
            "row": 2,
            "col": 4
          },
          {
            "row": 3,
            "col": 4
          },
          {
            "row": 4,
            "col": 4
          },
          {
            "row": 4,
            "col": 5
          },
          {
            "row": 3,
            "col": 5
          }
        ]
      },
      {
        "color": "orange",
        "coordinates": [
          {
            "row": 5,
            "col": 5
          },
          {
            "row": 5,
            "col": 4
          },
          {
            "row": 5,
            "col": 3
          },
          {
            "row": 5,
            "col": 2
          },
          {
            "row": 5,
            "col": 1
          },
          {
            "row": 5,
            "col": 0
          },
          {
            "row": 6,
            "col": 0
          },
          {
            "row": 6,
            "col": 1
          },
          {
            "row": 6,
            "col": 2
          }
        ]
      },
      {
        "color": "purple",
        "coordinates": [
          {
            "row": 0,
            "col": 4
          },
          {
            "row": 0,
            "col": 5
          },
          {
            "row": 0,
            "col": 6
          },
          {
            "row": 1,
            "col": 6
          },
          {
            "row": 1,
            "col": 5
          },
          {
            "row": 2,
            "col": 5
          }
        ]
      },
      {
        "color": "cyan",
        "coordinates": [
          {
            "row": 0,
            "col": 3
          },
          {
            "row": 0,
            "col": 2
          },
          {
            "row": 1,
            "col": 2
          },
          {
            "row": 1,
            "col": 3
          },
          {
            "row": 2,
            "col": 3
          },
          {
            "row": 2,
            "col": 2
          },
          {
            "row": 2,
            "col": 1
          }
        ]
      }
    ]
  },
  {
    "id": 37,
    "gridSize": 7,
    "difficulty": "hard",
    "winRule": "all_pairs_connected",
    "optimalMoves": 7,
    "pairs": [
      {
        "id": "p_37_red",
        "color": "red",
        "start": {
          "row": 5,
          "col": 3
        },
        "end": {
          "row": 4,
          "col": 0
        }
      },
      {
        "id": "p_37_blue",
        "color": "blue",
        "start": {
          "row": 5,
          "col": 5
        },
        "end": {
          "row": 0,
          "col": 3
        }
      },
      {
        "id": "p_37_green",
        "color": "green",
        "start": {
          "row": 6,
          "col": 3
        },
        "end": {
          "row": 1,
          "col": 5
        }
      },
      {
        "id": "p_37_yellow",
        "color": "yellow",
        "start": {
          "row": 1,
          "col": 0
        },
        "end": {
          "row": 1,
          "col": 1
        }
      },
      {
        "id": "p_37_orange",
        "color": "orange",
        "start": {
          "row": 3,
          "col": 2
        },
        "end": {
          "row": 4,
          "col": 2
        }
      },
      {
        "id": "p_37_purple",
        "color": "purple",
        "start": {
          "row": 0,
          "col": 0
        },
        "end": {
          "row": 0,
          "col": 2
        }
      },
      {
        "id": "p_37_cyan",
        "color": "cyan",
        "start": {
          "row": 1,
          "col": 2
        },
        "end": {
          "row": 3,
          "col": 4
        }
      }
    ],
    "solution": [
      {
        "color": "red",
        "coordinates": [
          {
            "row": 5,
            "col": 3
          },
          {
            "row": 5,
            "col": 2
          },
          {
            "row": 6,
            "col": 2
          },
          {
            "row": 6,
            "col": 1
          },
          {
            "row": 6,
            "col": 0
          },
          {
            "row": 5,
            "col": 0
          },
          {
            "row": 5,
            "col": 1
          },
          {
            "row": 4,
            "col": 1
          },
          {
            "row": 4,
            "col": 0
          }
        ]
      },
      {
        "color": "blue",
        "coordinates": [
          {
            "row": 5,
            "col": 5
          },
          {
            "row": 6,
            "col": 5
          },
          {
            "row": 6,
            "col": 6
          },
          {
            "row": 5,
            "col": 6
          },
          {
            "row": 4,
            "col": 6
          },
          {
            "row": 3,
            "col": 6
          },
          {
            "row": 2,
            "col": 6
          },
          {
            "row": 1,
            "col": 6
          },
          {
            "row": 0,
            "col": 6
          },
          {
            "row": 0,
            "col": 5
          },
          {
            "row": 0,
            "col": 4
          },
          {
            "row": 0,
            "col": 3
          }
        ]
      },
      {
        "color": "green",
        "coordinates": [
          {
            "row": 6,
            "col": 3
          },
          {
            "row": 6,
            "col": 4
          },
          {
            "row": 5,
            "col": 4
          },
          {
            "row": 4,
            "col": 4
          },
          {
            "row": 4,
            "col": 5
          },
          {
            "row": 3,
            "col": 5
          },
          {
            "row": 2,
            "col": 5
          },
          {
            "row": 1,
            "col": 5
          }
        ]
      },
      {
        "color": "yellow",
        "coordinates": [
          {
            "row": 1,
            "col": 0
          },
          {
            "row": 2,
            "col": 0
          },
          {
            "row": 3,
            "col": 0
          },
          {
            "row": 3,
            "col": 1
          },
          {
            "row": 2,
            "col": 1
          },
          {
            "row": 1,
            "col": 1
          }
        ]
      },
      {
        "color": "orange",
        "coordinates": [
          {
            "row": 3,
            "col": 2
          },
          {
            "row": 2,
            "col": 2
          },
          {
            "row": 2,
            "col": 3
          },
          {
            "row": 3,
            "col": 3
          },
          {
            "row": 4,
            "col": 3
          },
          {
            "row": 4,
            "col": 2
          }
        ]
      },
      {
        "color": "purple",
        "coordinates": [
          {
            "row": 0,
            "col": 0
          },
          {
            "row": 0,
            "col": 1
          },
          {
            "row": 0,
            "col": 2
          }
        ]
      },
      {
        "color": "cyan",
        "coordinates": [
          {
            "row": 1,
            "col": 2
          },
          {
            "row": 1,
            "col": 3
          },
          {
            "row": 1,
            "col": 4
          },
          {
            "row": 2,
            "col": 4
          },
          {
            "row": 3,
            "col": 4
          }
        ]
      }
    ]
  },
  {
    "id": 38,
    "gridSize": 7,
    "difficulty": "hard",
    "winRule": "all_pairs_connected",
    "optimalMoves": 7,
    "pairs": [
      {
        "id": "p_38_red",
        "color": "red",
        "start": {
          "row": 3,
          "col": 1
        },
        "end": {
          "row": 6,
          "col": 1
        }
      },
      {
        "id": "p_38_blue",
        "color": "blue",
        "start": {
          "row": 2,
          "col": 3
        },
        "end": {
          "row": 2,
          "col": 6
        }
      },
      {
        "id": "p_38_green",
        "color": "green",
        "start": {
          "row": 3,
          "col": 4
        },
        "end": {
          "row": 6,
          "col": 2
        }
      },
      {
        "id": "p_38_yellow",
        "color": "yellow",
        "start": {
          "row": 3,
          "col": 2
        },
        "end": {
          "row": 5,
          "col": 2
        }
      },
      {
        "id": "p_38_orange",
        "color": "orange",
        "start": {
          "row": 5,
          "col": 5
        },
        "end": {
          "row": 6,
          "col": 5
        }
      },
      {
        "id": "p_38_purple",
        "color": "purple",
        "start": {
          "row": 2,
          "col": 4
        },
        "end": {
          "row": 6,
          "col": 6
        }
      },
      {
        "id": "p_38_cyan",
        "color": "cyan",
        "start": {
          "row": 2,
          "col": 0
        },
        "end": {
          "row": 0,
          "col": 6
        }
      }
    ],
    "solution": [
      {
        "color": "red",
        "coordinates": [
          {
            "row": 3,
            "col": 1
          },
          {
            "row": 3,
            "col": 0
          },
          {
            "row": 4,
            "col": 0
          },
          {
            "row": 5,
            "col": 0
          },
          {
            "row": 6,
            "col": 0
          },
          {
            "row": 6,
            "col": 1
          }
        ]
      },
      {
        "color": "blue",
        "coordinates": [
          {
            "row": 2,
            "col": 3
          },
          {
            "row": 2,
            "col": 2
          },
          {
            "row": 2,
            "col": 1
          },
          {
            "row": 1,
            "col": 1
          },
          {
            "row": 1,
            "col": 2
          },
          {
            "row": 1,
            "col": 3
          },
          {
            "row": 1,
            "col": 4
          },
          {
            "row": 1,
            "col": 5
          },
          {
            "row": 1,
            "col": 6
          },
          {
            "row": 2,
            "col": 6
          }
        ]
      },
      {
        "color": "green",
        "coordinates": [
          {
            "row": 3,
            "col": 4
          },
          {
            "row": 3,
            "col": 3
          },
          {
            "row": 4,
            "col": 3
          },
          {
            "row": 5,
            "col": 3
          },
          {
            "row": 6,
            "col": 3
          },
          {
            "row": 6,
            "col": 2
          }
        ]
      },
      {
        "color": "yellow",
        "coordinates": [
          {
            "row": 3,
            "col": 2
          },
          {
            "row": 4,
            "col": 2
          },
          {
            "row": 4,
            "col": 1
          },
          {
            "row": 5,
            "col": 1
          },
          {
            "row": 5,
            "col": 2
          }
        ]
      },
      {
        "color": "orange",
        "coordinates": [
          {
            "row": 5,
            "col": 5
          },
          {
            "row": 4,
            "col": 5
          },
          {
            "row": 4,
            "col": 4
          },
          {
            "row": 5,
            "col": 4
          },
          {
            "row": 6,
            "col": 4
          },
          {
            "row": 6,
            "col": 5
          }
        ]
      },
      {
        "color": "purple",
        "coordinates": [
          {
            "row": 2,
            "col": 4
          },
          {
            "row": 2,
            "col": 5
          },
          {
            "row": 3,
            "col": 5
          },
          {
            "row": 3,
            "col": 6
          },
          {
            "row": 4,
            "col": 6
          },
          {
            "row": 5,
            "col": 6
          },
          {
            "row": 6,
            "col": 6
          }
        ]
      },
      {
        "color": "cyan",
        "coordinates": [
          {
            "row": 2,
            "col": 0
          },
          {
            "row": 1,
            "col": 0
          },
          {
            "row": 0,
            "col": 0
          },
          {
            "row": 0,
            "col": 1
          },
          {
            "row": 0,
            "col": 2
          },
          {
            "row": 0,
            "col": 3
          },
          {
            "row": 0,
            "col": 4
          },
          {
            "row": 0,
            "col": 5
          },
          {
            "row": 0,
            "col": 6
          }
        ]
      }
    ]
  },
  {
    "id": 39,
    "gridSize": 7,
    "difficulty": "hard",
    "winRule": "all_pairs_connected",
    "optimalMoves": 7,
    "pairs": [
      {
        "id": "p_39_red",
        "color": "red",
        "start": {
          "row": 5,
          "col": 4
        },
        "end": {
          "row": 4,
          "col": 3
        }
      },
      {
        "id": "p_39_blue",
        "color": "blue",
        "start": {
          "row": 3,
          "col": 3
        },
        "end": {
          "row": 4,
          "col": 1
        }
      },
      {
        "id": "p_39_green",
        "color": "green",
        "start": {
          "row": 1,
          "col": 1
        },
        "end": {
          "row": 1,
          "col": 5
        }
      },
      {
        "id": "p_39_yellow",
        "color": "yellow",
        "start": {
          "row": 4,
          "col": 0
        },
        "end": {
          "row": 3,
          "col": 1
        }
      },
      {
        "id": "p_39_orange",
        "color": "orange",
        "start": {
          "row": 6,
          "col": 5
        },
        "end": {
          "row": 4,
          "col": 4
        }
      },
      {
        "id": "p_39_purple",
        "color": "purple",
        "start": {
          "row": 5,
          "col": 0
        },
        "end": {
          "row": 6,
          "col": 0
        }
      },
      {
        "id": "p_39_cyan",
        "color": "cyan",
        "start": {
          "row": 4,
          "col": 6
        },
        "end": {
          "row": 1,
          "col": 0
        }
      }
    ],
    "solution": [
      {
        "color": "red",
        "coordinates": [
          {
            "row": 5,
            "col": 4
          },
          {
            "row": 6,
            "col": 4
          },
          {
            "row": 6,
            "col": 3
          },
          {
            "row": 6,
            "col": 2
          },
          {
            "row": 5,
            "col": 2
          },
          {
            "row": 5,
            "col": 3
          },
          {
            "row": 4,
            "col": 3
          }
        ]
      },
      {
        "color": "blue",
        "coordinates": [
          {
            "row": 3,
            "col": 3
          },
          {
            "row": 2,
            "col": 3
          },
          {
            "row": 2,
            "col": 2
          },
          {
            "row": 3,
            "col": 2
          },
          {
            "row": 4,
            "col": 2
          },
          {
            "row": 4,
            "col": 1
          }
        ]
      },
      {
        "color": "green",
        "coordinates": [
          {
            "row": 1,
            "col": 1
          },
          {
            "row": 1,
            "col": 2
          },
          {
            "row": 1,
            "col": 3
          },
          {
            "row": 1,
            "col": 4
          },
          {
            "row": 2,
            "col": 4
          },
          {
            "row": 3,
            "col": 4
          },
          {
            "row": 3,
            "col": 5
          },
          {
            "row": 2,
            "col": 5
          },
          {
            "row": 1,
            "col": 5
          }
        ]
      },
      {
        "color": "yellow",
        "coordinates": [
          {
            "row": 4,
            "col": 0
          },
          {
            "row": 3,
            "col": 0
          },
          {
            "row": 2,
            "col": 0
          },
          {
            "row": 2,
            "col": 1
          },
          {
            "row": 3,
            "col": 1
          }
        ]
      },
      {
        "color": "orange",
        "coordinates": [
          {
            "row": 6,
            "col": 5
          },
          {
            "row": 6,
            "col": 6
          },
          {
            "row": 5,
            "col": 6
          },
          {
            "row": 5,
            "col": 5
          },
          {
            "row": 4,
            "col": 5
          },
          {
            "row": 4,
            "col": 4
          }
        ]
      },
      {
        "color": "purple",
        "coordinates": [
          {
            "row": 5,
            "col": 0
          },
          {
            "row": 5,
            "col": 1
          },
          {
            "row": 6,
            "col": 1
          },
          {
            "row": 6,
            "col": 0
          }
        ]
      },
      {
        "color": "cyan",
        "coordinates": [
          {
            "row": 4,
            "col": 6
          },
          {
            "row": 3,
            "col": 6
          },
          {
            "row": 2,
            "col": 6
          },
          {
            "row": 1,
            "col": 6
          },
          {
            "row": 0,
            "col": 6
          },
          {
            "row": 0,
            "col": 5
          },
          {
            "row": 0,
            "col": 4
          },
          {
            "row": 0,
            "col": 3
          },
          {
            "row": 0,
            "col": 2
          },
          {
            "row": 0,
            "col": 1
          },
          {
            "row": 0,
            "col": 0
          },
          {
            "row": 1,
            "col": 0
          }
        ]
      }
    ]
  },
  {
    "id": 40,
    "gridSize": 7,
    "difficulty": "hard",
    "winRule": "all_pairs_connected",
    "optimalMoves": 7,
    "pairs": [
      {
        "id": "p_40_red",
        "color": "red",
        "start": {
          "row": 6,
          "col": 4
        },
        "end": {
          "row": 5,
          "col": 3
        }
      },
      {
        "id": "p_40_blue",
        "color": "blue",
        "start": {
          "row": 6,
          "col": 3
        },
        "end": {
          "row": 6,
          "col": 1
        }
      },
      {
        "id": "p_40_green",
        "color": "green",
        "start": {
          "row": 2,
          "col": 4
        },
        "end": {
          "row": 2,
          "col": 3
        }
      },
      {
        "id": "p_40_yellow",
        "color": "yellow",
        "start": {
          "row": 0,
          "col": 0
        },
        "end": {
          "row": 0,
          "col": 2
        }
      },
      {
        "id": "p_40_orange",
        "color": "orange",
        "start": {
          "row": 1,
          "col": 2
        },
        "end": {
          "row": 3,
          "col": 1
        }
      },
      {
        "id": "p_40_purple",
        "color": "purple",
        "start": {
          "row": 2,
          "col": 6
        },
        "end": {
          "row": 2,
          "col": 1
        }
      },
      {
        "id": "p_40_cyan",
        "color": "cyan",
        "start": {
          "row": 1,
          "col": 3
        },
        "end": {
          "row": 0,
          "col": 5
        }
      }
    ],
    "solution": [
      {
        "color": "red",
        "coordinates": [
          {
            "row": 6,
            "col": 4
          },
          {
            "row": 6,
            "col": 5
          },
          {
            "row": 6,
            "col": 6
          },
          {
            "row": 5,
            "col": 6
          },
          {
            "row": 5,
            "col": 5
          },
          {
            "row": 5,
            "col": 4
          },
          {
            "row": 5,
            "col": 3
          }
        ]
      },
      {
        "color": "blue",
        "coordinates": [
          {
            "row": 6,
            "col": 3
          },
          {
            "row": 6,
            "col": 2
          },
          {
            "row": 5,
            "col": 2
          },
          {
            "row": 5,
            "col": 1
          },
          {
            "row": 4,
            "col": 1
          },
          {
            "row": 4,
            "col": 0
          },
          {
            "row": 5,
            "col": 0
          },
          {
            "row": 6,
            "col": 0
          },
          {
            "row": 6,
            "col": 1
          }
        ]
      },
      {
        "color": "green",
        "coordinates": [
          {
            "row": 2,
            "col": 4
          },
          {
            "row": 2,
            "col": 5
          },
          {
            "row": 3,
            "col": 5
          },
          {
            "row": 3,
            "col": 4
          },
          {
            "row": 3,
            "col": 3
          },
          {
            "row": 2,
            "col": 3
          }
        ]
      },
      {
        "color": "yellow",
        "coordinates": [
          {
            "row": 0,
            "col": 0
          },
          {
            "row": 0,
            "col": 1
          },
          {
            "row": 0,
            "col": 2
          }
        ]
      },
      {
        "color": "orange",
        "coordinates": [
          {
            "row": 1,
            "col": 2
          },
          {
            "row": 1,
            "col": 1
          },
          {
            "row": 1,
            "col": 0
          },
          {
            "row": 2,
            "col": 0
          },
          {
            "row": 3,
            "col": 0
          },
          {
            "row": 3,
            "col": 1
          }
        ]
      },
      {
        "color": "purple",
        "coordinates": [
          {
            "row": 2,
            "col": 6
          },
          {
            "row": 3,
            "col": 6
          },
          {
            "row": 4,
            "col": 6
          },
          {
            "row": 4,
            "col": 5
          },
          {
            "row": 4,
            "col": 4
          },
          {
            "row": 4,
            "col": 3
          },
          {
            "row": 4,
            "col": 2
          },
          {
            "row": 3,
            "col": 2
          },
          {
            "row": 2,
            "col": 2
          },
          {
            "row": 2,
            "col": 1
          }
        ]
      },
      {
        "color": "cyan",
        "coordinates": [
          {
            "row": 1,
            "col": 3
          },
          {
            "row": 0,
            "col": 3
          },
          {
            "row": 0,
            "col": 4
          },
          {
            "row": 1,
            "col": 4
          },
          {
            "row": 1,
            "col": 5
          },
          {
            "row": 1,
            "col": 6
          },
          {
            "row": 0,
            "col": 6
          },
          {
            "row": 0,
            "col": 5
          }
        ]
      }
    ]
  },
  {
    "id": 41,
    "gridSize": 7,
    "difficulty": "expert",
    "winRule": "all_pairs_connected",
    "optimalMoves": 7,
    "pairs": [
      {
        "id": "p_41_red",
        "color": "red",
        "start": {
          "row": 2,
          "col": 4
        },
        "end": {
          "row": 2,
          "col": 3
        }
      },
      {
        "id": "p_41_blue",
        "color": "blue",
        "start": {
          "row": 5,
          "col": 2
        },
        "end": {
          "row": 3,
          "col": 2
        }
      },
      {
        "id": "p_41_green",
        "color": "green",
        "start": {
          "row": 0,
          "col": 3
        },
        "end": {
          "row": 1,
          "col": 1
        }
      },
      {
        "id": "p_41_yellow",
        "color": "yellow",
        "start": {
          "row": 0,
          "col": 2
        },
        "end": {
          "row": 5,
          "col": 1
        }
      },
      {
        "id": "p_41_orange",
        "color": "orange",
        "start": {
          "row": 6,
          "col": 4
        },
        "end": {
          "row": 6,
          "col": 2
        }
      },
      {
        "id": "p_41_purple",
        "color": "purple",
        "start": {
          "row": 4,
          "col": 6
        },
        "end": {
          "row": 6,
          "col": 6
        }
      },
      {
        "id": "p_41_cyan",
        "color": "cyan",
        "start": {
          "row": 2,
          "col": 5
        },
        "end": {
          "row": 4,
          "col": 5
        }
      }
    ],
    "solution": [
      {
        "color": "red",
        "coordinates": [
          {
            "row": 2,
            "col": 4
          },
          {
            "row": 3,
            "col": 4
          },
          {
            "row": 4,
            "col": 4
          },
          {
            "row": 4,
            "col": 3
          },
          {
            "row": 3,
            "col": 3
          },
          {
            "row": 2,
            "col": 3
          }
        ]
      },
      {
        "color": "blue",
        "coordinates": [
          {
            "row": 5,
            "col": 2
          },
          {
            "row": 4,
            "col": 2
          },
          {
            "row": 4,
            "col": 1
          },
          {
            "row": 3,
            "col": 1
          },
          {
            "row": 2,
            "col": 1
          },
          {
            "row": 2,
            "col": 2
          },
          {
            "row": 3,
            "col": 2
          }
        ]
      },
      {
        "color": "green",
        "coordinates": [
          {
            "row": 0,
            "col": 3
          },
          {
            "row": 0,
            "col": 4
          },
          {
            "row": 0,
            "col": 5
          },
          {
            "row": 0,
            "col": 6
          },
          {
            "row": 1,
            "col": 6
          },
          {
            "row": 1,
            "col": 5
          },
          {
            "row": 1,
            "col": 4
          },
          {
            "row": 1,
            "col": 3
          },
          {
            "row": 1,
            "col": 2
          },
          {
            "row": 1,
            "col": 1
          }
        ]
      },
      {
        "color": "yellow",
        "coordinates": [
          {
            "row": 0,
            "col": 2
          },
          {
            "row": 0,
            "col": 1
          },
          {
            "row": 0,
            "col": 0
          },
          {
            "row": 1,
            "col": 0
          },
          {
            "row": 2,
            "col": 0
          },
          {
            "row": 3,
            "col": 0
          },
          {
            "row": 4,
            "col": 0
          },
          {
            "row": 5,
            "col": 0
          },
          {
            "row": 6,
            "col": 0
          },
          {
            "row": 6,
            "col": 1
          },
          {
            "row": 5,
            "col": 1
          }
        ]
      },
      {
        "color": "orange",
        "coordinates": [
          {
            "row": 6,
            "col": 4
          },
          {
            "row": 6,
            "col": 5
          },
          {
            "row": 5,
            "col": 5
          },
          {
            "row": 5,
            "col": 4
          },
          {
            "row": 5,
            "col": 3
          },
          {
            "row": 6,
            "col": 3
          },
          {
            "row": 6,
            "col": 2
          }
        ]
      },
      {
        "color": "purple",
        "coordinates": [
          {
            "row": 4,
            "col": 6
          },
          {
            "row": 5,
            "col": 6
          },
          {
            "row": 6,
            "col": 6
          }
        ]
      },
      {
        "color": "cyan",
        "coordinates": [
          {
            "row": 2,
            "col": 5
          },
          {
            "row": 2,
            "col": 6
          },
          {
            "row": 3,
            "col": 6
          },
          {
            "row": 3,
            "col": 5
          },
          {
            "row": 4,
            "col": 5
          }
        ]
      }
    ]
  },
  {
    "id": 42,
    "gridSize": 7,
    "difficulty": "expert",
    "winRule": "all_pairs_connected",
    "optimalMoves": 7,
    "pairs": [
      {
        "id": "p_42_red",
        "color": "red",
        "start": {
          "row": 4,
          "col": 1
        },
        "end": {
          "row": 3,
          "col": 6
        }
      },
      {
        "id": "p_42_blue",
        "color": "blue",
        "start": {
          "row": 6,
          "col": 0
        },
        "end": {
          "row": 4,
          "col": 0
        }
      },
      {
        "id": "p_42_green",
        "color": "green",
        "start": {
          "row": 2,
          "col": 4
        },
        "end": {
          "row": 1,
          "col": 3
        }
      },
      {
        "id": "p_42_yellow",
        "color": "yellow",
        "start": {
          "row": 0,
          "col": 6
        },
        "end": {
          "row": 2,
          "col": 5
        }
      },
      {
        "id": "p_42_orange",
        "color": "orange",
        "start": {
          "row": 6,
          "col": 4
        },
        "end": {
          "row": 6,
          "col": 6
        }
      },
      {
        "id": "p_42_purple",
        "color": "purple",
        "start": {
          "row": 0,
          "col": 1
        },
        "end": {
          "row": 2,
          "col": 1
        }
      },
      {
        "id": "p_42_cyan",
        "color": "cyan",
        "start": {
          "row": 0,
          "col": 0
        },
        "end": {
          "row": 3,
          "col": 0
        }
      }
    ],
    "solution": [
      {
        "color": "red",
        "coordinates": [
          {
            "row": 4,
            "col": 1
          },
          {
            "row": 3,
            "col": 1
          },
          {
            "row": 3,
            "col": 2
          },
          {
            "row": 4,
            "col": 2
          },
          {
            "row": 4,
            "col": 3
          },
          {
            "row": 3,
            "col": 3
          },
          {
            "row": 3,
            "col": 4
          },
          {
            "row": 3,
            "col": 5
          },
          {
            "row": 3,
            "col": 6
          }
        ]
      },
      {
        "color": "blue",
        "coordinates": [
          {
            "row": 6,
            "col": 0
          },
          {
            "row": 6,
            "col": 1
          },
          {
            "row": 5,
            "col": 1
          },
          {
            "row": 5,
            "col": 0
          },
          {
            "row": 4,
            "col": 0
          }
        ]
      },
      {
        "color": "green",
        "coordinates": [
          {
            "row": 2,
            "col": 4
          },
          {
            "row": 2,
            "col": 3
          },
          {
            "row": 2,
            "col": 2
          },
          {
            "row": 1,
            "col": 2
          },
          {
            "row": 0,
            "col": 2
          },
          {
            "row": 0,
            "col": 3
          },
          {
            "row": 1,
            "col": 3
          }
        ]
      },
      {
        "color": "yellow",
        "coordinates": [
          {
            "row": 0,
            "col": 6
          },
          {
            "row": 0,
            "col": 5
          },
          {
            "row": 0,
            "col": 4
          },
          {
            "row": 1,
            "col": 4
          },
          {
            "row": 1,
            "col": 5
          },
          {
            "row": 1,
            "col": 6
          },
          {
            "row": 2,
            "col": 6
          },
          {
            "row": 2,
            "col": 5
          }
        ]
      },
      {
        "color": "orange",
        "coordinates": [
          {
            "row": 6,
            "col": 4
          },
          {
            "row": 6,
            "col": 3
          },
          {
            "row": 6,
            "col": 2
          },
          {
            "row": 5,
            "col": 2
          },
          {
            "row": 5,
            "col": 3
          },
          {
            "row": 5,
            "col": 4
          },
          {
            "row": 4,
            "col": 4
          },
          {
            "row": 4,
            "col": 5
          },
          {
            "row": 4,
            "col": 6
          },
          {
            "row": 5,
            "col": 6
          },
          {
            "row": 5,
            "col": 5
          },
          {
            "row": 6,
            "col": 5
          },
          {
            "row": 6,
            "col": 6
          }
        ]
      },
      {
        "color": "purple",
        "coordinates": [
          {
            "row": 0,
            "col": 1
          },
          {
            "row": 1,
            "col": 1
          },
          {
            "row": 2,
            "col": 1
          }
        ]
      },
      {
        "color": "cyan",
        "coordinates": [
          {
            "row": 0,
            "col": 0
          },
          {
            "row": 1,
            "col": 0
          },
          {
            "row": 2,
            "col": 0
          },
          {
            "row": 3,
            "col": 0
          }
        ]
      }
    ]
  },
  {
    "id": 43,
    "gridSize": 7,
    "difficulty": "expert",
    "winRule": "all_pairs_connected",
    "optimalMoves": 7,
    "pairs": [
      {
        "id": "p_43_red",
        "color": "red",
        "start": {
          "row": 1,
          "col": 0
        },
        "end": {
          "row": 3,
          "col": 6
        }
      },
      {
        "id": "p_43_blue",
        "color": "blue",
        "start": {
          "row": 5,
          "col": 2
        },
        "end": {
          "row": 5,
          "col": 5
        }
      },
      {
        "id": "p_43_green",
        "color": "green",
        "start": {
          "row": 1,
          "col": 5
        },
        "end": {
          "row": 2,
          "col": 5
        }
      },
      {
        "id": "p_43_yellow",
        "color": "yellow",
        "start": {
          "row": 3,
          "col": 0
        },
        "end": {
          "row": 1,
          "col": 1
        }
      },
      {
        "id": "p_43_orange",
        "color": "orange",
        "start": {
          "row": 4,
          "col": 0
        },
        "end": {
          "row": 6,
          "col": 3
        }
      },
      {
        "id": "p_43_purple",
        "color": "purple",
        "start": {
          "row": 5,
          "col": 1
        },
        "end": {
          "row": 4,
          "col": 4
        }
      },
      {
        "id": "p_43_cyan",
        "color": "cyan",
        "start": {
          "row": 3,
          "col": 3
        },
        "end": {
          "row": 6,
          "col": 6
        }
      }
    ],
    "solution": [
      {
        "color": "red",
        "coordinates": [
          {
            "row": 1,
            "col": 0
          },
          {
            "row": 0,
            "col": 0
          },
          {
            "row": 0,
            "col": 1
          },
          {
            "row": 0,
            "col": 2
          },
          {
            "row": 0,
            "col": 3
          },
          {
            "row": 0,
            "col": 4
          },
          {
            "row": 0,
            "col": 5
          },
          {
            "row": 0,
            "col": 6
          },
          {
            "row": 1,
            "col": 6
          },
          {
            "row": 2,
            "col": 6
          },
          {
            "row": 3,
            "col": 6
          }
        ]
      },
      {
        "color": "blue",
        "coordinates": [
          {
            "row": 5,
            "col": 2
          },
          {
            "row": 5,
            "col": 3
          },
          {
            "row": 5,
            "col": 4
          },
          {
            "row": 6,
            "col": 4
          },
          {
            "row": 6,
            "col": 5
          },
          {
            "row": 5,
            "col": 5
          }
        ]
      },
      {
        "color": "green",
        "coordinates": [
          {
            "row": 1,
            "col": 5
          },
          {
            "row": 1,
            "col": 4
          },
          {
            "row": 2,
            "col": 4
          },
          {
            "row": 2,
            "col": 5
          }
        ]
      },
      {
        "color": "yellow",
        "coordinates": [
          {
            "row": 3,
            "col": 0
          },
          {
            "row": 2,
            "col": 0
          },
          {
            "row": 2,
            "col": 1
          },
          {
            "row": 3,
            "col": 1
          },
          {
            "row": 3,
            "col": 2
          },
          {
            "row": 2,
            "col": 2
          },
          {
            "row": 2,
            "col": 3
          },
          {
            "row": 1,
            "col": 3
          },
          {
            "row": 1,
            "col": 2
          },
          {
            "row": 1,
            "col": 1
          }
        ]
      },
      {
        "color": "orange",
        "coordinates": [
          {
            "row": 4,
            "col": 0
          },
          {
            "row": 5,
            "col": 0
          },
          {
            "row": 6,
            "col": 0
          },
          {
            "row": 6,
            "col": 1
          },
          {
            "row": 6,
            "col": 2
          },
          {
            "row": 6,
            "col": 3
          }
        ]
      },
      {
        "color": "purple",
        "coordinates": [
          {
            "row": 5,
            "col": 1
          },
          {
            "row": 4,
            "col": 1
          },
          {
            "row": 4,
            "col": 2
          },
          {
            "row": 4,
            "col": 3
          },
          {
            "row": 4,
            "col": 4
          }
        ]
      },
      {
        "color": "cyan",
        "coordinates": [
          {
            "row": 3,
            "col": 3
          },
          {
            "row": 3,
            "col": 4
          },
          {
            "row": 3,
            "col": 5
          },
          {
            "row": 4,
            "col": 5
          },
          {
            "row": 4,
            "col": 6
          },
          {
            "row": 5,
            "col": 6
          },
          {
            "row": 6,
            "col": 6
          }
        ]
      }
    ]
  },
  {
    "id": 44,
    "gridSize": 7,
    "difficulty": "expert",
    "winRule": "all_pairs_connected",
    "optimalMoves": 7,
    "pairs": [
      {
        "id": "p_44_red",
        "color": "red",
        "start": {
          "row": 1,
          "col": 4
        },
        "end": {
          "row": 3,
          "col": 2
        }
      },
      {
        "id": "p_44_blue",
        "color": "blue",
        "start": {
          "row": 4,
          "col": 2
        },
        "end": {
          "row": 4,
          "col": 3
        }
      },
      {
        "id": "p_44_green",
        "color": "green",
        "start": {
          "row": 2,
          "col": 0
        },
        "end": {
          "row": 0,
          "col": 6
        }
      },
      {
        "id": "p_44_yellow",
        "color": "yellow",
        "start": {
          "row": 6,
          "col": 6
        },
        "end": {
          "row": 6,
          "col": 4
        }
      },
      {
        "id": "p_44_orange",
        "color": "orange",
        "start": {
          "row": 1,
          "col": 6
        },
        "end": {
          "row": 2,
          "col": 6
        }
      },
      {
        "id": "p_44_purple",
        "color": "purple",
        "start": {
          "row": 3,
          "col": 0
        },
        "end": {
          "row": 1,
          "col": 3
        }
      },
      {
        "id": "p_44_cyan",
        "color": "cyan",
        "start": {
          "row": 6,
          "col": 3
        },
        "end": {
          "row": 5,
          "col": 1
        }
      }
    ],
    "solution": [
      {
        "color": "red",
        "coordinates": [
          {
            "row": 1,
            "col": 4
          },
          {
            "row": 2,
            "col": 4
          },
          {
            "row": 3,
            "col": 4
          },
          {
            "row": 3,
            "col": 3
          },
          {
            "row": 2,
            "col": 3
          },
          {
            "row": 2,
            "col": 2
          },
          {
            "row": 3,
            "col": 2
          }
        ]
      },
      {
        "color": "blue",
        "coordinates": [
          {
            "row": 4,
            "col": 2
          },
          {
            "row": 5,
            "col": 2
          },
          {
            "row": 5,
            "col": 3
          },
          {
            "row": 5,
            "col": 4
          },
          {
            "row": 4,
            "col": 4
          },
          {
            "row": 4,
            "col": 3
          }
        ]
      },
      {
        "color": "green",
        "coordinates": [
          {
            "row": 2,
            "col": 0
          },
          {
            "row": 1,
            "col": 0
          },
          {
            "row": 0,
            "col": 0
          },
          {
            "row": 0,
            "col": 1
          },
          {
            "row": 0,
            "col": 2
          },
          {
            "row": 0,
            "col": 3
          },
          {
            "row": 0,
            "col": 4
          },
          {
            "row": 0,
            "col": 5
          },
          {
            "row": 0,
            "col": 6
          }
        ]
      },
      {
        "color": "yellow",
        "coordinates": [
          {
            "row": 6,
            "col": 6
          },
          {
            "row": 5,
            "col": 6
          },
          {
            "row": 4,
            "col": 6
          },
          {
            "row": 3,
            "col": 6
          },
          {
            "row": 3,
            "col": 5
          },
          {
            "row": 4,
            "col": 5
          },
          {
            "row": 5,
            "col": 5
          },
          {
            "row": 6,
            "col": 5
          },
          {
            "row": 6,
            "col": 4
          }
        ]
      },
      {
        "color": "orange",
        "coordinates": [
          {
            "row": 1,
            "col": 6
          },
          {
            "row": 1,
            "col": 5
          },
          {
            "row": 2,
            "col": 5
          },
          {
            "row": 2,
            "col": 6
          }
        ]
      },
      {
        "color": "purple",
        "coordinates": [
          {
            "row": 3,
            "col": 0
          },
          {
            "row": 4,
            "col": 0
          },
          {
            "row": 4,
            "col": 1
          },
          {
            "row": 3,
            "col": 1
          },
          {
            "row": 2,
            "col": 1
          },
          {
            "row": 1,
            "col": 1
          },
          {
            "row": 1,
            "col": 2
          },
          {
            "row": 1,
            "col": 3
          }
        ]
      },
      {
        "color": "cyan",
        "coordinates": [
          {
            "row": 6,
            "col": 3
          },
          {
            "row": 6,
            "col": 2
          },
          {
            "row": 6,
            "col": 1
          },
          {
            "row": 6,
            "col": 0
          },
          {
            "row": 5,
            "col": 0
          },
          {
            "row": 5,
            "col": 1
          }
        ]
      }
    ]
  },
  {
    "id": 45,
    "gridSize": 7,
    "difficulty": "expert",
    "winRule": "all_pairs_connected",
    "optimalMoves": 7,
    "pairs": [
      {
        "id": "p_45_red",
        "color": "red",
        "start": {
          "row": 2,
          "col": 5
        },
        "end": {
          "row": 0,
          "col": 6
        }
      },
      {
        "id": "p_45_blue",
        "color": "blue",
        "start": {
          "row": 6,
          "col": 4
        },
        "end": {
          "row": 5,
          "col": 2
        }
      },
      {
        "id": "p_45_green",
        "color": "green",
        "start": {
          "row": 0,
          "col": 2
        },
        "end": {
          "row": 3,
          "col": 1
        }
      },
      {
        "id": "p_45_yellow",
        "color": "yellow",
        "start": {
          "row": 4,
          "col": 0
        },
        "end": {
          "row": 1,
          "col": 1
        }
      },
      {
        "id": "p_45_orange",
        "color": "orange",
        "start": {
          "row": 4,
          "col": 4
        },
        "end": {
          "row": 5,
          "col": 5
        }
      },
      {
        "id": "p_45_purple",
        "color": "purple",
        "start": {
          "row": 5,
          "col": 4
        },
        "end": {
          "row": 3,
          "col": 4
        }
      },
      {
        "id": "p_45_cyan",
        "color": "cyan",
        "start": {
          "row": 1,
          "col": 2
        },
        "end": {
          "row": 0,
          "col": 3
        }
      }
    ],
    "solution": [
      {
        "color": "red",
        "coordinates": [
          {
            "row": 2,
            "col": 5
          },
          {
            "row": 3,
            "col": 5
          },
          {
            "row": 3,
            "col": 6
          },
          {
            "row": 2,
            "col": 6
          },
          {
            "row": 1,
            "col": 6
          },
          {
            "row": 0,
            "col": 6
          }
        ]
      },
      {
        "color": "blue",
        "coordinates": [
          {
            "row": 6,
            "col": 4
          },
          {
            "row": 6,
            "col": 3
          },
          {
            "row": 6,
            "col": 2
          },
          {
            "row": 5,
            "col": 2
          }
        ]
      },
      {
        "color": "green",
        "coordinates": [
          {
            "row": 0,
            "col": 2
          },
          {
            "row": 0,
            "col": 1
          },
          {
            "row": 0,
            "col": 0
          },
          {
            "row": 1,
            "col": 0
          },
          {
            "row": 2,
            "col": 0
          },
          {
            "row": 3,
            "col": 0
          },
          {
            "row": 3,
            "col": 1
          }
        ]
      },
      {
        "color": "yellow",
        "coordinates": [
          {
            "row": 4,
            "col": 0
          },
          {
            "row": 5,
            "col": 0
          },
          {
            "row": 6,
            "col": 0
          },
          {
            "row": 6,
            "col": 1
          },
          {
            "row": 5,
            "col": 1
          },
          {
            "row": 4,
            "col": 1
          },
          {
            "row": 4,
            "col": 2
          },
          {
            "row": 3,
            "col": 2
          },
          {
            "row": 2,
            "col": 2
          },
          {
            "row": 2,
            "col": 1
          },
          {
            "row": 1,
            "col": 1
          }
        ]
      },
      {
        "color": "orange",
        "coordinates": [
          {
            "row": 4,
            "col": 4
          },
          {
            "row": 4,
            "col": 5
          },
          {
            "row": 4,
            "col": 6
          },
          {
            "row": 5,
            "col": 6
          },
          {
            "row": 6,
            "col": 6
          },
          {
            "row": 6,
            "col": 5
          },
          {
            "row": 5,
            "col": 5
          }
        ]
      },
      {
        "color": "purple",
        "coordinates": [
          {
            "row": 5,
            "col": 4
          },
          {
            "row": 5,
            "col": 3
          },
          {
            "row": 4,
            "col": 3
          },
          {
            "row": 3,
            "col": 3
          },
          {
            "row": 2,
            "col": 3
          },
          {
            "row": 2,
            "col": 4
          },
          {
            "row": 3,
            "col": 4
          }
        ]
      },
      {
        "color": "cyan",
        "coordinates": [
          {
            "row": 1,
            "col": 2
          },
          {
            "row": 1,
            "col": 3
          },
          {
            "row": 1,
            "col": 4
          },
          {
            "row": 1,
            "col": 5
          },
          {
            "row": 0,
            "col": 5
          },
          {
            "row": 0,
            "col": 4
          },
          {
            "row": 0,
            "col": 3
          }
        ]
      }
    ]
  },
  {
    "id": 46,
    "gridSize": 8,
    "difficulty": "expert",
    "winRule": "all_pairs_connected",
    "optimalMoves": 7,
    "pairs": [
      {
        "id": "p_46_red",
        "color": "red",
        "start": {
          "row": 6,
          "col": 1
        },
        "end": {
          "row": 7,
          "col": 2
        }
      },
      {
        "id": "p_46_blue",
        "color": "blue",
        "start": {
          "row": 0,
          "col": 2
        },
        "end": {
          "row": 5,
          "col": 3
        }
      },
      {
        "id": "p_46_green",
        "color": "green",
        "start": {
          "row": 1,
          "col": 0
        },
        "end": {
          "row": 0,
          "col": 0
        }
      },
      {
        "id": "p_46_yellow",
        "color": "yellow",
        "start": {
          "row": 0,
          "col": 5
        },
        "end": {
          "row": 5,
          "col": 6
        }
      },
      {
        "id": "p_46_orange",
        "color": "orange",
        "start": {
          "row": 7,
          "col": 1
        },
        "end": {
          "row": 4,
          "col": 0
        }
      },
      {
        "id": "p_46_purple",
        "color": "purple",
        "start": {
          "row": 6,
          "col": 5
        },
        "end": {
          "row": 6,
          "col": 6
        }
      },
      {
        "id": "p_46_cyan",
        "color": "cyan",
        "start": {
          "row": 3,
          "col": 5
        },
        "end": {
          "row": 7,
          "col": 4
        }
      }
    ],
    "solution": [
      {
        "color": "red",
        "coordinates": [
          {
            "row": 6,
            "col": 1
          },
          {
            "row": 6,
            "col": 2
          },
          {
            "row": 6,
            "col": 3
          },
          {
            "row": 7,
            "col": 3
          },
          {
            "row": 7,
            "col": 2
          }
        ]
      },
      {
        "color": "blue",
        "coordinates": [
          {
            "row": 0,
            "col": 2
          },
          {
            "row": 0,
            "col": 3
          },
          {
            "row": 0,
            "col": 4
          },
          {
            "row": 1,
            "col": 4
          },
          {
            "row": 1,
            "col": 5
          },
          {
            "row": 1,
            "col": 6
          },
          {
            "row": 2,
            "col": 6
          },
          {
            "row": 2,
            "col": 5
          },
          {
            "row": 2,
            "col": 4
          },
          {
            "row": 3,
            "col": 4
          },
          {
            "row": 4,
            "col": 4
          },
          {
            "row": 4,
            "col": 3
          },
          {
            "row": 5,
            "col": 3
          }
        ]
      },
      {
        "color": "green",
        "coordinates": [
          {
            "row": 1,
            "col": 0
          },
          {
            "row": 2,
            "col": 0
          },
          {
            "row": 3,
            "col": 0
          },
          {
            "row": 3,
            "col": 1
          },
          {
            "row": 2,
            "col": 1
          },
          {
            "row": 2,
            "col": 2
          },
          {
            "row": 3,
            "col": 2
          },
          {
            "row": 3,
            "col": 3
          },
          {
            "row": 2,
            "col": 3
          },
          {
            "row": 1,
            "col": 3
          },
          {
            "row": 1,
            "col": 2
          },
          {
            "row": 1,
            "col": 1
          },
          {
            "row": 0,
            "col": 1
          },
          {
            "row": 0,
            "col": 0
          }
        ]
      },
      {
        "color": "yellow",
        "coordinates": [
          {
            "row": 0,
            "col": 5
          },
          {
            "row": 0,
            "col": 6
          },
          {
            "row": 0,
            "col": 7
          },
          {
            "row": 1,
            "col": 7
          },
          {
            "row": 2,
            "col": 7
          },
          {
            "row": 3,
            "col": 7
          },
          {
            "row": 3,
            "col": 6
          },
          {
            "row": 4,
            "col": 6
          },
          {
            "row": 4,
            "col": 7
          },
          {
            "row": 5,
            "col": 7
          },
          {
            "row": 5,
            "col": 6
          }
        ]
      },
      {
        "color": "orange",
        "coordinates": [
          {
            "row": 7,
            "col": 1
          },
          {
            "row": 7,
            "col": 0
          },
          {
            "row": 6,
            "col": 0
          },
          {
            "row": 5,
            "col": 0
          },
          {
            "row": 5,
            "col": 1
          },
          {
            "row": 5,
            "col": 2
          },
          {
            "row": 4,
            "col": 2
          },
          {
            "row": 4,
            "col": 1
          },
          {
            "row": 4,
            "col": 0
          }
        ]
      },
      {
        "color": "purple",
        "coordinates": [
          {
            "row": 6,
            "col": 5
          },
          {
            "row": 7,
            "col": 5
          },
          {
            "row": 7,
            "col": 6
          },
          {
            "row": 7,
            "col": 7
          },
          {
            "row": 6,
            "col": 7
          },
          {
            "row": 6,
            "col": 6
          }
        ]
      },
      {
        "color": "cyan",
        "coordinates": [
          {
            "row": 3,
            "col": 5
          },
          {
            "row": 4,
            "col": 5
          },
          {
            "row": 5,
            "col": 5
          },
          {
            "row": 5,
            "col": 4
          },
          {
            "row": 6,
            "col": 4
          },
          {
            "row": 7,
            "col": 4
          }
        ]
      }
    ]
  },
  {
    "id": 47,
    "gridSize": 8,
    "difficulty": "expert",
    "winRule": "all_pairs_connected",
    "optimalMoves": 7,
    "pairs": [
      {
        "id": "p_47_red",
        "color": "red",
        "start": {
          "row": 5,
          "col": 0
        },
        "end": {
          "row": 4,
          "col": 1
        }
      },
      {
        "id": "p_47_blue",
        "color": "blue",
        "start": {
          "row": 6,
          "col": 5
        },
        "end": {
          "row": 7,
          "col": 4
        }
      },
      {
        "id": "p_47_green",
        "color": "green",
        "start": {
          "row": 5,
          "col": 3
        },
        "end": {
          "row": 6,
          "col": 0
        }
      },
      {
        "id": "p_47_yellow",
        "color": "yellow",
        "start": {
          "row": 0,
          "col": 7
        },
        "end": {
          "row": 7,
          "col": 7
        }
      },
      {
        "id": "p_47_orange",
        "color": "orange",
        "start": {
          "row": 0,
          "col": 4
        },
        "end": {
          "row": 0,
          "col": 5
        }
      },
      {
        "id": "p_47_purple",
        "color": "purple",
        "start": {
          "row": 0,
          "col": 2
        },
        "end": {
          "row": 3,
          "col": 6
        }
      },
      {
        "id": "p_47_cyan",
        "color": "cyan",
        "start": {
          "row": 5,
          "col": 1
        },
        "end": {
          "row": 4,
          "col": 4
        }
      }
    ],
    "solution": [
      {
        "color": "red",
        "coordinates": [
          {
            "row": 5,
            "col": 0
          },
          {
            "row": 4,
            "col": 0
          },
          {
            "row": 3,
            "col": 0
          },
          {
            "row": 3,
            "col": 1
          },
          {
            "row": 4,
            "col": 1
          }
        ]
      },
      {
        "color": "blue",
        "coordinates": [
          {
            "row": 6,
            "col": 5
          },
          {
            "row": 6,
            "col": 4
          },
          {
            "row": 5,
            "col": 4
          },
          {
            "row": 5,
            "col": 5
          },
          {
            "row": 4,
            "col": 5
          },
          {
            "row": 4,
            "col": 6
          },
          {
            "row": 5,
            "col": 6
          },
          {
            "row": 6,
            "col": 6
          },
          {
            "row": 7,
            "col": 6
          },
          {
            "row": 7,
            "col": 5
          },
          {
            "row": 7,
            "col": 4
          }
        ]
      },
      {
        "color": "green",
        "coordinates": [
          {
            "row": 5,
            "col": 3
          },
          {
            "row": 6,
            "col": 3
          },
          {
            "row": 7,
            "col": 3
          },
          {
            "row": 7,
            "col": 2
          },
          {
            "row": 7,
            "col": 1
          },
          {
            "row": 7,
            "col": 0
          },
          {
            "row": 6,
            "col": 0
          }
        ]
      },
      {
        "color": "yellow",
        "coordinates": [
          {
            "row": 0,
            "col": 7
          },
          {
            "row": 1,
            "col": 7
          },
          {
            "row": 2,
            "col": 7
          },
          {
            "row": 3,
            "col": 7
          },
          {
            "row": 4,
            "col": 7
          },
          {
            "row": 5,
            "col": 7
          },
          {
            "row": 6,
            "col": 7
          },
          {
            "row": 7,
            "col": 7
          }
        ]
      },
      {
        "color": "orange",
        "coordinates": [
          {
            "row": 0,
            "col": 4
          },
          {
            "row": 0,
            "col": 3
          },
          {
            "row": 1,
            "col": 3
          },
          {
            "row": 2,
            "col": 3
          },
          {
            "row": 2,
            "col": 4
          },
          {
            "row": 1,
            "col": 4
          },
          {
            "row": 1,
            "col": 5
          },
          {
            "row": 1,
            "col": 6
          },
          {
            "row": 0,
            "col": 6
          },
          {
            "row": 0,
            "col": 5
          }
        ]
      },
      {
        "color": "purple",
        "coordinates": [
          {
            "row": 0,
            "col": 2
          },
          {
            "row": 0,
            "col": 1
          },
          {
            "row": 0,
            "col": 0
          },
          {
            "row": 1,
            "col": 0
          },
          {
            "row": 2,
            "col": 0
          },
          {
            "row": 2,
            "col": 1
          },
          {
            "row": 1,
            "col": 1
          },
          {
            "row": 1,
            "col": 2
          },
          {
            "row": 2,
            "col": 2
          },
          {
            "row": 3,
            "col": 2
          },
          {
            "row": 3,
            "col": 3
          },
          {
            "row": 3,
            "col": 4
          },
          {
            "row": 3,
            "col": 5
          },
          {
            "row": 2,
            "col": 5
          },
          {
            "row": 2,
            "col": 6
          },
          {
            "row": 3,
            "col": 6
          }
        ]
      },
      {
        "color": "cyan",
        "coordinates": [
          {
            "row": 5,
            "col": 1
          },
          {
            "row": 6,
            "col": 1
          },
          {
            "row": 6,
            "col": 2
          },
          {
            "row": 5,
            "col": 2
          },
          {
            "row": 4,
            "col": 2
          },
          {
            "row": 4,
            "col": 3
          },
          {
            "row": 4,
            "col": 4
          }
        ]
      }
    ]
  },
  {
    "id": 48,
    "gridSize": 8,
    "difficulty": "expert",
    "winRule": "all_pairs_connected",
    "optimalMoves": 7,
    "pairs": [
      {
        "id": "p_48_red",
        "color": "red",
        "start": {
          "row": 2,
          "col": 4
        },
        "end": {
          "row": 3,
          "col": 0
        }
      },
      {
        "id": "p_48_blue",
        "color": "blue",
        "start": {
          "row": 6,
          "col": 5
        },
        "end": {
          "row": 5,
          "col": 5
        }
      },
      {
        "id": "p_48_green",
        "color": "green",
        "start": {
          "row": 3,
          "col": 4
        },
        "end": {
          "row": 2,
          "col": 7
        }
      },
      {
        "id": "p_48_yellow",
        "color": "yellow",
        "start": {
          "row": 1,
          "col": 4
        },
        "end": {
          "row": 1,
          "col": 7
        }
      },
      {
        "id": "p_48_orange",
        "color": "orange",
        "start": {
          "row": 2,
          "col": 0
        },
        "end": {
          "row": 0,
          "col": 2
        }
      },
      {
        "id": "p_48_purple",
        "color": "purple",
        "start": {
          "row": 7,
          "col": 4
        },
        "end": {
          "row": 7,
          "col": 7
        }
      },
      {
        "id": "p_48_cyan",
        "color": "cyan",
        "start": {
          "row": 7,
          "col": 0
        },
        "end": {
          "row": 7,
          "col": 3
        }
      }
    ],
    "solution": [
      {
        "color": "red",
        "coordinates": [
          {
            "row": 2,
            "col": 4
          },
          {
            "row": 2,
            "col": 3
          },
          {
            "row": 3,
            "col": 3
          },
          {
            "row": 4,
            "col": 3
          },
          {
            "row": 4,
            "col": 2
          },
          {
            "row": 3,
            "col": 2
          },
          {
            "row": 2,
            "col": 2
          },
          {
            "row": 2,
            "col": 1
          },
          {
            "row": 3,
            "col": 1
          },
          {
            "row": 3,
            "col": 0
          }
        ]
      },
      {
        "color": "blue",
        "coordinates": [
          {
            "row": 6,
            "col": 5
          },
          {
            "row": 6,
            "col": 4
          },
          {
            "row": 6,
            "col": 3
          },
          {
            "row": 5,
            "col": 3
          },
          {
            "row": 5,
            "col": 4
          },
          {
            "row": 4,
            "col": 4
          },
          {
            "row": 4,
            "col": 5
          },
          {
            "row": 5,
            "col": 5
          }
        ]
      },
      {
        "color": "green",
        "coordinates": [
          {
            "row": 3,
            "col": 4
          },
          {
            "row": 3,
            "col": 5
          },
          {
            "row": 2,
            "col": 5
          },
          {
            "row": 2,
            "col": 6
          },
          {
            "row": 3,
            "col": 6
          },
          {
            "row": 4,
            "col": 6
          },
          {
            "row": 5,
            "col": 6
          },
          {
            "row": 5,
            "col": 7
          },
          {
            "row": 4,
            "col": 7
          },
          {
            "row": 3,
            "col": 7
          },
          {
            "row": 2,
            "col": 7
          }
        ]
      },
      {
        "color": "yellow",
        "coordinates": [
          {
            "row": 1,
            "col": 4
          },
          {
            "row": 1,
            "col": 3
          },
          {
            "row": 0,
            "col": 3
          },
          {
            "row": 0,
            "col": 4
          },
          {
            "row": 0,
            "col": 5
          },
          {
            "row": 1,
            "col": 5
          },
          {
            "row": 1,
            "col": 6
          },
          {
            "row": 0,
            "col": 6
          },
          {
            "row": 0,
            "col": 7
          },
          {
            "row": 1,
            "col": 7
          }
        ]
      },
      {
        "color": "orange",
        "coordinates": [
          {
            "row": 2,
            "col": 0
          },
          {
            "row": 1,
            "col": 0
          },
          {
            "row": 0,
            "col": 0
          },
          {
            "row": 0,
            "col": 1
          },
          {
            "row": 1,
            "col": 1
          },
          {
            "row": 1,
            "col": 2
          },
          {
            "row": 0,
            "col": 2
          }
        ]
      },
      {
        "color": "purple",
        "coordinates": [
          {
            "row": 7,
            "col": 4
          },
          {
            "row": 7,
            "col": 5
          },
          {
            "row": 7,
            "col": 6
          },
          {
            "row": 6,
            "col": 6
          },
          {
            "row": 6,
            "col": 7
          },
          {
            "row": 7,
            "col": 7
          }
        ]
      },
      {
        "color": "cyan",
        "coordinates": [
          {
            "row": 7,
            "col": 0
          },
          {
            "row": 7,
            "col": 1
          },
          {
            "row": 6,
            "col": 1
          },
          {
            "row": 6,
            "col": 0
          },
          {
            "row": 5,
            "col": 0
          },
          {
            "row": 4,
            "col": 0
          },
          {
            "row": 4,
            "col": 1
          },
          {
            "row": 5,
            "col": 1
          },
          {
            "row": 5,
            "col": 2
          },
          {
            "row": 6,
            "col": 2
          },
          {
            "row": 7,
            "col": 2
          },
          {
            "row": 7,
            "col": 3
          }
        ]
      }
    ]
  },
  {
    "id": 49,
    "gridSize": 8,
    "difficulty": "expert",
    "winRule": "all_pairs_connected",
    "optimalMoves": 8,
    "pairs": [
      {
        "id": "p_49_red",
        "color": "red",
        "start": {
          "row": 6,
          "col": 7
        },
        "end": {
          "row": 3,
          "col": 5
        }
      },
      {
        "id": "p_49_blue",
        "color": "blue",
        "start": {
          "row": 0,
          "col": 3
        },
        "end": {
          "row": 1,
          "col": 2
        }
      },
      {
        "id": "p_49_green",
        "color": "green",
        "start": {
          "row": 1,
          "col": 6
        },
        "end": {
          "row": 0,
          "col": 4
        }
      },
      {
        "id": "p_49_yellow",
        "color": "yellow",
        "start": {
          "row": 1,
          "col": 3
        },
        "end": {
          "row": 4,
          "col": 2
        }
      },
      {
        "id": "p_49_orange",
        "color": "orange",
        "start": {
          "row": 3,
          "col": 7
        },
        "end": {
          "row": 4,
          "col": 7
        }
      },
      {
        "id": "p_49_purple",
        "color": "purple",
        "start": {
          "row": 6,
          "col": 2
        },
        "end": {
          "row": 7,
          "col": 0
        }
      },
      {
        "id": "p_49_cyan",
        "color": "cyan",
        "start": {
          "row": 5,
          "col": 1
        },
        "end": {
          "row": 3,
          "col": 0
        }
      },
      {
        "id": "p_49_pink",
        "color": "pink",
        "start": {
          "row": 3,
          "col": 4
        },
        "end": {
          "row": 7,
          "col": 7
        }
      }
    ],
    "solution": [
      {
        "color": "red",
        "coordinates": [
          {
            "row": 6,
            "col": 7
          },
          {
            "row": 5,
            "col": 7
          },
          {
            "row": 5,
            "col": 6
          },
          {
            "row": 6,
            "col": 6
          },
          {
            "row": 6,
            "col": 5
          },
          {
            "row": 5,
            "col": 5
          },
          {
            "row": 4,
            "col": 5
          },
          {
            "row": 3,
            "col": 5
          }
        ]
      },
      {
        "color": "blue",
        "coordinates": [
          {
            "row": 0,
            "col": 3
          },
          {
            "row": 0,
            "col": 2
          },
          {
            "row": 0,
            "col": 1
          },
          {
            "row": 0,
            "col": 0
          },
          {
            "row": 1,
            "col": 0
          },
          {
            "row": 2,
            "col": 0
          },
          {
            "row": 2,
            "col": 1
          },
          {
            "row": 1,
            "col": 1
          },
          {
            "row": 1,
            "col": 2
          }
        ]
      },
      {
        "color": "green",
        "coordinates": [
          {
            "row": 1,
            "col": 6
          },
          {
            "row": 0,
            "col": 6
          },
          {
            "row": 0,
            "col": 7
          },
          {
            "row": 1,
            "col": 7
          },
          {
            "row": 2,
            "col": 7
          },
          {
            "row": 2,
            "col": 6
          },
          {
            "row": 2,
            "col": 5
          },
          {
            "row": 1,
            "col": 5
          },
          {
            "row": 0,
            "col": 5
          },
          {
            "row": 0,
            "col": 4
          }
        ]
      },
      {
        "color": "yellow",
        "coordinates": [
          {
            "row": 1,
            "col": 3
          },
          {
            "row": 1,
            "col": 4
          },
          {
            "row": 2,
            "col": 4
          },
          {
            "row": 2,
            "col": 3
          },
          {
            "row": 2,
            "col": 2
          },
          {
            "row": 3,
            "col": 2
          },
          {
            "row": 3,
            "col": 3
          },
          {
            "row": 4,
            "col": 3
          },
          {
            "row": 4,
            "col": 2
          }
        ]
      },
      {
        "color": "orange",
        "coordinates": [
          {
            "row": 3,
            "col": 7
          },
          {
            "row": 3,
            "col": 6
          },
          {
            "row": 4,
            "col": 6
          },
          {
            "row": 4,
            "col": 7
          }
        ]
      },
      {
        "color": "purple",
        "coordinates": [
          {
            "row": 6,
            "col": 2
          },
          {
            "row": 5,
            "col": 2
          },
          {
            "row": 5,
            "col": 3
          },
          {
            "row": 6,
            "col": 3
          },
          {
            "row": 7,
            "col": 3
          },
          {
            "row": 7,
            "col": 2
          },
          {
            "row": 7,
            "col": 1
          },
          {
            "row": 7,
            "col": 0
          }
        ]
      },
      {
        "color": "cyan",
        "coordinates": [
          {
            "row": 5,
            "col": 1
          },
          {
            "row": 6,
            "col": 1
          },
          {
            "row": 6,
            "col": 0
          },
          {
            "row": 5,
            "col": 0
          },
          {
            "row": 4,
            "col": 0
          },
          {
            "row": 4,
            "col": 1
          },
          {
            "row": 3,
            "col": 1
          },
          {
            "row": 3,
            "col": 0
          }
        ]
      },
      {
        "color": "pink",
        "coordinates": [
          {
            "row": 3,
            "col": 4
          },
          {
            "row": 4,
            "col": 4
          },
          {
            "row": 5,
            "col": 4
          },
          {
            "row": 6,
            "col": 4
          },
          {
            "row": 7,
            "col": 4
          },
          {
            "row": 7,
            "col": 5
          },
          {
            "row": 7,
            "col": 6
          },
          {
            "row": 7,
            "col": 7
          }
        ]
      }
    ]
  },
  {
    "id": 50,
    "gridSize": 8,
    "difficulty": "expert",
    "winRule": "all_pairs_connected",
    "optimalMoves": 8,
    "pairs": [
      {
        "id": "p_50_red",
        "color": "red",
        "start": {
          "row": 5,
          "col": 4
        },
        "end": {
          "row": 6,
          "col": 2
        }
      },
      {
        "id": "p_50_blue",
        "color": "blue",
        "start": {
          "row": 2,
          "col": 7
        },
        "end": {
          "row": 0,
          "col": 7
        }
      },
      {
        "id": "p_50_green",
        "color": "green",
        "start": {
          "row": 0,
          "col": 1
        },
        "end": {
          "row": 2,
          "col": 2
        }
      },
      {
        "id": "p_50_yellow",
        "color": "yellow",
        "start": {
          "row": 0,
          "col": 0
        },
        "end": {
          "row": 3,
          "col": 1
        }
      },
      {
        "id": "p_50_orange",
        "color": "orange",
        "start": {
          "row": 5,
          "col": 7
        },
        "end": {
          "row": 7,
          "col": 2
        }
      },
      {
        "id": "p_50_purple",
        "color": "purple",
        "start": {
          "row": 0,
          "col": 6
        },
        "end": {
          "row": 0,
          "col": 3
        }
      },
      {
        "id": "p_50_cyan",
        "color": "cyan",
        "start": {
          "row": 4,
          "col": 2
        },
        "end": {
          "row": 7,
          "col": 0
        }
      },
      {
        "id": "p_50_pink",
        "color": "pink",
        "start": {
          "row": 3,
          "col": 2
        },
        "end": {
          "row": 3,
          "col": 7
        }
      }
    ],
    "solution": [
      {
        "color": "red",
        "coordinates": [
          {
            "row": 5,
            "col": 4
          },
          {
            "row": 6,
            "col": 4
          },
          {
            "row": 6,
            "col": 5
          },
          {
            "row": 6,
            "col": 6
          },
          {
            "row": 5,
            "col": 6
          },
          {
            "row": 5,
            "col": 5
          },
          {
            "row": 4,
            "col": 5
          },
          {
            "row": 4,
            "col": 4
          },
          {
            "row": 4,
            "col": 3
          },
          {
            "row": 5,
            "col": 3
          },
          {
            "row": 6,
            "col": 3
          },
          {
            "row": 6,
            "col": 2
          }
        ]
      },
      {
        "color": "blue",
        "coordinates": [
          {
            "row": 2,
            "col": 7
          },
          {
            "row": 2,
            "col": 6
          },
          {
            "row": 2,
            "col": 5
          },
          {
            "row": 1,
            "col": 5
          },
          {
            "row": 1,
            "col": 6
          },
          {
            "row": 1,
            "col": 7
          },
          {
            "row": 0,
            "col": 7
          }
        ]
      },
      {
        "color": "green",
        "coordinates": [
          {
            "row": 0,
            "col": 1
          },
          {
            "row": 0,
            "col": 2
          },
          {
            "row": 1,
            "col": 2
          },
          {
            "row": 1,
            "col": 3
          },
          {
            "row": 1,
            "col": 4
          },
          {
            "row": 2,
            "col": 4
          },
          {
            "row": 2,
            "col": 3
          },
          {
            "row": 2,
            "col": 2
          }
        ]
      },
      {
        "color": "yellow",
        "coordinates": [
          {
            "row": 0,
            "col": 0
          },
          {
            "row": 1,
            "col": 0
          },
          {
            "row": 1,
            "col": 1
          },
          {
            "row": 2,
            "col": 1
          },
          {
            "row": 2,
            "col": 0
          },
          {
            "row": 3,
            "col": 0
          },
          {
            "row": 4,
            "col": 0
          },
          {
            "row": 4,
            "col": 1
          },
          {
            "row": 3,
            "col": 1
          }
        ]
      },
      {
        "color": "orange",
        "coordinates": [
          {
            "row": 5,
            "col": 7
          },
          {
            "row": 6,
            "col": 7
          },
          {
            "row": 7,
            "col": 7
          },
          {
            "row": 7,
            "col": 6
          },
          {
            "row": 7,
            "col": 5
          },
          {
            "row": 7,
            "col": 4
          },
          {
            "row": 7,
            "col": 3
          },
          {
            "row": 7,
            "col": 2
          }
        ]
      },
      {
        "color": "purple",
        "coordinates": [
          {
            "row": 0,
            "col": 6
          },
          {
            "row": 0,
            "col": 5
          },
          {
            "row": 0,
            "col": 4
          },
          {
            "row": 0,
            "col": 3
          }
        ]
      },
      {
        "color": "cyan",
        "coordinates": [
          {
            "row": 4,
            "col": 2
          },
          {
            "row": 5,
            "col": 2
          },
          {
            "row": 5,
            "col": 1
          },
          {
            "row": 5,
            "col": 0
          },
          {
            "row": 6,
            "col": 0
          },
          {
            "row": 6,
            "col": 1
          },
          {
            "row": 7,
            "col": 1
          },
          {
            "row": 7,
            "col": 0
          }
        ]
      },
      {
        "color": "pink",
        "coordinates": [
          {
            "row": 3,
            "col": 2
          },
          {
            "row": 3,
            "col": 3
          },
          {
            "row": 3,
            "col": 4
          },
          {
            "row": 3,
            "col": 5
          },
          {
            "row": 3,
            "col": 6
          },
          {
            "row": 4,
            "col": 6
          },
          {
            "row": 4,
            "col": 7
          },
          {
            "row": 3,
            "col": 7
          }
        ]
      }
    ]
  }
];
