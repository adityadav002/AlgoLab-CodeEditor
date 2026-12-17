#include <algorithm>
#include <vector>

using namespace std;

class Solution {
    struct FenwickTree {
        int n;
        vector<int> tree;

        explicit FenwickTree(int size) : n(size), tree(size + 1, 0) {}

        void add(int idx, int delta) {
            for (; idx <= n; idx += idx & -idx) {
                tree[idx] += delta;
            }
        }

        int query(int idx) const {
            int sum = 0;
            for (; idx > 0; idx -= idx & -idx) {
                sum += tree[idx];
            }
            return sum;
        }
    };

public:
    int countRangeSum(vector<int>& nums, int lower, int upper) {
        int n = static_cast<int>(nums.size());
        vector<long long> prefix(n + 1, 0);
        for (int i = 0; i < n; ++i) {
            prefix[i + 1] = prefix[i] + nums[i];
        }

        // Coordinate-compress all values we will query or insert into the Fenwick Tree.
        vector<long long> coords;
        coords.reserve(3 * (n + 1));
        for (long long p : prefix) {
            coords.push_back(p);
            coords.push_back(p - lower);
            coords.push_back(p - upper);
        }
        sort(coords.begin(), coords.end());
        coords.erase(unique(coords.begin(), coords.end()), coords.end());

        auto getId = [&](long long val) {
            return static_cast<int>(lower_bound(coords.begin(), coords.end(), val) - coords.begin()) + 1;
        };

        FenwickTree bit(static_cast<int>(coords.size()));
        int count = 0;

        for (long long p : prefix) {
            // Count prior prefix[i] in [p - upper, p - lower].
            int leftId = getId(p - upper);
            int rightId = getId(p - lower);
            count += bit.query(rightId) - bit.query(leftId - 1);

            bit.add(getId(p), 1);
        }

        return count;
    }
};
