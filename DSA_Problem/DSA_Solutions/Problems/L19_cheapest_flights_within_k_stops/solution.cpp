#include <algorithm>
#include <utility>
#include <vector>

using namespace std;

class Solution {
public:
    int findCheapestPrice(int n, vector<vector<int>>& flights, int src, int dst, int k) {
        constexpr int INF = 1e9;
        vector<int> dist(n, INF);
        dist[src] = 0;

        // At most k stops means at most k + 1 flights (edges).
        for (int step = 0; step <= k; ++step) {
            vector<int> nextDist = dist;
            bool updated = false;

            for (const auto& flight : flights) {
                int u = flight[0];
                int v = flight[1];
                int w = flight[2];
                if (dist[u] != INF && dist[u] + w < nextDist[v]) {
                    nextDist[v] = dist[u] + w;
                    updated = true;
                }
            }

            dist = std::move(nextDist);
            if (!updated) {
                break;
            }
        }

        return dist[dst] == INF ? -1 : dist[dst];
    }
};
