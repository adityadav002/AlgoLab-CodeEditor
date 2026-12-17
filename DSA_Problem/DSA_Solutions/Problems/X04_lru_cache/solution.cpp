#include <list>
#include <unordered_map>
#include <utility>

using namespace std;

class LRUCache {
    int cap;
    // Front = most recently used, Back = least recently used.
    list<pair<int, int>> order;
    unordered_map<int, list<pair<int, int>>::iterator> pos;

public:
    LRUCache(int capacity) : cap(capacity) {
        pos.reserve(capacity);
    }

    int get(int key) {
        auto it = pos.find(key);
        if (it == pos.end()) {
            return -1;
        }
        order.splice(order.begin(), order, it->second);
        return it->second->second;
    }

    void put(int key, int value) {
        auto it = pos.find(key);
        if (it != pos.end()) {
            it->second->second = value;
            order.splice(order.begin(), order, it->second);
            return;
        }

        if (static_cast<int>(order.size()) == cap) {
            int lruKey = order.back().first;
            pos.erase(lruKey);
            order.pop_back();
        }

        order.emplace_front(key, value);
        pos[key] = order.begin();
    }
};
