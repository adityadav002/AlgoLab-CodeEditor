#include <cstddef>
#include <string>

using namespace std;

namespace {
size_t gcdHelper(size_t a, size_t b) {
    while (b != 0) {
        size_t t = a % b;
        a = b;
        b = t;
    }
    return a;
}
}  // namespace

class Solution {
public:
    string gcdOfStrings(string str1, string str2) {
        if (str1 + str2 != str2 + str1) {
            return "";
        }
        size_t g = gcdHelper(str1.size(), str2.size());
        return str1.substr(0, g);
    }
};
