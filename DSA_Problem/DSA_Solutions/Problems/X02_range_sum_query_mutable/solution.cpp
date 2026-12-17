#include <vector>

using namespace std;

class NumArray {
    int n;
    vector<int> nums;
    vector<int> bit;

    int prefixSum(int idx) const {
        int sum = 0;
        for (int i = idx + 1; i > 0; i -= i & -i) {
            sum += bit[i];
        }
        return sum;
    }

public:
    NumArray(vector<int>& nums) : n(static_cast<int>(nums.size())), nums(nums), bit(n + 1, 0) {
        // O(n) Fenwick tree construction.
        for (int i = 1; i <= n; ++i) {
            bit[i] += nums[i - 1];
            int parent = i + (i & -i);
            if (parent <= n) {
                bit[parent] += bit[i];
            }
        }
    }

    void update(int index, int val) {
        int delta = val - nums[index];
        nums[index] = val;
        for (int i = index + 1; i <= n; i += i & -i) {
            bit[i] += delta;
        }
    }

    int sumRange(int left, int right) {
        return prefixSum(right) - (left > 0 ? prefixSum(left - 1) : 0);
    }
};
