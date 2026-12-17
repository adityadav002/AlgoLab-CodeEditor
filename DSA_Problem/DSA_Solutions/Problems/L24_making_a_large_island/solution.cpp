#include <algorithm>
#include <numeric>
#include <utility>
#include <vector>

using namespace std;

class Solution {
private:
    struct DSU {
        vector<int> parent;
        vector<int> sz;

        explicit DSU(int n) : parent(n), sz(n, 1) {
            iota(parent.begin(), parent.end(), 0);
        }

        int find(int x) {
            if (parent[x] != x) {
                parent[x] = find(parent[x]);
            }
            return parent[x];
        }

        int unite(int a, int b) {
            int ra = find(a);
            int rb = find(b);
            if (ra == rb) {
                return sz[ra];
            }
            if (sz[ra] < sz[rb]) {
                swap(ra, rb);
            }
            parent[rb] = ra;
            sz[ra] += sz[rb];
            return sz[ra];
        }
    };

public:
    int largestIsland(vector<vector<int>>& grid) {
        int n = static_cast<int>(grid.size());
        DSU dsu(n * n);
        int best = 0;

        constexpr int dr[4] = {-1, 1, 0, 0};
        constexpr int dc[4] = {0, 0, -1, 1};

        // Step 1: Union all adjacent 1-cells into connected components.
        for (int r = 0; r < n; ++r) {
            for (int c = 0; c < n; ++c) {
                if (grid[r][c] == 0) {
                    continue;
                }
                int id = r * n + c;
                best = max(best, 1);
                for (int d = 0; d < 4; ++d) {
                    int nr = r + dr[d];
                    int nc = c + dc[d];
                    if (nr >= 0 && nr < n && nc >= 0 && nc < n && grid[nr][nc] == 1) {
                        best = max(best, dsu.unite(id, nr * n + nc));
                    }
                }
            }
        }

        // Step 2: Try flipping each 0-cell and summing distinct adjacent component sizes.
        for (int r = 0; r < n; ++r) {
            for (int c = 0; c < n; ++c) {
                if (grid[r][c] == 1) {
                    continue;
                }
                int roots[4];
                int rootCount = 0;
                int mergedSize = 1;

                for (int d = 0; d < 4; ++d) {
                    int nr = r + dr[d];
                    int nc = c + dc[d];
                    if (nr < 0 || nr >= n || nc < 0 || nc >= n || grid[nr][nc] == 0) {
                        continue;
                    }
                    int root = dsu.find(nr * n + nc);
                    bool seen = false;
                    for (int k = 0; k < rootCount; ++k) {
                        if (roots[k] == root) {
                            seen = true;
                            break;
                        }
                    }
                    if (!seen) {
                        roots[rootCount++] = root;
                        mergedSize += dsu.sz[root];
                    }
                }

                best = max(best, mergedSize);
            }
        }

        return best;
    }
};
