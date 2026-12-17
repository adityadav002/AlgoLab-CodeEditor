#include <iostream>
#include <utility>
#include <vector>

int main() {
    std::ios::sync_with_stdio(false);
    std::cin.tie(nullptr);

    int n, m;
    if (!(std::cin >> n >> m)) {
        return 0;
    }

    // Count parallel edges so each distinct (u, v) transition is processed at most once.
    std::vector<std::vector<int>> edge_count(n, std::vector<int>(n, 0));
    for (int i = 0; i < m; ++i) {
        int a, b;
        std::cin >> a >> b;
        ++edge_count[a - 1][b - 1];
    }

    std::vector<std::vector<std::pair<int, int>>> adj(n);
    for (int u = 0; u < n; ++u) {
        for (int v = 0; v < n; ++v) {
            if (edge_count[u][v] > 0 && u != v) {
                adj[u].emplace_back(v, edge_count[u][v]);
            }
        }
    }

    constexpr int MOD = 1000000007;
    const int full_mask = (1 << n) - 1;
    // Flattened dp[mask * n + u]: number of Hamiltonian paths visiting `mask` and ending at `u`.
    std::vector<int> dp((1 << n) * n, 0);
    dp[1 * n + 0] = 1;

    for (int mask = 1; mask < full_mask; ++mask) {
        // City 0 must be visited, and city n - 1 cannot be visited before all other cities.
        if ((mask & 1) == 0 || (mask & (1 << (n - 1))) != 0) {
            continue;
        }
        const int base = mask * n;
        for (int u = 0; u < n - 1; ++u) {
            const int ways = dp[base + u];
            if (ways == 0) {
                continue;
            }
            for (const auto& edge : adj[u]) {
                const int v = edge.first;
                const int cnt = edge.second;
                if ((mask & (1 << v)) != 0) {
                    continue;
                }
                const int next_mask = mask | (1 << v);
                int& target = dp[next_mask * n + v];
                target = static_cast<int>((target + 1LL * ways * cnt) % MOD);
            }
        }
    }

    std::cout << dp[full_mask * n + (n - 1)] << '\n';
    return 0;
}
