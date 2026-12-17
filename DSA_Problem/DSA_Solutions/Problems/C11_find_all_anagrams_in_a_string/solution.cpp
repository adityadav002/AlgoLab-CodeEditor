#include <array>
#include <string>
#include <vector>

using namespace std;

class Solution {
public:
    vector<int> findAnagrams(string s, string p) {
        const int ns = static_cast<int>(s.size());
        const int np = static_cast<int>(p.size());
        vector<int> result;

        if (np > ns) {
            return result;
        }

        array<int, 26> target{};
        array<int, 26> window{};

        for (int i = 0; i < np; ++i) {
            ++target[p[i] - 'a'];
            ++window[s[i] - 'a'];
        }

        if (target == window) {
            result.push_back(0);
        }

        for (int i = np; i < ns; ++i) {
            ++window[s[i] - 'a'];
            --window[s[i - np] - 'a'];
            if (target == window) {
                result.push_back(i - np + 1);
            }
        }

        return result;
    }
};
