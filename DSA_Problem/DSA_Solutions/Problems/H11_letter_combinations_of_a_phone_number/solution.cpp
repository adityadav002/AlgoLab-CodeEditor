#include <array>
#include <string>
#include <vector>

using namespace std;

class Solution {
private:
    static constexpr array<const char*, 10> KEYPAD = {
        "", "", "abc", "def", "ghi", "jkl", "mno", "pqrs", "tuv", "wxyz"
    };

    void backtrack(int index, const string& digits, string& current, vector<string>& result) {
        if (index == static_cast<int>(digits.size())) {
            result.push_back(current);
            return;
        }
        const char* letters = KEYPAD[digits[index] - '0'];
        for (int i = 0; letters[i] != '\0'; ++i) {
            current.push_back(letters[i]);
            backtrack(index + 1, digits, current, result);
            current.pop_back();
        }
    }

public:
    vector<string> letterCombinations(string digits) {
        if (digits.empty()) {
            return {};
        }
        vector<string> result;
        string current;
        current.reserve(digits.size());
        backtrack(0, digits, current, result);
        return result;
    }
};
