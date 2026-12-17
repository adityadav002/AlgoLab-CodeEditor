#include <string>
#include <unordered_map>
#include <vector>

using namespace std;

class Solution {
public:
    vector<int> findSubstring(string s, vector<string>& words) {
        vector<int> result;
        if (s.empty() || words.empty()) {
            return result;
        }

        int n = static_cast<int>(s.size());
        int wordCount = static_cast<int>(words.size());
        int wordLen = static_cast<int>(words[0].size());
        int totalLen = wordCount * wordLen;

        if (n < totalLen) {
            return result;
        }

        unordered_map<string, int> targetFreq;
        targetFreq.reserve(wordCount);
        for (const string& w : words) {
            ++targetFreq[w];
        }

        // Slide a word-aligned window for each possible offset in [0, wordLen - 1]
        for (int offset = 0; offset < wordLen; ++offset) {
            int left = offset;
            int matchedWords = 0;
            unordered_map<string, int> windowFreq;
            windowFreq.reserve(wordCount);

            for (int right = offset; right + wordLen <= n; right += wordLen) {
                string word = s.substr(right, wordLen);
                auto it = targetFreq.find(word);

                if (it == targetFreq.end()) {
                    // Word not in target list: reset window past this word
                    windowFreq.clear();
                    matchedWords = 0;
                    left = right + wordLen;
                    continue;
                }

                ++windowFreq[word];
                ++matchedWords;

                // Shrink from the left if this word appears too many times
                while (windowFreq[word] > it->second) {
                    string leftWord = s.substr(left, wordLen);
                    --windowFreq[leftWord];
                    --matchedWords;
                    left += wordLen;
                }

                if (matchedWords == wordCount) {
                    result.push_back(left);
                    // Advance left by one word to look for the next valid window
                    string leftWord = s.substr(left, wordLen);
                    --windowFreq[leftWord];
                    --matchedWords;
                    left += wordLen;
                }
            }
        }

        return result;
    }
};
