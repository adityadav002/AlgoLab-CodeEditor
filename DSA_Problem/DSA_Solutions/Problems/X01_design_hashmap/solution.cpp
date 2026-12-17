#include <utility>
#include <vector>

using namespace std;

class MyHashMap {
    static constexpr int BUCKET_COUNT = 10007;
    vector<vector<pair<int, int>>> buckets;

    static int hashKey(int key) {
        return key % BUCKET_COUNT;
    }

public:
    MyHashMap() : buckets(BUCKET_COUNT) {}

    void put(int key, int value) {
        auto& bucket = buckets[hashKey(key)];
        for (auto& kv : bucket) {
            if (kv.first == key) {
                kv.second = value;
                return;
            }
        }
        bucket.emplace_back(key, value);
    }

    int get(int key) {
        const auto& bucket = buckets[hashKey(key)];
        for (const auto& kv : bucket) {
            if (kv.first == key) {
                return kv.second;
            }
        }
        return -1;
    }

    void remove(int key) {
        auto& bucket = buckets[hashKey(key)];
        for (size_t i = 0; i < bucket.size(); ++i) {
            if (bucket[i].first == key) {
                bucket[i] = bucket.back();
                bucket.pop_back();
                return;
            }
        }
    }
};
