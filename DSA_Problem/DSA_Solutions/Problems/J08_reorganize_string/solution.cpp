#include <queue>
#include <string>
#include <utility>
#include <vector>

using namespace std;

class Solution {
public:
    string reorganizeString(string s) {
        int freq[26] = {0};
        for (char c : s) {
            ++freq[c - 'a'];
        }

        priority_queue<pair<int, char>> maxHeap;
        for (int i = 0; i < 26; ++i) {
            if (freq[i] > 0) {
                // Early impossibility check: max frequency cannot exceed ceil(n / 2)
                if (freq[i] > (static_cast<int>(s.size()) + 1) / 2) {
                    return "";
                }
                maxHeap.emplace(freq[i], static_cast<char>('a' + i));
            }
        }

        string result;
        result.reserve(s.size());

        pair<int, char> prev = {0, '\0'};
        while (!maxHeap.empty()) {
            pair<int, char> top = maxHeap.top();
            int count = top.first;
            char ch = top.second;
            maxHeap.pop();

            result.push_back(ch);
            --count;

            if (prev.first > 0) {
                maxHeap.push(prev);
            }
            prev = {count, ch};
        }

        return result.size() == s.size() ? result : "";
    }
};
