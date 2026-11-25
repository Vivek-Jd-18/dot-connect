import json
import random

COLORS = ['red', 'blue', 'green', 'yellow', 'orange', 'purple', 'cyan', 'pink']

def generate_partition(grid_size, num_colors, seed):
    random.seed(seed)
    
    # Try multiple random seed variations until a high quality partition is found
    for attempt in range(1000):
        # Initialize grid
        grid = [[-1 for _ in range(grid_size)] for _ in range(grid_size)]
        
        # Pick starting seed points for num_colors
        all_coords = [(r, c) for r in range(grid_size) for c in range(grid_size)]
        random.shuffle(all_coords)
        
        paths = []
        for i in range(num_colors):
            start = all_coords[i]
            grid[start[0]][start[1]] = i
            paths.append([start])
            
        unassigned = set(all_coords[num_colors:])
        
        # Grow paths into unassigned neighbors
        stuck = False
        while unassigned:
            grew_any = False
            # Pick a path to grow
            order = list(range(num_colors))
            random.shuffle(order)
            
            for color_idx in order:
                head = paths[color_idx][-1]
                tail = paths[color_idx][0]
                
                # Check neighbors of head
                nbrs_head = [
                    (head[0] + dr, head[1] + dc)
                    for dr, dc in [(-1, 0), (1, 0), (0, -1), (0, 1)]
                    if (head[0] + dr, head[1] + dc) in unassigned
                ]
                if nbrs_head:
                    chosen = random.choice(nbrs_head)
                    grid[chosen[0]][chosen[1]] = color_idx
                    paths[color_idx].append(chosen)
                    unassigned.remove(chosen)
                    grew_any = True
                    continue
                    
                # Check neighbors of tail
                nbrs_tail = [
                    (tail[0] + dr, tail[1] + dc)
                    for dr, dc in [(-1, 0), (1, 0), (0, -1), (0, 1)]
                    if (tail[0] + dr, tail[1] + dc) in unassigned
                ]
                if nbrs_tail:
                    chosen = random.choice(nbrs_tail)
                    grid[chosen[0]][chosen[1]] = color_idx
                    paths[color_idx].insert(0, chosen)
                    unassigned.remove(chosen)
                    grew_any = True
                    continue
                    
            if not grew_any:
                stuck = True
                break
                
        if not stuck:
            # Check all paths have length >= 2
            if all(len(p) >= 2 for p in paths):
                # Valid partition found!
                return paths
                
    raise RuntimeError(f"Could not generate partition for grid {grid_size} with {num_colors} colors")

# Define distribution for 50 levels
LEVEL_SPECS = []

# Levels 1–10: Easy, 5×5
for i in range(1, 11):
    num_c = 4 if i <= 5 else 5
    LEVEL_SPECS.append((i, 5, 'easy', num_c, 1000 + i * 37))

# Levels 11–15: Easy to medium, 5×5
for i in range(11, 16):
    LEVEL_SPECS.append((i, 5, 'easy', 5, 2000 + i * 41))

# Levels 16–20: Easy to medium, 6×6
for i in range(16, 21):
    LEVEL_SPECS.append((i, 6, 'medium', 5, 3000 + i * 43))

# Levels 21–30: Medium, 6×6
for i in range(21, 31):
    num_c = 5 if i <= 25 else 6
    LEVEL_SPECS.append((i, 6, 'medium', num_c, 4000 + i * 47))

# Levels 31–40: Hard, 7×7
for i in range(31, 41):
    num_c = 6 if i <= 35 else 7
    LEVEL_SPECS.append((i, 7, 'hard', num_c, 5000 + i * 53))

# Levels 41–45: Expert, 7×7
for i in range(41, 46):
    LEVEL_SPECS.append((i, 7, 'expert', 7, 6000 + i * 59))

# Levels 46–50: Expert, 8×8
for i in range(46, 51):
    num_c = 7 if i <= 48 else 8
    LEVEL_SPECS.append((i, 8, 'expert', num_c, 7000 + i * 61))

levels_data = []

for lvl_id, grid_size, difficulty, num_colors, seed in LEVEL_SPECS:
    paths = generate_partition(grid_size, num_colors, seed)
    
    pairs = []
    solution = []
    
    for c_idx, path in enumerate(paths):
        color = COLORS[c_idx]
        start_coord = {"row": path[0][0], "col": path[0][1]}
        end_coord = {"row": path[-1][0], "col": path[-1][1]}
        
        pairs.append({
            "id": f"p_{lvl_id}_{color}",
            "color": color,
            "start": start_coord,
            "end": end_coord,
        })
        
        solution.append({
            "color": color,
            "coordinates": [{"row": r, "col": c} for r, c in path],
        })
        
    levels_data.append({
        "id": lvl_id,
        "gridSize": grid_size,
        "difficulty": difficulty,
        "winRule": "all_pairs_connected",
        "optimalMoves": num_colors,
        "pairs": pairs,
        "solution": solution,
    })

print(f"Successfully generated {len(levels_data)} levels.")

# Write TypeScript file
ts_output = """import { LevelData, DotColorId, Coordinate } from '../types/game';

export type LevelWithSolution = LevelData & {
  readonly optimalMoves: number;
  readonly solution: readonly {
    readonly color: DotColorId;
    readonly coordinates: readonly Coordinate[];
  }[];
};

export const LEVELS: readonly LevelWithSolution[] = """ + json.dumps(levels_data, indent=2) + ";\n"

# Replace JSON keys if needed, but TypeScript accepts JSON format natively
with open("src/levels/levelsData.ts", "w") as f:
    f.write(ts_output)

print("Wrote src/levels/levelsData.ts")
