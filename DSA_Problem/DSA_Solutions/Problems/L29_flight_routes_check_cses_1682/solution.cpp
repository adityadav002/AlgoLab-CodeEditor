#include <iostream>
#include <queue>
#include <vector>

using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n, m;
    if (!(cin >> n >> m)) {
        return 0;
    }

    vector<vector<int>> adj(n + 1);
    vector<vector<int>> rev_adj(n + 1);
    for (int i = 0; i < m; ++i) {
        int a, b;
        cin >> a >> b;
        adj[a].push_back(b);
        rev_adj[b].push_back(a);
    }

    auto bfs = [&](int start, const vector<vector<int>>& g) -> vector<bool> {
        vector<bool> vis(n + 1, false);
        queue<int> q;
        vis[start] = true;
        q.push(start);
        while (!q.empty()) {
            int u = q.front();
            q.pop();
            for (int v : g[u]) {
                if (!vis[v]) {
                    vis[v] = true;
                    q.push(v);
                }
            }
        }
        return vis;
    };

    vector<bool> vis_fwd = bfs(1, adj);
    for (int v = 1; v <= n; ++v) {
        if (!vis_fwd[v]) {
            cout << "NO\n1 " << v << "\n";
            return 0;
        }
    }

    vector<bool> vis_rev = bfs(1, rev_adj);
    for (int v = 1; v <= n; ++v) {
        if (!vis_rev[v]) {
            cout << "NO\n" << v << " 1\n";
            return 0;
        }
    }

    cout << "YES\n";
    return 0;
}
