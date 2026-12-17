#include <list>
#include <unordered_map>

class LFUCache {
public:
    explicit LFUCache(int capacity) : capacity_(capacity), minFreq_(0) {}

    int get(int key) {
        auto it = keyToIter_.find(key);
        if (it == keyToIter_.end()) {
            return -1;
        }
        touch(it->second);
        return it->second->val;
    }

    void put(int key, int value) {
        if (capacity_ <= 0) {
            return;
        }

        auto it = keyToIter_.find(key);
        if (it != keyToIter_.end()) {
            it->second->val = value;
            touch(it->second);
            return;
        }

        if (static_cast<int>(keyToIter_.size()) == capacity_) {
            auto& minList = freqToList_[minFreq_];
            int evictKey = minList.back().key;
            minList.pop_back();
            if (minList.empty()) {
                freqToList_.erase(minFreq_);
            }
            keyToIter_.erase(evictKey);
        }

        minFreq_ = 1;
        freqToList_[1].push_front(Node{key, value, 1});
        keyToIter_[key] = freqToList_[1].begin();
    }

private:
    struct Node {
        int key;
        int val;
        int freq;
    };

    int capacity_;
    int minFreq_;
    std::unordered_map<int, std::list<Node>> freqToList_;
    std::unordered_map<int, std::list<Node>::iterator> keyToIter_;

    void touch(std::list<Node>::iterator nodeIt) {
        int key = nodeIt->key;
        int val = nodeIt->val;
        int freq = nodeIt->freq;

        auto& oldList = freqToList_[freq];
        oldList.erase(nodeIt);
        if (oldList.empty()) {
            freqToList_.erase(freq);
            if (minFreq_ == freq) {
                ++minFreq_;
            }
        }

        int newFreq = freq + 1;
        freqToList_[newFreq].push_front(Node{key, val, newFreq});
        keyToIter_[key] = freqToList_[newFreq].begin();
    }
};
