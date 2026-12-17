#include <stack>
#include <vector>

using namespace std;

class Solution {
public:
    int sumSubarrayMins(vector<int>& arr) {
        constexpr long long MOD = 1'000'000'007;
        int n = static_cast<int>(arr.size());
        stack<int> st; // Monotonic increasing stack of indices
        long long ans = 0;

        // i == n acts as a sentinel with value 0 (< all arr[i] >= 1) to flush remaining elements
        for (int i = 0; i <= n; ++i) {
            int cur = (i == n) ? 0 : arr[i];
            while (!st.empty() && arr[st.top()] >= cur) {
                int mid = st.top();
                st.pop();
                long long leftSpan = st.empty() ? (mid + 1) : (mid - st.top());
                long long rightSpan = i - mid;
                long long contrib = (static_cast<long long>(arr[mid]) * leftSpan % MOD) * rightSpan % MOD;
                ans = (ans + contrib) % MOD;
            }
            st.push(i);
        }

        return static_cast<int>(ans);
    }
};
