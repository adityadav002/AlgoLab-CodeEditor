#include <algorithm>
#include <vector>

class FenwickTree {
public:
    explicit FenwickTree(int n) : tree_(n + 1, 0) {}

    void add(int idx, int delta) {
        for (int i = idx; i < static_cast<int>(tree_.size()); i += i & -i) {
            tree_[i] += delta;
        }
    }

    int query(int idx) const {
        int sum = 0;
        for (int i = idx; i > 0; i -= i & -i) {
            sum += tree_[i];
        }
        return sum;
    }

private:
    std::vector<int> tree_;
};

class Solution {
public:
    std::vector<int> countSmaller(std::vector<int>& nums) {
        int n = static_cast<int>(nums.size());
        std::vector<int> sorted = nums;
        std::sort(sorted.begin(), sorted.end());
        sorted.erase(std::unique(sorted.begin(), sorted.end()), sorted.end());

        int m = static_cast<int>(sorted.size());
        FenwickTree bit(m);
        std::vector<int> counts(n, 0);

        for (int i = n - 1; i >= 0; --i) {
            int rank = static_cast<int>(
                std::lower_bound(sorted.begin(), sorted.end(), nums[i]) - sorted.begin()
            ) + 1;
            counts[i] = bit.query(rank - 1);
            bit.add(rank, 1);
        }

        return counts;
    }
};
