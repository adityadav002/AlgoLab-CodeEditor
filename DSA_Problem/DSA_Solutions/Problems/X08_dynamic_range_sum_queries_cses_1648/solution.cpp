#include <iostream>
#include <vector>

class FenwickTree {
    int n;
    std::vector<long long> bit;

public:
    explicit FenwickTree(const std::vector<long long>& arr)
        : n(static_cast<int>(arr.size()) - 1), bit(n + 1, 0) {
        // O(n) construction for 1-indexed array arr[1..n].
        for (int i = 1; i <= n; ++i) {
            bit[i] += arr[i];
            int parent = i + (i & -i);
            if (parent <= n) {
                bit[parent] += bit[i];
            }
        }
    }

    void add(int idx, long long delta) {
        for (int i = idx; i <= n; i += i & -i) {
            bit[i] += delta;
        }
    }

    long long prefixSum(int idx) const {
        long long sum = 0;
        for (int i = idx; i > 0; i -= i & -i) {
            sum += bit[i];
        }
        return sum;
    }

    long long rangeSum(int left, int right) const {
        return prefixSum(right) - prefixSum(left - 1);
    }
};

int main() {
    std::ios::sync_with_stdio(false);
    std::cin.tie(nullptr);

    int n, q;
    if (!(std::cin >> n >> q)) {
        return 0;
    }

    std::vector<long long> arr(n + 1, 0);
    for (int i = 1; i <= n; ++i) {
        std::cin >> arr[i];
    }

    FenwickTree bit(arr);

    for (int i = 0; i < q; ++i) {
        int type;
        std::cin >> type;
        if (type == 1) {
            int k;
            long long u;
            std::cin >> k >> u;
            long long delta = u - arr[k];
            arr[k] = u;
            bit.add(k, delta);
        } else {
            int a, b;
            std::cin >> a >> b;
            std::cout << bit.rangeSum(a, b) << '\n';
        }
    }

    return 0;
}
