#include <algorithm>
#include <functional>
#include <limits>
#include <queue>
#include <utility>
#include <vector>

using namespace std;

class Solution {
public:
    int networkDelayTime(vector<vector<int>>& times, int n, int k) {
        vector<vector<pair<int, int>>> adj(n + 1);
        for (const auto& edge : times) {
            // edge = [u, v, w]: directed u -> v with weight w
            adj[edge[0]].emplace_back(edge[1], edge[2]);
        }

        const int INF = numeric_limits<int>::max();
        vector<int> dist(n + 1, INF);
        dist[k] = 0;

        using P = pair<int, int>;  // (distance, node)
        priority_queue<P, vector<P>, greater<P>> pq;
        pq.emplace(0, k);

        while (!pq.empty()) {
            int d = pq.top().first;
            int u = pq.top().second;
            pq.pop();

            if (d > dist[u]) {
                continue;  // Skip stale entry
            }

            for (const auto& edge : adj[u]) {
                int v = edge.first;
                int w = edge.second;
                if (dist[u] + w < dist[v]) {
                    dist[v] = dist[u] + w;
                    pq.emplace(dist[v], v);
                }
            }
        }

        int maxTime = 0;
        for (int i = 1; i <= n; ++i) {
            if (dist[i] == INF) {
                return -1;
            }
            maxTime = max(maxTime, dist[i]);
        }

        return maxTime;
    }
};
