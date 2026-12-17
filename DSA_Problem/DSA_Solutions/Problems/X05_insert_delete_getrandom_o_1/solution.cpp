#include <random>
#include <unordered_map>
#include <vector>

using namespace std;

class RandomizedSet {
    vector<int> vals;
    unordered_map<int, int> idxOf;
    mt19937 rng;

public:
    RandomizedSet() : rng(random_device{}()) {}

    bool insert(int val) {
        if (idxOf.find(val) != idxOf.end()) {
            return false;
        }
        idxOf[val] = static_cast<int>(vals.size());
        vals.push_back(val);
        return true;
    }

    bool remove(int val) {
        auto it = idxOf.find(val);
        if (it == idxOf.end()) {
            return false;
        }
        int idx = it->second;
        int lastVal = vals.back();

        vals[idx] = lastVal;
        idxOf[lastVal] = idx;

        vals.pop_back();
        idxOf.erase(it);
        return true;
    }

    int getRandom() {
        uniform_int_distribution<size_t> dist(0, vals.size() - 1);
        return vals[dist(rng)];
    }
};
