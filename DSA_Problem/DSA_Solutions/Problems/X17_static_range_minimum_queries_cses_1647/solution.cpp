#include <algorithm>
#include <iostream>
#include <vector>

int main() {
    std::ios::sync_with_stdio(false);
    std::cin.tie(nullptr);

    int n, q;
    if (!(std::cin >> n >> q)) {
        return 0;
    }

    std::vector<int> lg(n + 1, 0);
    for (int i = 2; i <= n; ++i) {
        lg[i] = lg[i / 2] + 1;
    }

    int maxLog = lg[n] + 1;
    std::vector<std::vector<int>> st(maxLog, std::vector<int>(n));

    for (int i = 0; i < n; ++i) {
        std::cin >> st[0][i];
    }

    for (int k = 1; k < maxLog; ++k) {
        int step = 1 << (k - 1);
        int limit = n - (1 << k) + 1;
        for (int i = 0; i < limit; ++i) {
            st[k][i] = std::min(st[k - 1][i], st[k - 1][i + step]);
        }
    }

    for (int i = 0; i < q; ++i) {
        int a, b;
        std::cin >> a >> b;
        int l = a - 1;
        int r = b - 1;
        int k = lg[r - l + 1];
        int ans = std::min(st[k][l], st[k][r - (1 << k) + 1]);
        std::cout << ans << '\n';
    }

    return 0;
}
