#include <algorithm>
#include <vector>

using namespace std;

class Solution {
private:
    void dfs(int u, int parent, int& timer,
             const vector<vector<int>>& adj,
             vector<int>& disc, vector<int>& low,
             vector<vector<int>>& bridges) {
        disc[u] = low[u] = timer++;

        for (int v : adj[u]) {
            if (v == parent) {
                continue;
            }
            if (disc[v] == -1) {
                dfs(v, u, timer, adj, disc, low, bridges);
                low[u] = min(low[u], low[v]);
                if (low[v] > disc[u]) {
                    bridges.push_back({u, v});
                }
            } else {
                low[u] = min(low[u], disc[v]);
            }
        }
    }

public:
    vector<vector<int>> criticalConnections(int n, vector<vector<int>>& connections) {
        vector<vector<int>> adj(n);
        for (const auto& edge : connections) {
            adj[edge[0]].push_back(edge[1]);
            adj[edge[1]].push_back(edge[0]);
        }

        vector<int> disc(n, -1);
        vector<int> low(n, -1);
        vector<vector<int>> bridges;
        int timer = 0;

        for (int i = 0; i < n; ++i) {
            if (disc[i] == -1) {
                dfs(i, -1, timer, adj, disc, low, bridges);
            }
        }

        return bridges;
    }
};
