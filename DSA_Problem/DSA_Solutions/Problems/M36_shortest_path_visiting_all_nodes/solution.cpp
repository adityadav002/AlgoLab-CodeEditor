#include <queue>
#include <utility>
#include <vector>

using namespace std;

class Solution {
public:
    int shortestPathLength(vector<vector<int>>& graph) {
        const int n = static_cast<int>(graph.size());
        if (n <= 1) {
            return 0;
        }

        const int fullMask = (1 << n) - 1;
        vector<vector<char>> visited(n, vector<char>(1 << n, 0));
        queue<pair<int, int>> q;

        // Multi-source BFS: can start at any node i with mask (1 << i).
        for (int i = 0; i < n; ++i) {
            const int mask = 1 << i;
            visited[i][mask] = 1;
            q.emplace(i, mask);
        }

        int steps = 0;
        while (!q.empty()) {
            const int levelSize = static_cast<int>(q.size());
            for (int k = 0; k < levelSize; ++k) {
                const int u = q.front().first;
                const int mask = q.front().second;
                q.pop();

                for (int v : graph[u]) {
                    const int nextMask = mask | (1 << v);
                    if (nextMask == fullMask) {
                        return steps + 1;
                    }
                    if (!visited[v][nextMask]) {
                        visited[v][nextMask] = 1;
                        q.emplace(v, nextMask);
                    }
                }
            }
            ++steps;
        }

        return 0;
    }
};
