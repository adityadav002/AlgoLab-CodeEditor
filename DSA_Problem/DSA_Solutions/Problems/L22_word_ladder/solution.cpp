#include <string>
#include <unordered_set>
#include <utility>
#include <vector>

using namespace std;

class Solution {
public:
    int ladderLength(string beginWord, string endWord, vector<string>& wordList) {
        unordered_set<string> dict(wordList.begin(), wordList.end());
        if (dict.find(endWord) == dict.end()) {
            return 0;
        }

        unordered_set<string> beginSet{beginWord};
        unordered_set<string> endSet{endWord};
        dict.erase(beginWord);
        dict.erase(endWord);

        int steps = 1;
        int wordLen = static_cast<int>(beginWord.size());

        // Bidirectional BFS: always expand the smaller frontier.
        while (!beginSet.empty() && !endSet.empty()) {
            if (beginSet.size() > endSet.size()) {
                swap(beginSet, endSet);
            }

            unordered_set<string> nextSet;
            for (string word : beginSet) {
                for (int i = 0; i < wordLen; ++i) {
                    char original = word[i];
                    for (char c = 'a'; c <= 'z'; ++c) {
                        if (c == original) {
                            continue;
                        }
                        word[i] = c;
                        if (endSet.find(word) != endSet.end()) {
                            return steps + 1;
                        }
                        auto it = dict.find(word);
                        if (it != dict.end()) {
                            nextSet.insert(word);
                            dict.erase(it);
                        }
                    }
                    word[i] = original;
                }
            }

            beginSet = std::move(nextSet);
            ++steps;
        }

        return 0;
    }
};
