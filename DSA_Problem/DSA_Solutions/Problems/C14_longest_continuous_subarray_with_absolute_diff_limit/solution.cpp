#include <algorithm>
#include <deque>
#include <vector>

using namespace std;

class Solution {
public:
    int longestSubarray(vector<int>& nums, int limit) {
        deque<int> maxDq;
        deque<int> minDq;
        int left = 0;
        int best = 0;
        const int n = static_cast<int>(nums.size());

        for (int right = 0; right < n; ++right) {
            while (!maxDq.empty() && nums[maxDq.back()] <= nums[right]) {
                maxDq.pop_back();
            }
            maxDq.push_back(right);

            while (!minDq.empty() && nums[minDq.back()] >= nums[right]) {
                minDq.pop_back();
            }
            minDq.push_back(right);

            while (static_cast<long long>(nums[maxDq.front()]) - nums[minDq.front()] > limit) {
                ++left;
                if (maxDq.front() < left) {
                    maxDq.pop_front();
                }
                if (minDq.front() < left) {
                    minDq.pop_front();
                }
            }

            best = max(best, right - left + 1);
        }

        return best;
    }
};
