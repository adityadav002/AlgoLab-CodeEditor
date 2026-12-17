#include <algorithm>
#include <cstdlib>
#include <vector>

class Solution {
public:
    int minAbsDifference(std::vector<int>& nums, int goal) {
        int n = static_cast<int>(nums.size());
        int mid = n / 2;

        std::vector<long long> leftSums = buildSubsetSums(nums, 0, mid);
        std::vector<long long> rightSums = buildSubsetSums(nums, mid, n);

        std::sort(leftSums.begin(), leftSums.end());
        std::sort(rightSums.begin(), rightSums.end());

        long long target = goal;
        long long best = std::abs(target); // Empty subsequence sum = 0

        int i = 0;
        int j = static_cast<int>(rightSums.size()) - 1;
        int leftSize = static_cast<int>(leftSums.size());

        while (i < leftSize && j >= 0) {
            long long sum = leftSums[i] + rightSums[j];
            long long diff = std::abs(sum - target);
            if (diff < best) {
                best = diff;
                if (best == 0) {
                    return 0;
                }
            }
            if (sum < target) {
                ++i;
            } else {
                --j;
            }
        }

        return static_cast<int>(best);
    }

private:
    std::vector<long long> buildSubsetSums(const std::vector<int>& nums, int start, int end) {
        std::vector<long long> sums = {0};
        sums.reserve(1 << (end - start));
        for (int idx = start; idx < end; ++idx) {
            int curSize = static_cast<int>(sums.size());
            long long val = nums[idx];
            for (int k = 0; k < curSize; ++k) {
                sums.push_back(sums[k] + val);
            }
        }
        return sums;
    }
};
