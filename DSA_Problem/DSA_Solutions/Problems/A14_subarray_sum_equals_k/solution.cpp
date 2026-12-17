#include <unordered_map>
#include <vector>

using namespace std;

class Solution {
public:
    int subarraySum(vector<int>& nums, int k) {
        unordered_map<long long, int> prefixCount;
        prefixCount.reserve(nums.size() + 1);
        prefixCount[0] = 1;

        long long prefix = 0;
        int totalSubarrays = 0;

        for (int x : nums) {
            prefix += x;
            auto it = prefixCount.find(prefix - k);
            if (it != prefixCount.end()) {
                totalSubarrays += it->second;
            }
            ++prefixCount[prefix];
        }

        return totalSubarrays;
    }
};
