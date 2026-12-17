# Making A Large Island

## A. Problem Information
- **ID:** L24 (Numeric ID: 247)
- **Title:** Making A Large Island
- **Platform:** LeetCode (Problem 827)
- **URL:** https://leetcode.com/problems/making-a-large-island/
- **Topic(s):** Graphs, Union-Find (DSU), Connected Components, Matrix
- **Pattern:** P135 · Union-Find (DSU) (Primary), P132 · Connected Components (Secondary)
- **Difficulty:** Hard (Sheet Level: Advanced)

---

## B. Original Information from Excel
- **Approach:** `find with path compression + union by size/rank; failed union => cycle; track component count.`
- **What You Learn:** `Label components, then merge`
- **Complexity:** `~O(alpha(n)) per op`
- **Link Note:** Not provided in Excel.
- **My Notes:** Not provided in Excel.

---

## C. Problem Understanding
You are given an `n x n` binary matrix `grid`. You are allowed to change **at most one** `0` to be `1`. Return the size of the largest **island** in `grid` after applying this operation. An island is a 4-directionally connected group of `1`s.

**Constraints:**
- `n == grid.length == grid[i].length`
- `1 <= n <= 500`
- `grid[i][j]` is either `0` or `1`.

**Key Observations:**
1. A brute-force approach that flips each `0` and runs DFS/BFS would take $O(n^4)$ time, which is too slow for $n = 500$ ($n^4 \approx 6.25 \times 10^{10}$).
2. Instead, we can precompute all existing connected components of `1`s and their sizes.
3. Flipping a single `0` at `(r, c)` connects up to 4 neighboring `1`-cells. Care must be taken **not to double-count** if two or more neighbors belong to the **same** component.

---

## D. Intuition
Using **Disjoint Set Union (DSU)** (or component labeling via DFS), we first group all adjacent `1`s into connected components and track the size `sz[root]` of each component. Then, for every `0` cell, we inspect its up to 4 orthogonal neighbors that are `1`s, find their component roots, deduplicate those roots, and sum `1 + sum(sz[root])`. The maximum over all `0` cells (and the initial maximum component size, in case the grid is all `1`s) is the answer.

---

## E. Optimal Approach
### DSU Component Merging
1. Create a `DSU` of size `n * n` with `parent[i] = i` and `sz[i] = 1`.
2. **Pass 1 (Build Components):**
   - For every cell `(r, c)` with `grid[r][c] == 1`:
     - Update `best = max(best, 1)`.
     - Union `(r, c)` with each valid 4-directional neighbor `(nr, nc)` that also has `1`, updating `best = max(best, newComponentSize)`.
3. **Pass 2 (Evaluate Flipping Each `0`):**
   - For every cell `(r, c)` with `grid[r][c] == 0`:
     - Collect the DSU root of each valid `1`-neighbor into a small fixed array `roots[4]`, skipping duplicates.
     - Compute `mergedSize = 1 + sum(sz[root])` for the distinct roots.
     - Update `best = max(best, mergedSize)`.
4. Return `best`.

### Alternative: DFS Component Labeling
- Instead of DSU, assign each island an integer ID (`2, 3, ...`) in-place on `grid` via DFS and store sizes in `vector<int> area`.
- **Trade-off:** Both run in $O(n^2)$ time; DSU avoids recursion stack overhead (which can be up to $2.5 \times 10^5$ deep on a snake-shaped island in a $500 \times 500$ grid) and doesn't mutate the input `grid`.

---

## F. C++ Solution
The solution uses a `DSU` struct with path compression and union by size, plus a 4-element stack array to deduplicate neighbor roots in $O(1)$ without heap allocations.

See [solution.cpp](file:///E:/CODE/03_WEB_DEVELOPMENT/CodeEditor/DSA_Problem/DSA_Solutions/Problems/L24_making_a_large_island/solution.cpp).

---

## G. Complexity Analysis
Let $N = n^2$ be the number of cells in the grid.
- **Time Complexity:** $O(n^2 \cdot \alpha(n^2)) \approx O(n^2)$, where $\alpha$ is the inverse Ackermann function. Each cell is processed a constant number of times.
- **Auxiliary Space Complexity:** $O(n^2)$ for `parent` and `sz` in the DSU.
- **Total Space Complexity:** $O(n^2)$.

---

## H. Dry Run
**Input:** `grid = [[1, 0], [0, 1]]` (`n = 2`)

1. **Pass 1:**
   - `(0,0)` has no `1`-neighbors -> `sz[0] = 1`, `best = 1`.
   - `(1,1)` has no `1`-neighbors -> `sz[3] = 1`, `best = 1`.
2. **Pass 2:**
   - `(0,1)` (`0`): neighbors `(0,0)` (root `0`, size `1`) and `(1,1)` (root `3`, size `1`). Distinct roots `{0, 3}` -> `mergedSize = 1 + 1 + 1 = 3`. `best = 3`.
   - `(1,0)` (`0`): neighbors `(0,0)` (root `0`) and `(1,1)` (root `3`). `mergedSize = 3`. `best = 3`.
3. Return `3`.

---

## I. Edge Cases
- **All `1`s (`[[1, 1], [1, 1]]`):** Pass 1 sets `best = 4`; Pass 2 finds no `0`s; returns `4` (`n * n`).
- **All `0`s (`[[0, 0], [0, 0]]`):** Pass 1 leaves `best = 0`; Pass 2 finds `mergedSize = 1` for every `0`; returns `1`.
- **Single cell (`[[0]]` or `[[1]]`):** Returns `1`.
- **Same island on multiple sides of a `0`:** Deduplicating `roots[4]` ensures the island's size is added only once.

---

## J. Correctness Explanation
Every `1`-cell belongs to a unique connected component represented by its DSU root. When a `0`-cell is flipped to `1`, the new island consists of the flipped cell itself (`+1`) plus the union of all existing components adjacent to it. Because existing components are disjoint (no two distinct components share a `1`-cell), the size of their union is the sum of the sizes of the **distinct** component roots adjacent to `(r, c)`. Taking the maximum over all `0`s (and the initial `best` when no `0` exists) is therefore exact.

---

## K. Additional Learning Information
- **Key Takeaway:** Precomputing connected components reduces a $O(n^4)$ "try every flip" problem to $O(n^2)$ by turning each flip into an $O(1)$ root-deduplication query.
- **Pattern:** Union-Find (DSU) / Connected Components.
- **Common Mistakes:**
  - Double-counting an island that wraps around a `0` cell (e.g., touching it from both top and left).
  - Forgetting the all-`1`s grid case where Pass 2 never executes.
- **Interview Tips:** Highlight why deduplicating up to 4 neighbor roots with a fixed-size array beats creating an `unordered_set<int>` inside the inner loop.
- **Related Concepts:** Number of Islands II (LC 305), Largest Component Size by Common Factor (LC 952).
