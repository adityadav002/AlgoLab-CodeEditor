#include <algorithm>
#include <string>
#include <vector>

using namespace std;

class Solution {
public:
    string largestNumber(vector<int>& nums) {
        vector<string> strs;
        strs.reserve(nums.size());
        for (int num : nums) {
            strs.push_back(to_string(num));
        }

        // Order a before b iff concatenation a + b is lexicographically larger than b + a.
        sort(strs.begin(), strs.end(), [](const string& a, const string& b) {
            return a + b > b + a;
        });

        // If the largest element is "0", all elements are "0".
        if (!strs.empty() && strs[0] == "0") {
            return "0";
        }

        string result;
        for (const string& s : strs) {
            result += s;
        }
        return result;
    }
};
