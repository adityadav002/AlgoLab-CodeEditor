#include <algorithm>
#include <functional>
#include <queue>
#include <string>
#include <unordered_map>
#include <vector>

using namespace std;

class Solution {
private:
    using MinHeap = priority_queue<string, vector<string>, greater<string>>;

    void dfs(const string& u, unordered_map<string, MinHeap>& adj, vector<string>& route) {
        auto it = adj.find(u);
        if (it != adj.end()) {
            MinHeap& pq = it->second;
            while (!pq.empty()) {
                string v = pq.top();
                pq.pop();
                dfs(v, adj, route);
            }
        }
        route.push_back(u);
    }

public:
    vector<string> findItinerary(vector<vector<string>>& tickets) {
        unordered_map<string, MinHeap> adj;
        for (const auto& ticket : tickets) {
            adj[ticket[0]].push(ticket[1]);
        }

        vector<string> route;
        route.reserve(tickets.size() + 1);
        dfs("JFK", adj, route);
        reverse(route.begin(), route.end());
        return route;
    }
};
