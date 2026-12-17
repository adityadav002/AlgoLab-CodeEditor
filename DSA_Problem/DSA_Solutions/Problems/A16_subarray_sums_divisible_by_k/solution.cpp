#include <vector>

using namespace std;

class Solution {
public:
    int subarraysDivByK(vector<int>& nums, int k) {
        vector<int> modCount(k, 0);
        modCount[0] = 1;

        int prefixMod = 0;
        int totalSubarrays = 0;

        for (int x : nums) {
            // Normalize negative modulo into [0, k - 1]
            prefixMod = ((prefixMod + x) % k + k) % k;
            totalSubarrays += modCount[prefixMod];
            ++modCount[prefixMod];
        }

        return totalSubarrays;
    }
};
