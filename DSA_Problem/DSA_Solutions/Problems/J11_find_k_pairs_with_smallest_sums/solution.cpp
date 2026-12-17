#include <algorithm>
#include <functional>
#include <queue>
#include <tuple>
#include <vector>

using namespace std;

class Solution {
public:
    vector<vector<int>> kSmallestPairs(vector<int>& nums1, vector<int>& nums2, int k) {
        vector<vector<int>> result;
        if (nums1.empty() || nums2.empty() || k <= 0) {
            return result;
        }

        using State = tuple<long long, int, int>; // (sum, idx1, idx2)
        priority_queue<State, vector<State>, greater<State>> minHeap;

        int limit = min(static_cast<int>(nums1.size()), k);
        for (int i = 0; i < limit; ++i) {
            minHeap.emplace(static_cast<long long>(nums1[i]) + nums2[0], i, 0);
        }

        while (k > 0 && !minHeap.empty()) {
            State top = minHeap.top();
            int i = get<1>(top);
            int j = get<2>(top);
            minHeap.pop();
            result.push_back({nums1[i], nums2[j]});
            --k;

            if (j + 1 < static_cast<int>(nums2.size())) {
                minHeap.emplace(static_cast<long long>(nums1[i]) + nums2[j + 1], i, j + 1);
            }
        }

        return result;
    }
};
