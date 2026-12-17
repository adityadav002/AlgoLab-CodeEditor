#include <vector>

using namespace std;

class Solution {
    static constexpr long long MOD = 1'000'000'007LL;

    static long long modPow(long long base, long long exp) {
        long long res = 1;
        base %= MOD;
        while (exp > 0) {
            if (exp & 1) {
                res = (res * base) % MOD;
            }
            base = (base * base) % MOD;
            exp >>= 1;
        }
        return res;
    }

public:
    int numOfWays(vector<int>& nums) {
        int n = static_cast<int>(nums.size());
        if (n <= 2) {
            return 0;
        }

        // Precompute factorials and inverse factorials modulo 1e9 + 7.
        vector<long long> fact(n + 1, 1);
        vector<long long> invFact(n + 1, 1);
        for (int i = 1; i <= n; ++i) {
            fact[i] = (fact[i - 1] * i) % MOD;
        }
        invFact[n] = modPow(fact[n], MOD - 2);
        for (int i = n - 1; i >= 1; --i) {
            invFact[i] = (invFact[i + 1] * (i + 1)) % MOD;
        }

        auto nCr = [&](int total, int choose) -> long long {
            return fact[total] * invFact[choose] % MOD * invFact[total - choose] % MOD;
        };

        // Map value v (1..n) to its insertion index in nums.
        // The BST structure corresponds to the min-Cartesian tree of these indices.
        vector<int> pos(n + 1);
        for (int i = 0; i < n; ++i) {
            pos[nums[i]] = i;
        }

        // Build Cartesian tree in O(n) using a monotonic stack.
        vector<int> leftChild(n + 1, 0);
        vector<int> rightChild(n + 1, 0);
        vector<int> st;
        st.reserve(n);

        for (int v = 1; v <= n; ++v) {
            int lastPopped = 0;
            while (!st.empty() && pos[st.back()] > pos[v]) {
                lastPopped = st.back();
                st.pop_back();
            }
            leftChild[v] = lastPopped;
            if (!st.empty()) {
                rightChild[st.back()] = v;
            }
            st.push_back(v);
        }

        int root = nums[0];

        // Iterative post-order traversal to avoid recursion stack overflow.
        vector<int> order;
        order.reserve(n);
        vector<int> dfsStack;
        dfsStack.push_back(root);
        while (!dfsStack.empty()) {
            int u = dfsStack.back();
            dfsStack.pop_back();
            order.push_back(u);
            if (leftChild[u] != 0) dfsStack.push_back(leftChild[u]);
            if (rightChild[u] != 0) dfsStack.push_back(rightChild[u]);
        }

        vector<int> subSize(n + 1, 0);
        vector<long long> ways(n + 1, 1);

        for (int i = n - 1; i >= 0; --i) {
            int u = order[i];
            int l = leftChild[u];
            int r = rightChild[u];
            int lSize = (l != 0) ? subSize[l] : 0;
            int rSize = (r != 0) ? subSize[r] : 0;
            subSize[u] = 1 + lSize + rSize;

            long long lWays = (l != 0) ? ways[l] : 1;
            long long rWays = (r != 0) ? ways[r] : 1;
            ways[u] = nCr(lSize + rSize, lSize) * lWays % MOD * rWays % MOD;
        }

        // Subtract 1 to exclude the original ordering.
        return static_cast<int>((ways[root] - 1 + MOD) % MOD);
    }
};
