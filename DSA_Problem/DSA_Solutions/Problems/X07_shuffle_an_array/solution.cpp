#include <random>
#include <utility>
#include <vector>

using namespace std;

class Solution {
    vector<int> original;
    vector<int> current;
    mt19937 rng;

public:
    Solution(vector<int>& nums) : original(nums), current(nums), rng(random_device{}()) {}

    vector<int> reset() {
        current = original;
        return current;
    }

    vector<int> shuffle() {
        int n = static_cast<int>(current.size());
        for (int i = n - 1; i > 0; --i) {
            uniform_int_distribution<int> dist(0, i);
            int j = dist(rng);
            std::swap(current[i], current[j]);
        }
        return current;
    }
};
