#include <unordered_map>
#include <vector>

using namespace std;

class Solution {
public:
    vector<int> topKFrequent(vector<int>& nums, int k) {
        unordered_map<int, int> freq;
        freq.reserve(nums.size());
        for (int num : nums) {
            ++freq[num];
        }

        int n = static_cast<int>(nums.size());
        vector<vector<int>> buckets(n + 1);
        for (const auto& entry : freq) {
            buckets[entry.second].push_back(entry.first);
        }

        vector<int> result;
        result.reserve(k);
        for (int count = n; count >= 1 && static_cast<int>(result.size()) < k; --count) {
            for (int num : buckets[count]) {
                result.push_back(num);
                if (static_cast<int>(result.size()) == k) {
                    break;
                }
            }
        }

        return result;
    }
};
