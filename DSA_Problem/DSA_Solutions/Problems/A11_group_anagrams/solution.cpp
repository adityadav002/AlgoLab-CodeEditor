#include <array>
#include <string>
#include <unordered_map>
#include <vector>

using namespace std;

class Solution {
public:
    vector<vector<string>> groupAnagrams(vector<string>& strs) {
        unordered_map<string, vector<string>> groups;
        groups.reserve(strs.size());

        for (string& s : strs) {
            array<int, 26> freq{};
            for (char c : s) {
                ++freq[c - 'a'];
            }

            // Build a collision-free canonical key from character counts
            string key;
            key.reserve(52);
            for (int count : freq) {
                key.push_back('#');
                key += to_string(count);
            }

            groups[key].push_back(std::move(s));
        }

        vector<vector<string>> result;
        result.reserve(groups.size());
        for (auto& entry : groups) {
            result.push_back(std::move(entry.second));
        }
        return result;
    }
};
