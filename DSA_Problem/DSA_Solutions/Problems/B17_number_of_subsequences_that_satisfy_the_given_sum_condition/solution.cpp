#include <algorithm>
#include <vector>

using namespace std;

class Solution {
public:
    int numSubseq(vector<int>& nums, int target) {
        constexpr int MOD = 1'000'000'007;
        const int n = static_cast<int>(nums.size());

        sort(nums.begin(), nums.end());

        vector<int> pow2(n, 1);
        for (int i = 1; i < n; ++i) {
            pow2[i] = (pow2[i - 1] * 2LL) % MOD;
        }

        long long ans = 0;
        int left = 0;
        int right = n - 1;

        while (left <= right) {
            if (nums[left] + nums[right] <= target) {
                ans = (ans + pow2[right - left]) % MOD;
                ++left;
            } else {
                --right;
            }
        }

        return static_cast<int>(ans);
    }
};
