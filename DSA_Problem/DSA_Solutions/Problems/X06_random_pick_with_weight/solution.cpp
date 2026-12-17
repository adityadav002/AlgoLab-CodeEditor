#include <algorithm>
#include <random>
#include <vector>

using namespace std;

class Solution {
    vector<long long> prefix;
    mt19937 rng;

public:
    Solution(vector<int>& w) : prefix(w.size()), rng(random_device{}()) {
        long long running = 0;
        for (size_t i = 0; i < w.size(); ++i) {
            running += w[i];
            prefix[i] = running;
        }
    }

    int pickIndex() {
        uniform_int_distribution<long long> dist(1, prefix.back());
        long long target = dist(rng);
        auto it = lower_bound(prefix.begin(), prefix.end(), target);
        return static_cast<int>(it - prefix.begin());
    }
};
