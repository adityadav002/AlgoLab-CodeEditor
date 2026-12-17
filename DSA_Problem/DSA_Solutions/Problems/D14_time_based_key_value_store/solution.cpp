#include <string>
#include <unordered_map>
#include <utility>
#include <vector>

using namespace std;

class TimeMap {
private:
    unordered_map<string, vector<pair<int, string>>> store;

public:
    TimeMap() = default;

    void set(string key, string value, int timestamp) {
        store[key].emplace_back(timestamp, std::move(value));
    }

    string get(string key, int timestamp) {
        auto it = store.find(key);
        if (it == store.end()) {
            return "";
        }

        const auto& entries = it->second;
        int lo = 0;
        int hi = static_cast<int>(entries.size());

        // Upper bound: find first index with entries[mid].first > timestamp
        while (lo < hi) {
            int mid = lo + (hi - lo) / 2;
            if (entries[mid].first <= timestamp) {
                lo = mid + 1;
            } else {
                hi = mid;
            }
        }

        if (lo == 0) {
            return "";
        }
        return entries[lo - 1].second;
    }
};
