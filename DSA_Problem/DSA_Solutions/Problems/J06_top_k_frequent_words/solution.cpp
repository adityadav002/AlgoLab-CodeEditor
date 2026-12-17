#include <algorithm>
#include <queue>
#include <string>
#include <unordered_map>
#include <utility>
#include <vector>

using namespace std;

class Solution {
public:
    vector<string> topKFrequent(vector<string>& words, int k) {
        unordered_map<string, int> freq;
        freq.reserve(words.size());
        for (const string& w : words) {
            ++freq[w];
        }

        // Min-heap keeping the k "best" words.
        // The "worst" among the top k sits at top() so it gets evicted first:
        // lower frequency is worse; on ties, lexicographically larger word is worse.
        using Entry = pair<int, string>;
        auto cmp = [](const Entry& a, const Entry& b) {
            if (a.first != b.first) {
                return a.first > b.first;
            }
            return a.second < b.second;
        };

        priority_queue<Entry, vector<Entry>, decltype(cmp)> minHeap(cmp);
        for (const auto& entry : freq) {
            minHeap.emplace(entry.second, entry.first);
            if (static_cast<int>(minHeap.size()) > k) {
                minHeap.pop();
            }
        }

        vector<string> result(k);
        for (int i = k - 1; i >= 0; --i) {
            result[i] = minHeap.top().second;
            minHeap.pop();
        }

        return result;
    }
};
