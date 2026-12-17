#include <string>
#include <vector>

using namespace std;

class Solution {
public:
    vector<string> fizzBuzz(int n) {
        vector<string> result;
        result.reserve(n);

        for (int i = 1; i <= n; ++i) {
            string entry;
            if (i % 3 == 0) {
                entry += "Fizz";
            }
            if (i % 5 == 0) {
                entry += "Buzz";
            }
            if (entry.empty()) {
                entry = to_string(i);
            }
            result.push_back(move(entry));
        }

        return result;
    }
};
